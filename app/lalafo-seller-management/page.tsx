import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Lalafo Seller Management | Kyrgyzstan Classifieds",
  description: "Lalafo seller management for Kyrgyzstan and CIS classifieds: Russian and Kyrgyz listings in som, scam prevention, safe meetups and an honest C2C ceiling — no escrow assumed.",
  alternates: { canonical: "https://dazzlecommerce.com/lalafo-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/lalafo-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Lalafo Seller Management | Kyrgyzstan Classifieds",
    description: "Lalafo seller management for Kyrgyzstan and CIS classifieds: Russian and Kyrgyz listings in som, scam prevention, safe meetups and an honest C2C ceiling — no escrow assumed.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lalafo Seller Management | Kyrgyzstan Classifieds",
    description: "Lalafo seller management for Kyrgyzstan and CIS classifieds: Russian and Kyrgyz listings in som, scam prevention, safe meetups and an honest C2C ceiling — no escrow assumed.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Lalafo, and where does it actually operate?",
    "a": "Lalafo is a classifieds platform rooted in Kyrgyzstan, best known in Bishkek and other Kyrgyz cities, with a history of operating in other CIS and nearby markets. Which country sites are active, and under what rules, changes over time — so we verify the current country, categories and terms before planning anything, rather than assuming a regional footprint from an old press release."
  },
  {
    "q": "Is Lalafo a marketplace with checkout and buyer protection?",
    "a": "Assume not. It is classifieds: listings, search and direct contact between buyer and seller. Unless a specific current feature for a specific category proves otherwise, plan for no escrow, no platform-held payment and no managed returns. Money and goods usually change hands directly, which puts inspection and fraud prevention entirely on you."
  },
  {
    "q": "Can a foreign business scale on Lalafo?",
    "a": "Only within a modest, local ceiling, and usually only through a genuinely local presence. This is C2C and small-trader behaviour — phones, cars, furniture, clothing, appliances, property and services negotiated in chat and often completed in person. It is not a cross-border fulfilment channel, and we will say so plainly if your model needs warehousing, card checkout and predictable volume."
  },
  {
    "q": "What languages and currency should listings use?",
    "a": "Russian first for reach in Bishkek, with Kyrgyz where your buyers use it, and prices in Kyrgyz som stated the way local buyers expect. English listings read as foreign, untrustworthy or a scam. Chat, condition notes and meetup arrangements need the same local language, answered quickly."
  },
  {
    "q": "How do payment and delivery generally work?",
    "a": "Expect cash on meetup, cash on delivery where a courier is agreed between the parties, and local bank or mobile transfers — confirmed in your own account, never from a screenshot. Intercity delivery is something buyer and seller arrange and argue about themselves; do not model it as a guaranteed platform service."
  },
  {
    "q": "What scams should sellers expect?",
    "a": "Forged transfer receipts, fake payment and courier pages asking for card details, advance deposits for goods that do not exist, overpayment tricks, stolen phones, and pressure to hurry or move off-platform. Never enter card details into a link a buyer sends you, never release goods on a screenshot, and meet publicly for anything valuable."
  },
  {
    "q": "How do fees generally work?",
    "a": "Expect some mix of free and paid listings, category charges and paid visibility or promotion under current local terms, which change and must be checked on the live country site. The larger costs are usually chat labour, failed meetups, transport across Bishkek or between regions, and fraud losses. We model net per item including time, in som."
  },
  {
    "q": "What sells best, and what is the honest ceiling?",
    "a": "Well-priced, inspectable, local things: phones and electronics, cars and parts, furniture and appliances, clothing, and services. The ceiling is real — a small population, C2C negotiation on every item and no managed checkout. Lalafo can be a useful local noticeboard; it will not behave like Kaspi, Ozon or Wildberries, and budgets should reflect that."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Kyrgyzstan",
    "label": "Bishkek-led, CIS roots"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Russian / Kyrgyz",
    "label": "Listings and chat"
  },
  {
    "icon": "fa-solid fa-money-bill-wave",
    "value": "Som & cash",
    "label": "COD and meetups"
  },
  {
    "icon": "fa-solid fa-people-arrows",
    "value": "C2C classifieds",
    "label": "No escrow assumed"
  }
];

