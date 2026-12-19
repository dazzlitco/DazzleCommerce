import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Divar Seller Management | Iran Classifieds, Honest Limits",
  description: "Divar seller management for local Iranian entities only: Persian classifieds listings, scam prevention and local operations — with sanctions, payment and banking restrictions stated plainly first.",
  alternates: { canonical: "https://dazzlecommerce.com/divar-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/divar-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Divar Seller Management | Iran Classifieds, Honest Limits",
    description: "Divar seller management for local Iranian entities only: Persian classifieds listings, scam prevention and local operations — with sanctions, payment and banking restrictions stated plainly first.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Divar Seller Management | Iran Classifieds, Honest Limits",
    description: "Divar seller management for local Iranian entities only: Persian classifieds listings, scam prevention and local operations — with sanctions, payment and banking restrictions stated plainly first.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign business sell on Divar?",
    "a": "Not in any normal sense, and we will not pretend otherwise. Iran is subject to extensive international sanctions, banking and payment restrictions, and Divar serves the domestic Iranian market in Persian with local accounts, local payment habits and local handover. A foreign company should assume cross-border selling, international card acceptance and repatriating proceeds are unavailable or unlawful without specific legal advice and licences. We do not help evade sanctions, disguise origin or route payments around restrictions."
  },
  {
    "q": "Who is this page actually for?",
    "a": "Lawfully operating local Iranian entities selling to local buyers — and even then, any engagement with us is subject to sanctions and legal review on our side and may not be possible at all. If that review says no, the answer is no, however attractive the market looks."
  },
  {
    "q": "What is Divar?",
    "a": "Iran's best-known classifieds platform: property, cars, phones, electronics, furniture, jobs and services, listed city by city and negotiated directly between the parties. It is a noticeboard with search and chat, not a managed marketplace with warehousing, guaranteed payment and returns. Current categories, fees and rules must be verified locally."
  },
  {
    "q": "Is there escrow or buyer protection?",
    "a": "Assume not, unless a specific current feature for a specific category proves otherwise. Classifieds money usually moves directly between buyer and seller, which puts the entire burden of inspection, payment confirmation and fraud prevention on the people in the chat. Plan for that, not for a protection scheme you hope exists."
  },
  {
    "q": "How do payments work?",
    "a": "Locally, in rials or tomans as quoted, through Iranian banking and payment habits — with all the restrictions that sanctions place on international cards, foreign accounts and transfers. Nobody should build a model that depends on getting money in or out of Iran through normal global rails, and we will not design workarounds."
  },
  {
    "q": "What scams should sellers expect?",
    "a": "Forged transfer receipts, fake payment or delivery pages, advance-fee stories, overpayment tricks, stolen-goods risk, odometer and accident-history lies on cars, and pressure to hurry or move off-platform. Confirm funds in your own account, never from a screenshot; inspect documents; meet publicly for anything valuable."
  },
  {
    "q": "How do fees generally work?",
    "a": "Expect some mix of free and paid listings, category charges and paid visibility under current local terms, which change and must be checked in Persian. The larger costs are usually labour per listing, failed meetups, transport and fraud losses. We model net per item including time, in local currency, with inflation in mind."
  },
  {
    "q": "What sells, and in what language?",
    "a": "Persian, always — titles, specifications, condition and chat, with prices stated the way local buyers expect. Cars, property, phones, appliances and furniture dominate classifieds behaviour; precise model names, city and neighbourhood, and honest condition matter far more than brand storytelling."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Iran only",
    "label": "Local entities, local buyers"
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "value": "Sanctions",
    "label": "Legal review first"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Persian",
    "label": "Listings and chat"
  },
  {
    "icon": "fa-solid fa-people-arrows",
    "value": "Classifieds",
    "label": "No escrow assumed"
  }
];

