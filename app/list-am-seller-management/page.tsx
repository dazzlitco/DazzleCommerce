import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "List.am Seller Management | Armenia Classifieds",
  description: "List.am seller management for Armenia: Armenian and Russian listings, Yerevan-first classifieds, honest condition, dram pricing, safe handover, scam prevention, and small-market economics.",
  alternates: { canonical: "https://dazzlecommerce.com/list-am-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/list-am-seller-management/",
    siteName: "Dazzle Commerce",
    title: "List.am Seller Management | Armenia Classifieds",
    description: "List.am seller management for Armenia: Armenian and Russian listings, Yerevan-first classifieds, honest condition, dram pricing, safe handover, scam prevention, and small-market economics.",
  },
  twitter: {
    card: "summary_large_image",
    title: "List.am Seller Management | Armenia Classifieds",
    description: "List.am seller management for Armenia: Armenian and Russian listings, Yerevan-first classifieds, honest condition, dram pricing, safe handover, scam prevention, and small-market economics.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is List.am, exactly?",
    "a": "Armenia's best-known classifieds site: private and business adverts for goods, vehicles, property, jobs and services, answered by phone and message. Assume a noticeboard, not a checkout marketplace — trust, inspection, payment and delivery are arranged between seller and buyer, so the seller's routines are the protection."
  },
  {
    "q": "Which language and script should listings use?",
    "a": "Proper Armenian as the base, because that is the market. Russian remains widely understood and searched in categories like electronics and cars, and some buyers type Armenian words in Latin letters. We cover the real variants in titles and keywords without stuffing adverts into unreadability."
  },
  {
    "q": "Can a business build real sales here?",
    "a": "Yes, within Armenia's scale. Furniture, appliances, phones, parts, building materials and local services can sell steadily, especially in Yerevan. What List.am will not do is absorb large-market volume or replace a store, a brand and repeat customers. We size the channel honestly before spending."
  },
  {
    "q": "What about buyers from the diaspora?",
    "a": "Enquiries happen — relatives buying for family in Armenia, or people planning a move. They can be good sales and also a classic scam costume. We verify payment in the bank, agree exactly who receives the goods locally, and never ship on a screenshot or a story."
  },
  {
    "q": "How do fees generally work?",
    "a": "Expect basic posting that may be free or low cost in many categories, with paid promotion, raising, highlighting or business options under current terms that vary by category. We check the live rules, then buy visibility advert by advert against margin and measured calls."
  },
  {
    "q": "What scams should we expect?",
    "a": "Fake transfer confirmations, courier or payment links that harvest card details, overpayment with a refund request, and pressure to send goods to another town before money clears. Our rule is dull and effective: no links from buyers, money verified in the bank, valuable items handed over inspected and paid."
  },
  {
    "q": "How do delivery and payment usually work?",
    "a": "Collection and inspection in Yerevan, local delivery, and intercity transport to the marzer where cost makes sense, paid in Armenian dram by cash or transfer. The advert should state areas, cost and who pays if the buyer changes their mind at the door."
  },
  {
    "q": "Do we need an Armenian presence?",
    "a": "In practice, yes for goods: stock in the country, Armenian-speaking call handling, local payment and the tax position that commercial selling requires. Remote sellers with no local handover lose to the person across town who answers the phone."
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
    "value": "HY + RU",
    "label": "Armenian & Russian"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Yerevan-first",
    "label": "Small national market"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Inspect first",
    "label": "Then pay, safely"
  }
];

