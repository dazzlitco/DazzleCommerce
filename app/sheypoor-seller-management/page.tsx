import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Sheypoor Seller Management | Iran Classifieds, Honest Limits",
  description: "Sheypoor seller management for local Iranian entities only: Persian classifieds, smaller reach than Divar, scam prevention — with sanctions, payment and banking restrictions stated first.",
  alternates: { canonical: "https://dazzlecommerce.com/sheypoor-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/sheypoor-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Sheypoor Seller Management | Iran Classifieds, Honest Limits",
    description: "Sheypoor seller management for local Iranian entities only: Persian classifieds, smaller reach than Divar, scam prevention — with sanctions, payment and banking restrictions stated first.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sheypoor Seller Management | Iran Classifieds, Honest Limits",
    description: "Sheypoor seller management for local Iranian entities only: Persian classifieds, smaller reach than Divar, scam prevention — with sanctions, payment and banking restrictions stated first.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign company sell through Sheypoor?",
    "a": "Assume no. Iran is under extensive international sanctions with severe banking, payment and trade restrictions, and Sheypoor is a domestic Persian-language classifieds site for local buyers and sellers. Foreign cards, normal cross-border shipping and repatriating proceeds through global rails should not be assumed, and specific legal advice would be essential for any exception. We do not help evade sanctions, disguise origin or route payments around restrictions."
  },
  {
    "q": "Who can this page help?",
    "a": "Lawfully operating local Iranian entities selling locally — subject, on our side, to sanctions and legal review that may mean an engagement is not possible at all. We would rather say that in the first conversation than invoice around it."
  },
  {
    "q": "How does Sheypoor compare with Divar?",
    "a": "It covers similar classifieds ground — cars, property, phones, home goods, jobs and services — with generally smaller reach. For a local seller that can still be useful: less crowded categories in some cities, a second board for stock that has not moved, and different enquiries. It is a supplement to plan honestly, not a replacement to hype."
  },
  {
    "q": "Is payment protected?",
    "a": "Assume no escrow and no marketplace guarantee unless a specific current feature proves otherwise for that category. Money normally moves directly between local parties, so inspection, documents and confirming funds in your own account are the protection. A screenshot of a transfer is not payment."
  },
  {
    "q": "What currency and payment reality applies?",
    "a": "Local currency, local banking habits, and prices that need refreshing as conditions move. Nothing in a sane plan depends on international cards, foreign accounts or getting proceeds out of Iran, and we will not design workarounds for any of that."
  },
  {
    "q": "What scams are common on classifieds like this?",
    "a": "Forged receipts, fake payment or delivery pages, advance fees, overpayment stories, hidden accident or repair history, stolen-goods risk and urgency designed to stop you checking. The defences are dull and effective: verify in-account, inspect documents, meet publicly, and let hurried strangers hurry elsewhere."
  },
  {
    "q": "How do fees generally work?",
    "a": "Expect free and paid listings, category charges or visibility options under current local terms, to be verified in Persian before budgeting. On a smaller board the bigger question is whether enquiry volume justifies the labour per listing at all — which is exactly what we measure."
  },
  {
    "q": "When is Sheypoor worth a local seller's time?",
    "a": "When the category and city actually produce enquiries, when stock is already photographed and documented for another board, and when chat labour is shared rather than duplicated. If a month of honest data says otherwise, we will recommend dropping it."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Iran only",
    "label": "Domestic market"
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "value": "Sanctions",
    "label": "Review before marketing"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Persian",
    "label": "Listings and chat"
  },
  {
    "icon": "fa-solid fa-people-arrows",
    "value": "Smaller reach",
    "label": "Second classifieds board"
  }
];