const heroChecks = [
  "Sanctions first, marketing second: Iran is under extensive international sanctions, and we do not help anyone evade them — any engagement needs legal review and may not be possible",
  "Local Iranian entities only: no normal cross-border selling, international card payments or foreign bank settlement should be assumed",
  "Classifieds discipline in Persian: verified condition, safe meetups, no escrow assumed, and scam routines for every chat"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Sanctions treated as a detail",
    "body": "A market plan built before anyone asked a lawyer."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Cross-border assumptions",
    "body": "Foreign cards, shipping and settlement that do not exist."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Escrow imagined",
    "body": "Protection assumed where money moves person to person."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Forged receipts accepted",
    "body": "Goods released on a screenshot."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "English listings",
    "body": "Copy local buyers neither search nor trust."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Condition and history hidden",
    "body": "Accidents, repairs and faults found at inspection."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "City and neighbourhood vague",
    "body": "Buyers cannot judge whether a visit is realistic."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Prices stale in inflation",
    "body": "Listings left behind by the currency."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Chats answered slowly",
    "body": "The next similar listing gets the buyer."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Unsafe handovers",
    "body": "Cars and cash exchanged in the wrong place."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Documents unchecked",
    "body": "Ownership and identity taken on trust."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Labour never counted",
    "body": "Days of chat for one modest sale."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Divar Eligibility & Account Review",
    "href": "/ecommerce-management/",
    "body": "Sanctions and legal review first; local entity, account and category rules verified in Persian."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Persian Classifieds Listings",
    "body": "Cars, property, electronics and goods described precisely, condition and history stated."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "City & Category Discovery",
    "href": "/ecommerce-seo/",
    "body": "City, neighbourhood and the exact Persian terms buyers search."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing & Visibility",
    "href": "/ecommerce-ppc/",
    "body": "Local-currency pricing kept current; paid visibility only where current terms make sense."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Local Demand Calendar",
    "body": "Nowruz, seasons, school and moving patterns planned around real stock."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Listing Photography",
    "href": "/ecommerce-creative-content/",
    "body": "Honest daylight photographs, documents and faults handled carefully."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Chat & Inspection Conversion",
    "href": "/conversion-rate-optimization/",
    "body": "Fast Persian answers, confirmed inspections, fewer wasted visits."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Honesty",
    "href": "/ecommerce-marketing/",
    "body": "Net per listing after time — and a plain answer when Divar is not a lawful or sensible route."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Legal and sanctions position, before anything",
      "Local demand by city and category",
      "Current listing fees and rules in Persian"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Exact model, year, mileage or specification",
      "Accident, repair and fault history stated",
      "Documents and ownership position clear",
      "City, neighbourhood and inspection terms"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Listing Structure",
    "items": [
      "Stock located so inspection is easy",
      "Sold listings removed the same day",
      "Prices refreshed as the currency moves",
      "No duplicate or phantom listings"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Enquiries and failed visits by category",
      "Prices reviewed against comparable listings",
      "Stale listings corrected or withdrawn",
      "Fraud attempts logged and briefed"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Local entity and account position verified",
    "Items inspected, documented and photographed",
    "Local-currency pricing kept current"
  ],
  [
    "Persian chats answered while intent is warm",
    "Inspections confirmed, public where value demands",
    "Funds confirmed in-account before handover"
  ],
  [
    "Fees, transport and time reconciled locally",
    "Reporting on net per listing",
    "Fraud attempts escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Exact Persian model and category terms",
    "City and neighbourhood in every listing",
    "Specifications buyers filter by"
  ],
  [
    "Price positioned against comparable listings",
    "Fresh listings when local demand peaks",
    "Titles written for search, not slogans"
  ],
  [
    "Competing local listings tracked",
    "Nowruz and seasonal demand watched",
    "No keyword stuffing or bait prices"
  ]
];

const paidLists: string[][] = [
  [
    "Paid listings or visibility only under current local terms",
    "Price corrected before promotion, always",
    "High-value categories promoted selectively"
  ],
  [
    "Nowruz and seasonal peaks planned",
    "Documented, honest listings featured",
    "Stale stock repriced, not boosted"
  ],
  [
    "Labour and failed visits in the model",
    "Budget in local currency, inflation-aware",
    "Measured on completed sales, never views"
  ]
];

const healthLists: string[][] = [
  [
    "Sanctions and legal boundaries reviewed, not bent",
    "No payment routing or origin disguise, ever",
    "Reports and fraud attempts monitored"
  ],
  [
    "Receipts verified in-account, never by screenshot",
    "Documents and ownership checked",
    "Safe-meetup rules for cars and valuables"
  ],
  [
    "Local tax and licensing kept correct",
    "Policy and fee changes reviewed in Persian",
    "Exception reporting, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/dub-ind-auto.webp",
    "alt": "A mechanic inspecting a car engine with the bonnet open",
    "title": "Cars & vehicles"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "Headphones and speakers arranged on wooden wall shelves",
    "title": "Electronics"
  },
  {
    "img": "/images/dub-ind-home.webp",
    "alt": "A bright living room with a grey sofa and garden views",
    "title": "Property & home"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A removal truck being loaded with furniture on a city street",
    "title": "Furniture & moving"
  },
  {
    "img": "/images/resx-category.webp",
    "alt": "A person browsing a grid of product listings on a laptop",
    "title": "Listing management"
  },
  {
    "img": "/images/dub-cx-language.webp",
    "alt": "A woman in a headscarf working at a laptop with papers beside her",
    "title": "Persian-language operations"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers on slatted wooden shelving",
    "title": "Phones & audio"
  },
  {
    "img": "/images/aut-insight-cro.webp",
    "alt": "Close-up of a car brake assembly mounted on workshop equipment",
    "title": "Parts & inspection"
  }
];