const heroChecks = [
  "Armenian script first, with Russian and common transliterated terms where buyers genuinely search that way",
  "Yerevan-first selling with the marzer priced honestly — delivery, inspection and payment agreed before anything moves",
  "Small-market discipline: promotion per advert, call handling and no-shows in the maths, diaspora enquiries handled without illusions"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-language",
    "title": "Wrong script, no search",
    "body": "Armenian, Russian and transliterated queries never reconciled."
  },
  {
    "icon": "fa-solid fa-phone-slash",
    "title": "The phone rings out",
    "body": "Buyers simply call the next sofa or phone."
  },
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Faults left for inspection",
    "body": "A journey across Yerevan ending in an argument."
  },
  {
    "icon": "fa-solid fa-link",
    "title": "Payment links from strangers",
    "body": "Card details harvested by a fake courier page."
  },
  {
    "icon": "fa-solid fa-city",
    "title": "Marzer delivery unpriced",
    "body": "Gyumri and Vanadzor treated as suburbs."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Bargaining with no floor",
    "body": "Dram margin conceded one call at a time."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photographs at midnight",
    "body": "Colour, size and wear all left to imagination."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Diaspora stories trusted",
    "body": "Goods released on screenshots and sympathy."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Sold stock still advertised",
    "body": "Trust spent answering for items long gone."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Reposted until moderated",
    "body": "Duplicates doing the work content should."
  },
  {
    "icon": "fa-solid fa-arrow-trend-up",
    "title": "Promotion on everything",
    "body": "Visibility bought, calls per dram never counted."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Imported volume targets",
    "body": "A small country judged by a big country's plan."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "List.am Account & Advert Management",
    "href": "/ecommerce-management/",
    "body": "Category rules and moderation checked, adverts current, sold items taken down same day."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Armenian & Russian Listing Content",
    "body": "Armenian adverts with Russian and transliterated search terms buyers really type."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "List.am Search & Category Placement",
    "href": "/ecommerce-seo/",
    "body": "Exact models, attributes and locations for category browsing and filters."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotion & Dram Pricing",
    "href": "/ecommerce-ppc/",
    "body": "Raising and highlighting per margin, bargaining floors agreed before calls begin."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Local Timing",
    "body": "Heating, renovation, school, wedding season and New Year planned in advance."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Classifieds Photography",
    "href": "/ecommerce-creative-content/",
    "body": "Daylight, flaws, model plates and scale, so inspection confirms rather than surprises."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Call & Handover Conversion",
    "href": "/conversion-rate-optimization/",
    "body": "Armenian-speaking answers, inspection terms and safe meeting routines."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "href": "/ecommerce-marketing/",
    "body": "Calls and sales per dram, routed between List.am, direct and regional marketplaces."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Category demand for furniture, appliances, phones and building materials in Armenia",
      "Current rules, fees and commercial terms verified live",
      "Seasonal timing around winter heating, spring renovation, wedding season and New Year"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Exact models, attributes and specifications",
      "Condition, faults and terms stated before the call",
      "Location and delivery basis clear from Yerevan outward",
      "Warranty or inspection position in plain words"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Advert Structure",
    "items": [
      "Correct categories, no duplicate reposting",
      "Stock located so dispatch or handover is fast",
      "Yerevan and regional offers separated where terms differ",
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
    "Stock accurate and located in Armenia",
    "Armenian dram pricing with fees and service time included",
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
    "Campaigns around winter heating, spring renovation, wedding season and New Year",
    "Strong lines featured honestly",
    "Slow stock repriced or removed, not promoted"
  ],
  [
    "Fees, delivery, time and losses in the Armenian dram model",
    "Budget kept honest against Armenia's scale",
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
    "Tax and invoicing position kept correct in Armenia",
    "Fee and policy changes reviewed as they land",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A pale curved sofa and chairs in a bright minimalist room",
    "title": "Furniture & home"
  },
  {
    "img": "/images/can-ind-electronics.webp",
    "alt": "Headphones and speakers on shelves in an audio store",
    "title": "Electronics & audio"
  },
  {
    "img": "/images/ebay-tile-scale.webp",
    "alt": "A yellow tape measure and metal rulers on a white surface",
    "title": "Dimensions shown"
  },
  {
    "img": "/images/trk-desk.webp",
    "alt": "A calculator, glasses and notebook on a white desk",
    "title": "Dram pricing"
  },
  {
    "img": "/images/ebay-hero.webp",
    "alt": "Rails of assorted clothing and framed pictures inside a vintage resale shop",
    "title": "Resale & clothing"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery truck being unloaded with boxed furniture on a street",
    "title": "Delivery beyond Yerevan"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A hand holding a phone showing a fashion shopping app",
    "title": "Phone-first buyers"
  },
  {
    "img": "/images/trk-packing.webp",
    "alt": "Hands packing a parcel beside a laptop and checklist",
    "title": "Careful dispatch"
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
      "Categories Armenia buyers are actually hunting"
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
      "Fast dispatch or handover from Yerevan",
      "Items exactly as described",
      "Reputation protected sale by sale"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Photograph",
  "List in Armenian",
  "Season peak",
  "Bargain & clear",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Local Calendar",
    "items": [
      "Winter heating, spring renovation, wedding season and New Year",
      "Stock ready before demand, not during it",
      "Photography and staffing capacity planned"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Armenian dram pricing with fee and delivery floors",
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
    "body": "Category demand in Armenia and a model with fees, delivery and time in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A seasonal calendar, with List.am, direct and other channels decided per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Condition, language and handover routines fixed before promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal selling at Armenia's honest scale, visibility only where it pays."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Performance, disputes and net monitored weekly, then more stock only where the model works."
  }
];

const fitRows = [
  {
    "goal": "Be found in every script",
    "fit": "Armenian, Russian and transliteration handled cleanly."
  },
  {
    "goal": "Stop failed inspections",
    "fit": "Wear and dimensions told before the journey."
  },
  {
    "goal": "Make promotion prove itself",
    "fit": "Calls per dram, advert by advert."
  },
  {
    "goal": "Refuse payment scams",
    "fit": "Bank-verified money, no buyer links, ever."
  },
  {
    "goal": "Sell beyond Yerevan",
    "fit": "Marzer delivery priced in the advert."
  },
  {
    "goal": "Bargain without bleeding",
    "fit": "Floors set before the phone rings."
  },
  {
    "goal": "Time the seasons",
    "fit": "Heating and renovation listed early."
  },
  {
    "goal": "Size Armenia honestly",
    "fit": "List.am for local demand, other channels for scale."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Classifieds-First Thinking",
    "body": "We run List.am as local classifieds, not as a checkout marketplace."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Scale",
    "body": "No big-market promises for Armenia; we say the ceiling plainly."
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
    "body": "Proceeds after fees, delivery and time in Armenian dram — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "List.am, your own store and regional channels, each used for what it is good at."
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
    "name": "Yerevan furniture seller",
    "sub": "List.am — home goods",
    "img": "/images/dub-ind-home.webp",
    "alt": "A light sofa and shelving beside large garden windows",
    "gallery": "Inspection without surprises",
    "challenge": "Nice pieces, dim photographs and buyers discovering wear at the door.",
    "services": "Armenian adverts, flaw photography, dimensions and delivery prices by area.",
    "strategy": "Russian search terms added where buyers use them; sold stock removed daily.",
    "result": "Fewer failed viewings and steadier prices.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Failed viewings"
      },
      {
        "value": "Steadier",
        "label": "Prices"
      },
      {
        "value": "Cleaner",
        "label": "Adverts"
      }
    ]
  },
  {
    "name": "Appliance and phone shop",
    "sub": "List.am — electronics",
    "img": "/images/aus-ind-electronics.webp",
    "alt": "Headphones and small speakers on slatted wooden retail shelves",
    "gallery": "Promotion with proof",
    "challenge": "Every advert boosted, nobody able to say which calls it bought.",
    "services": "Model-exact listings, call tracking habits and promotion per margin.",
    "strategy": "Condition and warranty position stated; payment verified in the bank only.",
    "result": "Better calls per dram and fewer disputes.",
    "metrics": [
      {
        "value": "Better",
        "label": "Calls per dram"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Safer",
        "label": "Payment"
      }
    ]
  },
  {
    "name": "Retailer adding classifieds",
    "sub": "List.am — business listings",
    "img": "/images/trk-team.webp",
    "alt": "Colleagues reviewing charts together in an office",
    "gallery": "Right-sized channel",
    "challenge": "Large-market targets, a small team and unanswered phones.",
    "services": "Category audit, staffing for calls and honest volume planning.",
    "strategy": "Only serviceable lines listed; diaspora enquiries verified before release.",
    "result": "Sales the team can actually fulfil.",
    "metrics": [
      {
        "value": "Realistic",
        "label": "Volume"
      },
      {
        "value": "Answered",
        "label": "Calls"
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
    <div className="lam-card-head">
      <span className="lam-tile lam-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="lam-list-card">
      <div className="lam-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ListAmSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero lam-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">List.am Seller Management</Pill>
              <h1>List.am Seller Management for Classifieds in Armenia</h1>
              <p className="lead">List.am is Armenia's noticeboard: flats and cars beside phones, sofas, appliances, jobs and services, searched in Armenian script, in Russian, and in the Latin transliteration people type when their keyboard disagrees. Demand gathers in Yerevan, buyers call and inspect, and the national market is small enough that reputation is a real asset and a real risk. We run List.am as Armenian classifieds, not as a miniature Amazon: listings findable in every script buyers use, condition told straight, dram prices with a floor, safe meeting or delivery, and promotion judged by calls rather than hope.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row lam-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a List.am audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lam-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-hero.webp"
                  alt="A grey sectional sofa in a living room with large garden windows"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="lam-hero-stats">
                {heroStats.map((s) => (
                  <div className="lam-hero-stat" key={s.label}>
                    <span className="lam-hero-stat-icon">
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
      <section className="section lam-page">
        <div className="container">
          <div className="lam-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>List.am seller challenges we solve</h2>
            <p className="lead">List.am rarely punishes sellers for lacking adverts. It punishes unreadable scripts, unanswered phones, optimistic condition and trusting handovers — quickly, and in a market where people remember names.</p>
          </div>
          <div className="lam-prob-grid">
            {problems.map((pr) => (
              <article className="lam-prob-card" key={pr.title}>
                <span className="lam-tile lam-tile-orange lam-tile-lg">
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
      <section className="section section-soft lam-page">
        <div className="container">
          <div className="lam-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our List.am services</h2>
            <p className="lead">Eight services ordered for a noticeboard: rules and scripts, honest adverts, then calls, handover and promotion that can prove itself.</p>
          </div>
          <div className="lam-services-grid">
            {services.map((sv) => (
              <article className="lam-service-card" key={sv.num}>
                <p className="lam-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="lam-closing">Comparing neighbouring routes? See <Link href="/olx-seller-management/">OLX</Link>, <Link href="/avito-seller-management/">Avito</Link>, <Link href="/facebook-marketplace-seller-management/">Facebook Marketplace</Link> and <Link href="/wildberries-seller-management/">Wildberries</Link>, or browse <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft lam-page">
        <div className="container">
          <div className="lam-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Classifieds operations, Yerevan first</h2>
            <p className="lead">Daily operations for a phone-led board: adverts current, calls answered in Armenian, delivery to the marzer priced, and no item released on a screenshot.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="lam-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to how Armenia actually buys.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section lam-page">
        <div className="container">
          <div className="lam-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Advert, script & condition optimization</h2>
            <p className="lead">Category, attributes, script and condition decide whether the right buyer finds you and believes you. An omitted fault becomes a wasted journey, not a metric.</p>
          </div>
          <div className="lam-ops-grid">
            {catalogCards.map((c) => (
              <article className="lam-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="lam-closing">On many accounts we review, the real standards live in one person's head. Writing them down is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft lam-page">
        <div className="container">
          <div className="lam-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>List.am search in Armenian, Russian & transliteration</h2>
            <p className="lead">Discovery is category filters plus keywords in three habits of typing. Exact models and honest locations outperform advert spam.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="lam-closing">Platform search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  lam-page">
        <div className="container">
          <div className="lam-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>List.am promotion, dram pricing & bargaining</h2>
            <p className="lead">Promotion amplifies an advert; it cannot repair one. Price, floor and condition first, then visibility where margin allows.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="lam-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, honest local economics are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft lam-page">
        <div className="container">
          <div className="lam-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Honest classifieds photography</h2>
            <p className="lead">Photographs do the first inspection. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="lam-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="lam-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="lam-bullets-card">
            <div className="lam-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="lam-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section lam-page lam-navy">
        <div className="container">
          <div className="lam-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from advert to inspected, paid handover</h2>
            <p className="lead">Conversion is answering fast, telling the truth about wear, and being the seller Yerevan recommends by name.</p>
          </div>
          <div className="lam-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="lam-journey-item">
                <h4 className="lam-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right lam-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="lam-conv-grid">
            {conversionCards.map((c) => (
              <article className="lam-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list lam-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="lam-closing lam-closing-navy">In a small market, being believed is worth more than being boosted. Trust quietly out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  lam-page">
        <div className="container">
          <div className="lam-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Scams, moderation & reputation</h2>
            <p className="lead">The monitoring layer. Fake transfers, link scams and no-shows quietly cost more than promotion ever returns.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section lam-page">
        <div className="container">
          <div className="lam-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Seasons & Armenian demand peaks</h2>
            <p className="lead">Heating before winter, renovation in spring, weddings, school and New Year — stock listed before demand, with call capacity to match.</p>
          </div>
          <div className="lam-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="lam-timeline-item">
                <h4 className="lam-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right lam-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="lam-ops-grid">
            {campaignCards.map((c) => (
              <article className="lam-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="lam-closing">Season peaks are won on stock ready weeks earlier, not on promotion bought during the rush.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft lam-page">
        <div className="container">
          <div className="lam-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our List.am growth process</h2>
            <p className="lead">Six steps, with rules, honesty and local maths deliberately first. Promoting listings that lose money is effort spent in the wrong order.</p>
          </div>
          <div className="lam-steps-grid">
            {steps.map((st) => (
              <article className="lam-step-card" key={st.num}>
                <p className="lam-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="lam-closing">More listings only help if each one pays. Standards and net per sale come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section lam-page">
        <div className="container">
          <div className="lam-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>List.am services by business goal</h2>
            <p className="lead">Start from the outcome: fewer disputes, safer payment, or a channel sized honestly to Armenia.</p>
          </div>
          <div className="lam-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`lam-compare-row${i % 2 === 1 ? " lam-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft lam-page">
        <div className="container">
          <div className="lam-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for List.am</h2>
            <p className="lead">Eight reasons you can check. Ask us which stock we would refuse to list here at all, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="lam-why-grid">
            {whyUs.map((w) => (
              <article className="lam-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section lam-page">
        <div className="container">
          <div className="lam-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>List.am results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for Armenia sellers — directional outcomes only, never guaranteed sales, prices or ratings. Full write-ups on the case studies page.</p>
          </div>
          <div className="lam-case-grid">
            {cases.map((c) => (
              <article className="lam-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="lam-case-sub">{c.sub}</p>
                <Image className="lam-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="lam-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="lam-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="lam-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="lam-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="lam-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="lam-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="lam-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row lam-case-btns">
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
      <section className="section lam-page">
        <div className="container">
          <div className="lam-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>List.am FAQs</h2>
            <p className="lead">Eight questions that come up in most List.am conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section lam-page final-cta-blue lam-cta">
        <div className="container">
          <h2>Sell in Armenia like a local, not a tourist</h2>
          <p className="lead">Book a List.am audit. We will review rules, scripts and search terms, condition, promotion spend, call handling, scam exposure and handover, and tell you what belongs here, what belongs direct, and which two fixes come first — whether or not you hire us.</p>
          <div className="btn-row lam-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a List.am audit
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