const heroChecks = [
  "The same hard boundary as every Iranian channel: extensive sanctions and banking restrictions, local entities only, and no help evading any of it",
  "Smaller than Divar and planned that way — a supplementary local board, never the whole strategy or a cross-border route",
  "Persian listings, verified condition, in-account payment confirmation and safe inspections, with no escrow assumed"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Sanctions discovered late",
    "body": "Plans made before a lawyer was asked."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Reach overestimated",
    "body": "A smaller board budgeted like the biggest one."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Cross-border fiction",
    "body": "Foreign payment and shipping assumed into existence."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Escrow imagined",
    "body": "Protection expected where parties pay each other."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Listings copied carelessly",
    "body": "Stale prices and sold items left live."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "English or machine Persian",
    "body": "Text local buyers neither search nor trust."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "History hidden",
    "body": "Repairs and faults found at inspection."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Receipts taken on trust",
    "body": "Goods released against a screenshot."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Chats duplicated badly",
    "body": "Two boards, nobody sure what was promised."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Unsafe inspections",
    "body": "Value and cash in the wrong place."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Documents unchecked",
    "body": "Ownership assumed from a friendly chat."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Labour unmeasured",
    "body": "Hours spent where enquiries never came."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Sheypoor Eligibility & Account Review",
    "href": "/ecommerce-management/",
    "body": "Sanctions and legal review first; local entity, account and category rules checked in Persian."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Persian Listing Adaptation",
    "body": "Documented stock adapted properly for this board, not pasted with stale prices."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "City & Category Discovery",
    "href": "/ecommerce-seo/",
    "body": "Where this board genuinely produces enquiries, city by city."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing & Visibility",
    "href": "/ecommerce-ppc/",
    "body": "Current local-currency prices; paid options only where enquiry data justifies them."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Local Demand Calendar",
    "body": "Nowruz, seasons and moving patterns, shared with your other local listings."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Listing Photography",
    "href": "/ecommerce-creative-content/",
    "body": "Honest daylight sets reused intelligently, faults included."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Chat & Inspection Conversion",
    "href": "/conversion-rate-optimization/",
    "body": "One disciplined inbox routine across boards, confirmed inspections."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Keep-or-Drop Advice",
    "href": "/ecommerce-marketing/",
    "body": "Enquiries and net per listing — including a plain recommendation to stop if it does not pay."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Legal and sanctions position first",
      "Which cities and categories actually enquire",
      "Current fees and rules in Persian"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Exact model, year and specification",
      "Faults, repairs and history stated",
      "Documents and ownership clear",
      "Neighbourhood and inspection terms"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Listing Structure",
    "items": [
      "One stock list across boards",
      "Sold items removed everywhere, same day",
      "Prices refreshed together",
      "No duplicate or phantom listings"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Enquiries per listing by city",
      "Labour compared with the bigger board",
      "Dead categories dropped",
      "Fraud attempts logged and briefed"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Local entity and account verified",
    "Stock inspected once, listed consistently",
    "Local-currency prices kept current"
  ],
  [
    "Persian chats handled in one routine",
    "Inspections confirmed and public where needed",
    "Funds confirmed in-account before handover"
  ],
  [
    "Fees and time reconciled per board",
    "Reporting on enquiries and net",
    "Fraud attempts escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Exact Persian model and category terms",
    "City and neighbourhood stated",
    "Specifications buyers filter by"
  ],
  [
    "Prices matched to comparable listings",
    "Fresh stock when demand peaks",
    "Titles for search, not slogans"
  ],
  [
    "Less crowded categories identified",
    "Nowruz and seasonal demand watched",
    "No bait prices or keyword stuffing"
  ]
];

const paidLists: string[][] = [
  [
    "Paid visibility only where enquiries prove it",
    "Price corrected before promotion",
    "High-value listings selected, not everything"
  ],
  [
    "Seasonal peaks shared across boards",
    "Documented listings featured",
    "Dead stock withdrawn, not boosted"
  ],
  [
    "Labour per board in the model",
    "Local-currency, inflation-aware budgets",
    "Measured on sales, never views"
  ]
];

const healthLists: string[][] = [
  [
    "Sanctions boundaries reviewed, never bent",
    "No payment routing or disguised origin",
    "Fraud attempts and reports monitored"
  ],
  [
    "In-account confirmation, never screenshots",
    "Documents and ownership checked",
    "Safe inspections for cars and valuables"
  ],
  [
    "Local tax and licensing correct",
    "Fee and policy changes read in Persian",
    "Exception reporting, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing electronics shelves in a brightly lit store",
    "title": "Electronics"
  },
  {
    "img": "/images/fur-hero.webp",
    "alt": "A bright living room with a sofa and large windows",
    "title": "Property & furniture"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Clothing rails of colourful dresses and shirts in a fashion studio",
    "title": "Clothing"
  },
  {
    "img": "/images/aut-insight-retain.webp",
    "alt": "Close-up of a silver alloy wheel with a red brake caliper",
    "title": "Cars & parts"
  },
  {
    "img": "/images/dub-ind-electronics.webp",
    "alt": "Colourful headphones and speakers on slatted wooden shelving",
    "title": "Phones & audio"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of a folded shirt, wallet, glasses, watch and shoe",
    "title": "Personal goods"
  },
  {
    "img": "/images/trk-packing.webp",
    "alt": "Hands packing a parcel beside a laptop and checklist",
    "title": "Packing & dispatch"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Local handover"
  }
];