const heroChecks = [
  "No escrow assumed: payment, inspection and fraud prevention sit with you on every single sale",
  "Russian and Kyrgyz listings priced in som, written for Bishkek and regional buyers — not translated English",
  "An honest C2C ceiling: a useful local noticeboard, never sold to you as a scalable cross-border marketplace"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Escrow imagined",
    "body": "Protection assumed where money moves person to person."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Cross-border assumptions",
    "body": "Checkout, warehousing and settlement that classifieds do not offer."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Fake courier links clicked",
    "body": "Card details entered into a page the buyer sent."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Forged receipts accepted",
    "body": "A phone released on a screenshot."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "English listings",
    "body": "Copy Kyrgyz buyers neither search nor trust."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Condition hidden",
    "body": "Battery health, repairs and faults found at the meetup."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "City and district vague",
    "body": "Buyers cannot judge whether the trip is realistic."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Prices in the wrong currency",
    "body": "Dollars quoted where buyers think in som."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Chats answered slowly",
    "body": "The next similar listing in Bishkek gets the buyer."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Unsafe handovers",
    "body": "Cars, phones and cash exchanged in the wrong place."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Documents unchecked",
    "body": "Ownership, IMEI and identity taken on trust."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Labour never counted",
    "body": "An evening of chat for one modest sale."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Lalafo Country & Account Review",
    "href": "/ecommerce-management/",
    "body": "Which country site is live, what local presence is needed, and current category rules verified."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Russian & Kyrgyz Classifieds Listings",
    "body": "Phones, cars, furniture and goods described precisely, condition and faults stated."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "City & Category Discovery",
    "href": "/ecommerce-seo/",
    "body": "Bishkek, Osh and regional terms, districts and the exact models buyers search."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing & Visibility",
    "href": "/ecommerce-ppc/",
    "body": "Som pricing that survives negotiation; paid visibility only where current terms make sense."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Local Demand Calendar",
    "body": "Nowruz, school start, winter, harvest and moving patterns planned around real stock."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Listing Photography",
    "href": "/ecommerce-creative-content/",
    "body": "Honest daylight photographs, faults shown, personal data kept out."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Chat & Meetup Conversion",
    "href": "/conversion-rate-optimization/",
    "body": "Fast local-language answers, confirmed meetups, fewer wasted trips."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Honesty",
    "href": "/ecommerce-marketing/",
    "body": "Net per listing after time — and a plain answer when Lalafo is too small for the goal."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Current country site, categories and fees",
      "Local demand by city and category",
      "Comparable som prices, checked live"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Exact model, storage, year or specification",
      "Repairs, battery health and faults stated",
      "Documents and ownership position clear",
      "City, district and meetup terms"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Listing Structure",
    "items": [
      "Stock located so inspection is easy",
      "Sold listings removed the same day",
      "No duplicate or phantom listings",
      "Prices in som, refreshed as rates move"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Enquiries and failed meetups by category",
      "Prices reviewed against comparable listings",
      "Stale listings corrected or withdrawn",
      "Fraud attempts logged and briefed"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Local account and contact position verified",
    "Items inspected, tested and photographed",
    "Som pricing with a negotiation floor"
  ],
  [
    "Russian and Kyrgyz chats answered fast",
    "Meetups confirmed, public where value demands",
    "Cash counted or funds confirmed in-account"
  ],
  [
    "Fees, transport and time reconciled",
    "Reporting on net per listing",
    "Fraud attempts escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Exact model and category terms in Russian",
    "Kyrgyz terms where buyers use them",
    "City and district in every listing"
  ],
  [
    "Specifications buyers filter by",
    "Price positioned against local comparables",
    "Fresh listings when demand peaks"
  ],
  [
    "Competing Bishkek listings tracked",
    "Seasonal demand watched, not guessed",
    "No keyword stuffing or bait prices"
  ]
];

const paidLists: string[][] = [
  [
    "Paid listings or visibility only under current terms",
    "Price corrected before promotion, always",
    "High-value items promoted selectively"
  ],
  [
    "Nowruz, school and winter peaks planned",
    "Documented, honest listings featured",
    "Stale stock repriced, not boosted"
  ],
  [
    "Chat labour and failed trips in the model",
    "Budget in som, with a hard ceiling",
    "Measured on completed sales, never views"
  ]
];