const creativeLists: string[][] = [
  [
    "Every side, interior and document-relevant detail",
    "Faults and repairs photographed in daylight",
    "Odometer, model plate or specification where relevant",
    "Screens and appliances switched on"
  ],
  [
    "Rooms lit honestly, dimensions stated",
    "No borrowed or stock photographs",
    "Personal data kept out of images",
    "Scale made obvious on a phone screen"
  ]
];

const journeyLabels = [
  "City search",
  "Persian chat",
  "Inspection",
  "Paid & handed over"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable local listings",
      "Neighbourhood stated plainly",
      "Current prices in a moving currency"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "History and faults before the visit",
      "Exact specifications in Persian",
      "Documents position made clear"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "No escrow assumed, so verify everything",
      "Funds confirmed in your own account",
      "Public inspections for anything valuable"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Visits confirmed the same day",
      "Item exactly as described",
      "Sold listings removed promptly"
    ]
  }
];

const campaignTimeline = [
  "Legal review",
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
      "Nowruz, seasons, school and moving patterns",
      "Stock listed before demand, not during it",
      "Inspection capacity planned honestly"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Local-currency floors, refreshed often",
      "Offer rules agreed in advance",
      "Inflation treated as a pricing fact"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Local Traffic",
    "items": [
      "Exact models and neighbourhoods leading",
      "Documented listings over loud ones",
      "No bait prices or phantom stock"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net after time and failed visits",
      "Sell-through by city and category",
      "Learnings fed into the next intake"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Legal Audit",
    "body": "Sanctions, entity, payment and account position first. If the answer is no, we say no."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local demand and comparable prices, with chat and inspection time in the model."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A local calendar for a local entity — no cross-border fiction anywhere in it."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Inspection, documents and Persian listings fixed before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal local listing, at honest classifieds scale."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Fraud, failed visits and net monitored weekly, within the law or not at all."
  }
];