const creativeLists: string[][] = [
  [
    "Every side in honest daylight",
    "Faults and repairs shown, not cropped",
    "Model plate, odometer or specification",
    "Appliances and screens switched on"
  ],
  [
    "Rooms with dimensions stated",
    "No borrowed photographs",
    "Personal data kept out of frame",
    "Sets that work across local boards"
  ]
];

const journeyLabels = [
  "City search",
  "Persian chat",
  "Inspection",
  "Verified handover"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Priced against comparable local listings",
      "Neighbourhood plain",
      "Current in a moving currency"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "History before the visit",
      "Exact Persian specifications",
      "Documents position clear"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "No escrow assumed",
      "Funds verified in-account",
      "Public inspections for value"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Visits confirmed",
      "Item as described",
      "Sold listings removed everywhere"
    ]
  }
];

const campaignTimeline = [
  "Legal review",
  "Inspect once",
  "List on both boards",
  "Demand peak",
  "Offers & clearance",
  "Keep or drop"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Local Calendar",
    "items": [
      "Nowruz, seasons, school and moving",
      "Stock ready before demand",
      "Shared preparation across boards"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Local floors, refreshed often",
      "Offer rules agreed once",
      "Inflation treated as fact"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Local Traffic",
    "items": [
      "Categories where this board enquires",
      "Exact models and neighbourhoods",
      "No phantom stock"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net per board after labour",
      "Cities that earned their keep",
      "Keep-or-drop decided on data"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Legal Audit",
    "body": "Sanctions, entity and payment reality first. If it is not lawful, it stops there."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Which cities and categories on this board actually produce enquiries."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A supplementary local board in a local plan — no cross-border fiction."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "One inspection and listing standard across boards."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal listing where data says buyers are."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Fraud, labour and net weekly; keep, shrink or drop on evidence."
  }
];

const fitRows = [
  {
    "goal": "Check lawfulness first",
    "fit": "Sanctions review before marketing talk."
  },
  {
    "goal": "Add a second local board",
    "fit": "Documented stock without duplicated chaos."
  },
  {
    "goal": "Reach less crowded categories",
    "fit": "Cities where enquiries are real."
  },
  {
    "goal": "Move stock that has stalled",
    "fit": "Fresh eyes, current prices, honest condition."
  },
  {
    "goal": "Stop fraud losses",
    "fit": "Forged receipts refused by routine."
  },
  {
    "goal": "Keep boards consistent",
    "fit": "One stock list, sold items removed everywhere."
  },
  {
    "goal": "Measure the labour",
    "fit": "Hours per enquiry, board by board."
  },
  {
    "goal": "Hear an honest no",
    "fit": "Not lawful, or not worth it — we say either."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Law Before Marketing",
    "body": "Sanctions review is step one."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "No Evasion, Ever",
    "body": "No routing, fronts or disguised origin."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Honest About Reach",
    "body": "Smaller board, planned as one."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Persian-First Listings",
    "body": "Written for local buyers."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "One Stock Discipline",
    "body": "Inspected once, consistent everywhere."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Enquiries and net, not views."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Labour per board stated plainly."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Keep-or-Drop Honesty",
    "body": "We will recommend stopping what does not pay."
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
    "name": "Local home-goods seller",
    "sub": "Sheypoor — furniture & appliances",
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "gallery": "A second board, properly run",
    "challenge": "Copied listings with stale prices and sold items still live.",
    "services": "One stock list, price-refresh and fraud routines.",
    "strategy": "Tested items, Persian condition notes, in-account payment.",
    "result": "Cleaner enquiries and fewer arguments.",
    "metrics": [
      {
        "value": "Cleaner",
        "label": "Enquiries"
      },
      {
        "value": "Current",
        "label": "Prices"
      },
      {
        "value": "Safer",
        "label": "Payment"
      }
    ]
  },
  {
    "name": "Local clothing reseller",
    "sub": "Sheypoor — clothing",
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Colourful clothing rails inside a bright fashion store",
    "gallery": "Less crowded categories",
    "challenge": "Everything listed everywhere, labour spread thin.",
    "services": "Category and city enquiry analysis.",
    "strategy": "Only proven categories kept on this board.",
    "result": "Better return on chat time.",
    "metrics": [
      {
        "value": "Better",
        "label": "Time return"
      },
      {
        "value": "Fewer",
        "label": "Dead listings"
      },
      {
        "value": "Clearer",
        "label": "Focus"
      }
    ]
  },
  {
    "name": "Local small trader",
    "sub": "Sheypoor — mixed goods",
    "img": "/images/cs-lumen-hero.webp",
    "alt": "A white t-shirt on a rail in a studio with pinned sketches",
    "gallery": "Keep-or-drop on data",
    "challenge": "Months of listings with no idea which board paid.",
    "services": "Per-board enquiry and labour tracking.",
    "strategy": "Stock concentrated where buyers actually were.",
    "result": "Less work for the same local sales.",
    "metrics": [
      {
        "value": "Less",
        "label": "Wasted labour"
      },
      {
        "value": "Clearer",
        "label": "Boards"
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
    <div className="shy-card-head">
      <span className="shy-tile shy-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="shy-list-card">
      <div className="shy-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SheypoorSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero shy-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Sheypoor Seller Management</Pill>
              <h1>Sheypoor Seller Management for Local Iranian Classifieds — Sanctions First</h1>
              <p className="lead">The boundary comes before the opportunity. Iran is under extensive international sanctions, with severe banking, payment and trade restrictions; Sheypoor is a domestic, Persian-language classifieds board — cars, property, phones, home goods and services — for local buyers and sellers. It is not a cross-border channel for foreign businesses, and we will not help anyone evade sanctions, disguise origin or route payments around restrictions. For lawfully operating local Iranian entities, subject to sanctions and legal review that may make any engagement impossible, Sheypoor's honest role is usually a smaller second board beside Divar: useful where its categories enquire, wasteful where they do not, and always run with no escrow assumed.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row shy-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Sheypoor eligibility audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="shy-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/shopee-hero.webp"
                  alt="A crowded night market with illuminated stalls and shoppers"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="shy-hero-stats">
                {heroStats.map((s) => (
                  <div className="shy-hero-stat" key={s.label}>
                    <span className="shy-hero-stat-icon">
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
      <section className="section shy-page">
        <div className="container">
          <div className="shy-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Sheypoor seller challenges we solve</h2>
            <p className="lead">Legal eligibility first, reach second, fraud third. After that the losses are familiar classifieds ones: stale copied listings, hidden history, forged receipts and chat labour nobody measured.</p>
          </div>
          <div className="shy-prob-grid">
            {problems.map((pr) => (
              <article className="shy-prob-card" key={pr.title}>
                <span className="shy-tile shy-tile-orange shy-tile-lg">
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
      <section className="section section-soft shy-page">
        <div className="container">
          <div className="shy-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Sheypoor services</h2>
            <p className="lead">Eight services in a defensible order: sanctions review, Persian listings adapted properly, then city-level enquiry data and keep-or-drop discipline.</p>
          </div>
          <div className="shy-services-grid">
            {services.map((sv) => (
              <article className="shy-service-card" key={sv.num}>
                <p className="shy-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="shy-closing">Comparing lawful local options? See <Link href="/divar-seller-management/">Divar</Link>, <Link href="/digikala-seller-management/">Digikala</Link>, <Link href="/olx-seller-management/">OLX</Link> and <Link href="/dubizzle-seller-management/">dubizzle</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft shy-page">
        <div className="container">
          <div className="shy-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Second-board classifieds operations</h2>
            <p className="lead">Daily operations without duplicated chaos — stock inspected once, prices refreshed together, chats in Persian, and payment verified in-account.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="shy-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a sanctions, legal and fraud gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section shy-page">
        <div className="container">
          <div className="shy-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listing, history &amp; consistency optimization</h2>
            <p className="lead">Exact model, history, documents and neighbourhood — and the same truth on every board. With no escrow assumed, inconsistency is a dispute waiting for a referee who does not exist.</p>
          </div>
          <div className="shy-ops-grid">
            {catalogCards.map((c) => (
              <article className="shy-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="shy-closing">On many accounts we review, sold items stay live on the second board for weeks. One stock list fixes more than any promotion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft shy-page">
        <div className="container">
          <div className="shy-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Sheypoor city search &amp; discovery</h2>
            <p className="lead">Discovery is city, category and exact Persian terms, on a board where some categories enquire and some simply do not. Knowing which is the work.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="shy-closing">Classifieds search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  shy-page">
        <div className="container">
          <div className="shy-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Sheypoor pricing, fees &amp; visibility</h2>
            <p className="lead">Paid visibility on a smaller board must earn its place enquiry by enquiry, behind a current local-currency price buyers believe.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="shy-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, lawful local economics are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft shy-page">
        <div className="container">
          <div className="shy-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Classifieds photography &amp; creative</h2>
            <p className="lead">Photographs are the inspection before the inspection. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="shy-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="shy-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="shy-bullets-card">
            <div className="shy-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="shy-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section shy-page shy-navy">
        <div className="container">
          <div className="shy-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from city search to a verified handover</h2>
            <p className="lead">Conversion is a believed listing, a current price, a confirmed inspection and funds verified before anything moves.</p>
          </div>
          <div className="shy-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="shy-journey-item">
                <h4 className="shy-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right shy-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="shy-conv-grid">
            {conversionCards.map((c) => (
              <article className="shy-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list shy-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="shy-closing shy-closing-navy">With no escrow assumed, verification is the strategy — on a small board exactly as on a large one.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  shy-page">
        <div className="container">
          <div className="shy-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Sanctions, fraud &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Legal boundaries, forged receipts, stale listings and labour per enquiry matter more than views.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section shy-page">
        <div className="container">
          <div className="shy-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Nowruz, seasons &amp; local peaks</h2>
            <p className="lead">The calendar runs on Nowruz, seasons, school and moving patterns — prepared once, listed consistently, measured board by board.</p>
          </div>
          <div className="shy-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="shy-timeline-item">
                <h4 className="shy-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right shy-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="shy-ops-grid">
            {campaignCards.map((c) => (
              <article className="shy-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="shy-closing">Peaks are won on documented stock and current prices, not on copied listings from last season.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft shy-page">
        <div className="container">
          <div className="shy-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Sheypoor process</h2>
            <p className="lead">Six steps, with sanctions and legal review first and a keep-or-drop decision built into the end.</p>
          </div>
          <div className="shy-steps-grid">
            {steps.map((st) => (
              <article className="shy-step-card" key={st.num}>
                <p className="shy-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="shy-closing">If the legal review says no, or the enquiries say no, we say no. Both answers save money.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section shy-page">
        <div className="container">
          <div className="shy-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Sheypoor services by business goal</h2>
            <p className="lead">Start from the outcome — including the honest outcome, for foreign businesses, that this channel is not open to them.</p>
          </div>
          <div className="shy-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`shy-compare-row${i % 2 === 1 ? " shy-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft shy-page">
        <div className="container">
          <div className="shy-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Sheypoor</h2>
            <p className="lead">Eight reasons you can check. Ask us what we would refuse to do here, and when we would tell you to drop the board entirely.</p>
          </div>
          <div className="shy-why-grid">
            {whyUs.map((w) => (
              <article className="shy-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section shy-page">
        <div className="container">
          <div className="shy-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Sheypoor results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for lawful local sellers — directional outcomes only, never guaranteed sales, reach or eligibility. Full write-ups on the case studies page.</p>
          </div>
          <div className="shy-case-grid">
            {cases.map((c) => (
              <article className="shy-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="shy-case-sub">{c.sub}</p>
                <Image className="shy-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="shy-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="shy-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="shy-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="shy-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="shy-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="shy-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="shy-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row shy-case-btns">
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
      <section className="section shy-page">
        <div className="container">
          <div className="shy-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Sheypoor FAQs</h2>
            <p className="lead">Eight questions that come up in most Sheypoor conversations, sanctions first. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section shy-page final-cta-blue shy-cta">
        <div className="container">
          <h2>Legal review first, then a second board that earns its keep</h2>
          <p className="lead">Book a Sheypoor eligibility audit. We will review the sanctions and legal position, entity and payment reality, which cities and categories actually enquire, fraud exposure and labour per listing — and if this channel is not lawfully open to you, or simply not worth your time, we will say so plainly.</p>
          <div className="btn-row shy-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Sheypoor eligibility audit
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