const healthLists: string[][] = [
  [
    "No card details into links buyers send",
    "Fake courier and payment pages refused",
    "Reports and fraud attempts monitored"
  ],
  [
    "Receipts verified in-account, never by screenshot",
    "IMEI, documents and ownership checked",
    "Safe-meetup rules for cars and phones"
  ],
  [
    "Local tax and trader rules kept correct",
    "Policy and fee changes reviewed locally",
    "Exception reporting, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aus-ind-auto.webp",
    "alt": "A mechanic working under the open bonnet of a car in a workshop",
    "title": "Cars & inspection"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "Headphones and round speakers arranged on light wooden wall shelves",
    "title": "Phones & electronics"
  },
  {
    "img": "/images/dub-ind-home.webp",
    "alt": "A bright living room with a grey sofa and floor-to-ceiling garden windows",
    "title": "Property & home"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A white removal truck being loaded with boxes on a city street",
    "title": "Furniture & moving"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Patterned garments on rails in a boutique with a staircase",
    "title": "Clothing"
  },
  {
    "img": "/images/resx-category.webp",
    "alt": "A person browsing a grid of product listings on a laptop",
    "title": "Listing management"
  },
  {
    "img": "/images/cs-sab-challenge.webp",
    "alt": "A courier in a yellow jacket receiving a cash payment at a door",
    "title": "Cash on handover"
  },
  {
    "img": "/images/aut-insight-cro.webp",
    "alt": "A car brake disc and suspension assembly mounted on workshop equipment",
    "title": "Parts & repairs"
  }
];

const creativeLists: string[][] = [
  [
    "Every side, interior and relevant detail",
    "Faults and repairs photographed in daylight",
    "Screens switched on, battery health shown",
    "Model plate or specification where relevant"
  ],
  [
    "Rooms lit honestly, dimensions stated",
    "No borrowed or stock photographs",
    "Plates and personal data handled carefully",
    "Scale made obvious on a phone screen"
  ]
];

const journeyLabels = [
  "City search",
  "Local-language chat",
  "Inspection",
  "Paid & handed over"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable local listings",
      "District stated plainly",
      "Som price with room to negotiate"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Faults before the meetup, not at it",
      "Exact specifications in Russian or Kyrgyz",
      "Documents position made clear"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "No escrow assumed, so verify everything",
      "Funds confirmed in your own account",
      "Public meetups for anything valuable"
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
  "Verify country",
  "Inspect & photograph",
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
      "Nowruz, school start, winter and moving patterns",
      "Stock listed before demand, not during it",
      "Meetup capacity planned honestly"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Som floors agreed in advance",
      "Offer rules for chat negotiation",
      "Exchange-rate moves treated as a fact"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Local Traffic",
    "items": [
      "Exact models and districts leading",
      "Documented listings over loud ones",
      "No bait prices or phantom stock"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net after time and failed trips",
      "Sell-through by city and category",
      "Learnings fed into the next intake"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Country Audit",
    "body": "Live country site, local presence, fees and ceiling first. If it is too small, we say so."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local demand and comparable som prices, with chat and meetup time in the model."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A Kyrgyz calendar for a local operation — no cross-border fiction anywhere in it."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Testing, documents and local-language listings fixed before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal local listing, at honest classifieds scale."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Fraud, failed meetups and net monitored weekly; scale only what the ceiling allows."
  }
];