const fitRows = [
  {
    "goal": "Check whether this is even lawful",
    "fit": "Sanctions and legal review before any marketing talk."
  },
  {
    "goal": "Sell cars with clean history",
    "fit": "Accidents, mileage and documents presented properly."
  },
  {
    "goal": "List property locally",
    "fit": "Neighbourhood, dimensions and terms buyers can trust."
  },
  {
    "goal": "Move electronics safely",
    "fit": "Specifications, faults and in-account payment confirmation."
  },
  {
    "goal": "Stop fraud losses",
    "fit": "Forged receipts and fake pages refused by routine."
  },
  {
    "goal": "Keep prices current",
    "fit": "Local-currency listings refreshed as conditions move."
  },
  {
    "goal": "Reduce wasted visits",
    "fit": "Condition stated before anyone travels."
  },
  {
    "goal": "Hear an honest no",
    "fit": "When Divar is not a lawful route for you, we say so."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Law Before Marketing",
    "body": "Sanctions review is step one, not a footnote."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "No Evasion, Ever",
    "body": "No payment routing, front companies or disguised origin."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Classifieds Discipline",
    "body": "No escrow assumed; verification built into every sale."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Persian-First Listings",
    "body": "Written for local buyers, not translated at them."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Nowruz and local seasons planned while stock can be prepared."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net per listing after time drives decisions, not views."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Local-currency proceeds after fees and hours, plainly stated."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Honest Channel Advice",
    "body": "Divar for lawful local classifieds — and a clear no where it does not fit."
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
    "name": "Local car dealer",
    "sub": "Divar — cars, one city",
    "img": "/images/aut-catalog.webp",
    "alt": "A silver vintage car parked in a warehouse lined with shelving",
    "gallery": "History stated up front",
    "challenge": "Accident and repair history argued at every inspection.",
    "services": "Inspection checklist and Persian listing standard.",
    "strategy": "Mileage, documents and faults photographed; funds verified in-account.",
    "result": "Fewer wasted visits and calmer negotiations.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Wasted visits"
      },
      {
        "value": "Clearer",
        "label": "History"
      },
      {
        "value": "Safer",
        "label": "Payment"
      }
    ]
  },
  {
    "name": "Local property listings",
    "sub": "Divar — property & home",
    "img": "/images/fur-insight-seo.webp",
    "alt": "A spacious apartment living room with floor-to-ceiling windows at sunset",
    "gallery": "Neighbourhood honesty",
    "challenge": "Vague locations and stale prices drawing the wrong enquiries.",
    "services": "Neighbourhood, dimension and price-refresh routine.",
    "strategy": "Honest daylight photographs and terms stated in Persian.",
    "result": "Better-matched enquiries.",
    "metrics": [
      {
        "value": "Better",
        "label": "Enquiries"
      },
      {
        "value": "Current",
        "label": "Prices"
      },
      {
        "value": "Fewer",
        "label": "Dead listings"
      }
    ]
  },
  {
    "name": "Local appliances seller",
    "sub": "Divar — home goods",
    "img": "/images/cs-kit-hero.webp",
    "alt": "A modern kitchen with open shelves, jars and stainless-steel pans",
    "gallery": "Tested before listed",
    "challenge": "Untested appliances and forged-receipt attempts.",
    "services": "Testing, grading and fraud scripts.",
    "strategy": "Appliances shown working; no handover on a screenshot.",
    "result": "Safer sales and fewer disputes.",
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
    <div className="div-card-head">
      <span className="div-tile div-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="div-list-card">
      <div className="div-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function DivarSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero div-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Divar Seller Management</Pill>
              <h1>Divar Seller Management for Local Iranian Classifieds — Sanctions First</h1>
              <p className="lead">Start with the part other agencies bury: Iran is under extensive international sanctions, with severe banking, payment and trade restrictions. Divar, Iran's best-known classifieds platform, is a domestic, Persian-language market for local buyers and sellers — not a cross-border channel for foreign businesses, and not something we will help anyone reach by evading sanctions, disguising origin or routing payments around restrictions. This page is for lawfully operating local Iranian entities, and even then any engagement is subject to sanctions and legal review and may not be possible at all. Within those boundaries, Divar is cars, property, phones, furniture and services negotiated directly, with no escrow to assume and fraud prevention entirely on you.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row div-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Divar eligibility audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="div-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-marketplace-cairo-bazaar.webp"
                  alt="A lantern-lit bazaar arcade crowded with stalls and shoppers"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="div-hero-stats">
                {heroStats.map((s) => (
                  <div className="div-hero-stat" key={s.label}>
                    <span className="div-hero-stat-icon">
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
      <section className="section div-page">
        <div className="container">
          <div className="div-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Divar seller challenges we solve</h2>
            <p className="lead">The first challenge is legal, the second is payment, and only the third is marketing. Most classifieds losses after that are fraud, hidden history and wasted visits — none of them fixed by louder listings.</p>
          </div>
          <div className="div-prob-grid">
            {problems.map((pr) => (
              <article className="div-prob-card" key={pr.title}>
                <span className="div-tile div-tile-orange div-tile-lg">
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
      <section className="section section-soft div-page">
        <div className="container">
          <div className="div-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Divar services</h2>
            <p className="lead">Eight services in the only defensible order: sanctions and eligibility review, Persian listings, then local pricing, inspections and fraud discipline.</p>
          </div>
          <div className="div-services-grid">
            {services.map((sv) => (
              <article className="div-service-card" key={sv.num}>
                <p className="div-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="div-closing">Comparing lawful options? See <Link href="/digikala-seller-management/">Digikala</Link>, <Link href="/olx-seller-management/">OLX</Link>, <Link href="/dubizzle-seller-management/">dubizzle</Link> and <Link href="/avito-seller-management/">Avito</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft div-page">
        <div className="container">
          <div className="div-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Local classifieds operations</h2>
            <p className="lead">Daily operations for a local entity — items inspected and documented, chats answered in Persian, funds confirmed in-account, and no protection scheme assumed.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="div-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a sanctions, legal and fraud gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section div-page">
        <div className="container">
          <div className="div-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listing, history &amp; document optimization</h2>
            <p className="lead">Model, year, mileage, accident history, documents and neighbourhood are the listing. In classifieds with no escrow assumed, an omission is not a conversion leak; it is a dispute with no referee.</p>
          </div>
          <div className="div-ops-grid">
            {catalogCards.map((c) => (
              <article className="div-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="div-closing">On many accounts we review, the real inspection standard lives in one person's head. Writing it down is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft div-page">
        <div className="container">
          <div className="div-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Divar city search &amp; discovery</h2>
            <p className="lead">Discovery is city, neighbourhood and exact model, in Persian. Buyers compare a handful of similar listings, so precision and a current price beat volume.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="div-closing">Classifieds search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  div-page">
        <div className="container">
          <div className="div-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Divar pricing, fees &amp; visibility</h2>
            <p className="lead">Visibility matters less than a local-currency price that is still true this week, survives negotiation, and is attached to a listing buyers believe.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="div-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, lawful local economics are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft div-page">
        <div className="container">
          <div className="div-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Classifieds photography &amp; creative</h2>
            <p className="lead">Photographs are the inspection before the inspection. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="div-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="div-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="div-bullets-card">
            <div className="div-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="div-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section div-page div-navy">
        <div className="container">
          <div className="div-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from city search to a verified handover</h2>
            <p className="lead">Conversion is being the seller whose history is believed, documents are in order, price is current and payment is verified before anything moves.</p>
          </div>
          <div className="div-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="div-journey-item">
                <h4 className="div-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right div-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="div-conv-grid">
            {conversionCards.map((c) => (
              <article className="div-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list div-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="div-closing div-closing-navy">With no escrow assumed, verification is the conversion strategy. Trust, checked properly, out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  div-page">
        <div className="container">
          <div className="div-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Sanctions, fraud &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Legal boundaries, forged receipts, document problems and failed visits matter far more than listing views.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section div-page">
        <div className="container">
          <div className="div-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Nowruz, seasons &amp; local peaks</h2>
            <p className="lead">The calendar runs on Nowruz, seasons, school and moving patterns — planned locally, with items inspected and prices current before demand arrives.</p>
          </div>
          <div className="div-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="div-timeline-item">
                <h4 className="div-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right div-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="div-ops-grid">
            {campaignCards.map((c) => (
              <article className="div-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="div-closing">Local peaks are won on documented stock listed weeks earlier, not on hurried listings with last month's prices.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft div-page">
        <div className="container">
          <div className="div-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Divar process</h2>
            <p className="lead">Six steps, with sanctions and legal review deliberately first. Marketing a route that is not lawful for you is not a service.</p>
          </div>
          <div className="div-steps-grid">
            {steps.map((st) => (
              <article className="div-step-card" key={st.num}>
                <p className="div-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="div-closing">If the legal review says no, there is no step two. That clarity is part of the work.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section div-page">
        <div className="container">
          <div className="div-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Divar services by business goal</h2>
            <p className="lead">Start from the outcome — including, for many foreign businesses, the honest outcome that this channel is not open to them.</p>
          </div>
          <div className="div-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`div-compare-row${i % 2 === 1 ? " div-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft div-page">
        <div className="container">
          <div className="div-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Divar</h2>
            <p className="lead">Eight reasons you can check. Ask us what we would refuse to do on this channel, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="div-why-grid">
            {whyUs.map((w) => (
              <article className="div-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section div-page">
        <div className="container">
          <div className="div-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Divar results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for lawful local sellers — directional outcomes only, never guaranteed sales, prices or eligibility. Full write-ups on the case studies page.</p>
          </div>
          <div className="div-case-grid">
            {cases.map((c) => (
              <article className="div-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="div-case-sub">{c.sub}</p>
                <Image className="div-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="div-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="div-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="div-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="div-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="div-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="div-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="div-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row div-case-btns">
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
      <section className="section div-page">
        <div className="container">
          <div className="div-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Divar FAQs</h2>
            <p className="lead">Eight questions that come up in most Divar conversations, sanctions first. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section div-page final-cta-blue div-cta">
        <div className="container">
          <h2>Legal review first, then honest local classifieds</h2>
          <p className="lead">Book a Divar eligibility audit. We will review the sanctions and legal position, entity and payment reality, account rules, Persian listings, fraud exposure and net per listing — and if this channel is not lawfully open to you, we will tell you that plainly instead of selling you a workaround.</p>
          <div className="btn-row div-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Divar eligibility audit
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