const fitRows = [
  {
    "goal": "Test Kyrgyz demand cheaply",
    "fit": "Local listings before any larger Central Asia commitment."
  },
  {
    "goal": "Sell phones and electronics safely",
    "fit": "IMEI, battery health and in-account payment confirmation."
  },
  {
    "goal": "Move cars with clean history",
    "fit": "Repairs, mileage and documents presented properly."
  },
  {
    "goal": "Clear furniture and appliances",
    "fit": "District, dimensions and transport terms buyers can trust."
  },
  {
    "goal": "Stop fraud losses",
    "fit": "Fake courier links and forged receipts refused by routine."
  },
  {
    "goal": "Reach beyond Bishkek",
    "fit": "Osh and regional listings where delivery is genuinely workable."
  },
  {
    "goal": "Reduce wasted trips",
    "fit": "Condition stated before anyone travels."
  },
  {
    "goal": "Hear an honest no",
    "fit": "When Lalafo cannot carry your volume, we say so."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Ceiling Stated First",
    "body": "C2C scale is step one, not a footnote after the invoice."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "No Escrow Assumed",
    "body": "Verification built into every sale, not hoped for."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Scam Routines",
    "body": "Fake courier pages and forged receipts refused by script."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Local-Language Listings",
    "body": "Russian and Kyrgyz written for buyers, not translated at them."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Nowruz and school peaks planned while stock can be prepared."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net per listing after time drives decisions, not views."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Som proceeds after fees, transport and hours, plainly stated."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Honest Channel Advice",
    "body": "Lalafo for local classifieds — Kaspi or Uzum where you need a marketplace."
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
    "name": "Bishkek phone trader",
    "sub": "Lalafo — phones & electronics",
    "img": "/images/can-hero.webp",
    "alt": "A seller taping a shipping label onto a cardboard box among parcels",
    "gallery": "Tested before listed",
    "challenge": "Forged-receipt attempts and arguments over battery health.",
    "services": "Testing checklist, IMEI checks and fraud scripts.",
    "strategy": "Battery health photographed; no handover on a screenshot.",
    "result": "Safer sales and calmer meetups.",
    "metrics": [
      {
        "value": "Safer",
        "label": "Payment"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Clearer",
        "label": "Condition"
      }
    ]
  },
  {
    "name": "Local car seller",
    "sub": "Lalafo — cars, one city",
    "img": "/images/aut-catalog.webp",
    "alt": "A silver vintage car parked in a warehouse lined with shelving",
    "gallery": "History stated up front",
    "challenge": "Repair history argued at every inspection.",
    "services": "Inspection standard and Russian listing template.",
    "strategy": "Mileage, documents and faults shown before the visit.",
    "result": "Fewer wasted trips.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Wasted trips"
      },
      {
        "value": "Clearer",
        "label": "History"
      },
      {
        "value": "Better",
        "label": "Enquiries"
      }
    ]
  },
  {
    "name": "Furniture and appliances seller",
    "sub": "Lalafo — home goods",
    "img": "/images/cs-kit-hero.webp",
    "alt": "A modern kitchen with open shelves, jars and stainless-steel pans",
    "gallery": "District and dimensions",
    "challenge": "Vague locations drawing buyers from the wrong side of the city.",
    "services": "District, dimension and transport routine.",
    "strategy": "Appliances shown working; delivery terms stated in som.",
    "result": "Better-matched enquiries.",
    "metrics": [
      {
        "value": "Better",
        "label": "Enquiries"
      },
      {
        "value": "Fewer",
        "label": "Dead listings"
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
    <div className="lal-card-head">
      <span className="lal-tile lal-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="lal-list-card">
      <div className="lal-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function LalafoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero lal-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Lalafo Seller Management</Pill>
              <h1>Lalafo Seller Management for Kyrgyzstan Classifieds — Local, C2C, No Escrow Assumed</h1>
              <p className="lead">Lalafo is Kyrgyzstan's familiar classifieds noticeboard — phones, cars, furniture, clothing, property and services, listed city by city and negotiated directly in Russian or Kyrgyz, priced in som and usually settled in cash or by local transfer. It has CIS roots, but which country sites are active changes, so we verify the current footprint before planning. What it is not is a managed marketplace: assume no escrow, no platform checkout, no warehousing and no returns referee. That makes it genuinely useful for local, inspectable stock and a local trader who answers chat fast — and the wrong answer for cross-border volume. We manage it on those terms, with scam prevention built into every sale.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row lal-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Lalafo seller audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lal-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/daraz-hero.webp"
                  alt="A crowded covered market alley lined with colourful clothing and household stalls"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="lal-hero-stats">
                {heroStats.map((s) => (
                  <div className="lal-hero-stat" key={s.label}>
                    <span className="lal-hero-stat-icon">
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
      <section className="section lal-page">
        <div className="container">
          <div className="lal-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Lalafo seller challenges we solve</h2>
            <p className="lead">The losses here are rarely marketing losses. They are fake courier links, forged receipts, hidden faults and wasted trips across Bishkek — none of them fixed by louder listings.</p>
          </div>
          <div className="lal-prob-grid">
            {problems.map((pr) => (
              <article className="lal-prob-card" key={pr.title}>
                <span className="lal-tile lal-tile-orange lal-tile-lg">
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
      <section className="section section-soft lal-page">
        <div className="container">
          <div className="lal-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Lalafo services</h2>
            <p className="lead">Eight services in a defensible order: country and account reality, local-language listings, then som pricing, meetups and fraud discipline.</p>
          </div>
          <div className="lal-services-grid">
            {services.map((sv) => (
              <article className="lal-service-card" key={sv.num}>
                <p className="lal-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="lal-closing">Comparing options? See <Link href="/olx-seller-management/">OLX</Link>, <Link href="/kufar-seller-management/">Kufar</Link>, <Link href="/kaspi-seller-management/">Kaspi</Link> and <Link href="/uzum-market-seller-management/">Uzum Market</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link> (76 storefronts, 371 consumer marketplaces and 37 B2B platforms).</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft lal-page">
        <div className="container">
          <div className="lal-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Local classifieds operations in Kyrgyzstan</h2>
            <p className="lead">Daily operations for a local seller — items tested and documented, chats answered in Russian or Kyrgyz, cash counted or funds confirmed in-account, and no protection scheme assumed.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="lal-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a fraud and safe-meetup gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section lal-page">
        <div className="container">
          <div className="lal-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listing, condition &amp; document optimization</h2>
            <p className="lead">Model, storage, battery health, repairs, documents and district are the listing. In classifieds with no escrow assumed, an omission is not a conversion leak; it is a dispute with no referee.</p>
          </div>
          <div className="lal-ops-grid">
            {catalogCards.map((c) => (
              <article className="lal-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="lal-closing">On many accounts we review, the real testing standard lives in one person's head. Writing it down is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft lal-page">
        <div className="container">
          <div className="lal-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Lalafo city search &amp; discovery</h2>
            <p className="lead">Discovery is city, district and exact model, in the language buyers type. Buyers compare a handful of similar listings, so precision and a believable som price beat volume.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="lal-closing">Classifieds search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  lal-page">
        <div className="container">
          <div className="lal-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Lalafo pricing, fees &amp; visibility</h2>
            <p className="lead">Visibility matters less than a som price that survives negotiation and is attached to a listing buyers believe. Fees are checked on the live country site, never quoted from memory.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="lal-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, local som economics are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft lal-page">
        <div className="container">
          <div className="lal-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Classifieds photography &amp; creative</h2>
            <p className="lead">Photographs are the inspection before the inspection. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="lal-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="lal-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="lal-bullets-card">
            <div className="lal-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="lal-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section lal-page lal-navy">
        <div className="container">
          <div className="lal-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from city search to a verified handover</h2>
            <p className="lead">Conversion is being the seller whose condition notes are believed, documents are in order, price is fair in som and payment is verified before anything moves.</p>
          </div>
          <div className="lal-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="lal-journey-item">
                <h4 className="lal-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right lal-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="lal-conv-grid">
            {conversionCards.map((c) => (
              <article className="lal-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list lal-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="lal-closing lal-closing-navy">With no escrow assumed, verification is the conversion strategy. Trust, checked properly, out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  lal-page">
        <div className="container">
          <div className="lal-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Fraud, safety &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Fake courier pages, forged receipts, document problems and failed meetups matter far more than listing views.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section lal-page">
        <div className="container">
          <div className="lal-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Nowruz, seasons &amp; local peaks</h2>
            <p className="lead">The calendar runs on Nowruz, school start, winter, harvest and moving patterns — planned locally, with items tested and prices current before demand arrives.</p>
          </div>
          <div className="lal-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="lal-timeline-item">
                <h4 className="lal-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right lal-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="lal-ops-grid">
            {campaignCards.map((c) => (
              <article className="lal-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="lal-closing">Local peaks are won on tested stock listed weeks earlier, not on hurried listings with last month's prices.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft lal-page">
        <div className="container">
          <div className="lal-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Lalafo process</h2>
            <p className="lead">Six steps, with the country check and the C2C ceiling deliberately first. Marketing volume a noticeboard cannot carry is not a service.</p>
          </div>
          <div className="lal-steps-grid">
            {steps.map((st) => (
              <article className="lal-step-card" key={st.num}>
                <p className="lal-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="lal-closing">If the ceiling check says no, there is no step two. That clarity is part of the work.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section lal-page">
        <div className="container">
          <div className="lal-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Lalafo services by business goal</h2>
            <p className="lead">Start from the outcome — including, for many foreign businesses, the honest outcome that this channel is too local and too small for the goal.</p>
          </div>
          <div className="lal-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`lal-compare-row${i % 2 === 1 ? " lal-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft lal-page">
        <div className="container">
          <div className="lal-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Lalafo</h2>
            <p className="lead">Eight reasons you can check. Ask us what we would refuse to promise on this channel, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="lal-why-grid">
            {whyUs.map((w) => (
              <article className="lal-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section lal-page">
        <div className="container">
          <div className="lal-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Lalafo results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for local sellers — directional outcomes only, never guaranteed sales, prices or volume. Full write-ups on the case studies page.</p>
          </div>
          <div className="lal-case-grid">
            {cases.map((c) => (
              <article className="lal-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="lal-case-sub">{c.sub}</p>
                <Image className="lal-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="lal-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="lal-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="lal-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="lal-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="lal-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="lal-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="lal-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row lal-case-btns">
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
      <section className="section lal-page">
        <div className="container">
          <div className="lal-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Lalafo FAQs</h2>
            <p className="lead">Eight questions that come up in most Lalafo conversations, escrow and ceiling first. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section lal-page final-cta-blue lal-cta">
        <div className="container">
          <h2>Honest local classifieds, at classifieds scale</h2>
          <p className="lead">Book a Lalafo seller audit. We will verify the live country site and fees, local presence, Russian and Kyrgyz listings, fraud exposure, meetup routines and net per listing in som — and if a C2C noticeboard cannot carry your goal, we will tell you that plainly and point you at a real marketplace instead.</p>
          <div className="btn-row lal-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Lalafo seller audit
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
