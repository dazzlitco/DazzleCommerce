import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "DBA Seller Management | Danish Classifieds Agency (Den Blå Avis)",
  description: "DBA seller management for Denmark: Den Blå Avis classifieds for furniture, cars, electronics and used goods, Danish ads, business eligibility, safe payment, VAT, DAC7 and local logistics.",
  alternates: { canonical: "https://dazzlecommerce.com/dba-dk-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/dba-dk-seller-management/",
    siteName: "Dazzle Commerce",
    title: "DBA Seller Management | Danish Classifieds Agency (Den Blå Avis)",
    description: "DBA seller management for Denmark: Den Blå Avis classifieds for furniture, cars, electronics and used goods, Danish ads, business eligibility, safe payment, VAT, DAC7 and local logistics.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DBA Seller Management | Danish Classifieds Agency (Den Blå Avis)",
    description: "DBA seller management for Denmark: Den Blå Avis classifieds for furniture, cars, electronics and used goods, Danish ads, business eligibility, safe payment, VAT, DAC7 and local logistics.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is DBA a checkout marketplace?",
    "a": "Primarily no — it is Den Blå Avis classifieds. Ads and messages lead to collection or arranged shipping, with protected payment only where offered. We plan for no guaranteed escrow."
  },
  {
    "q": "Can a business sell on DBA?",
    "a": "Business routes exist, but eligibility, CVR, identity, packages and consumer obligations must be verified by category. Do not hide trade stock in private ads."
  },
  {
    "q": "How do fees generally work?",
    "a": "Ad or package fees and optional boosts vary by category, rather than one simple commission. Check current terms and judge cost per item sold."
  },
  {
    "q": "What does well here?",
    "a": "Danish design furniture, bikes and cars, quality used home goods, electronics, tools and children's items — local, inspectable and honestly described."
  },
  {
    "q": "Do we need Danish?",
    "a": "Yes. Buyers search designer, material and place terms in Danish and negotiate in Danish; English ads read as effort or risk."
  },
  {
    "q": "Original or replica — does it matter?",
    "a": "Completely. State attribution plainly, show marks and joints, and never let 'style of' hide in small print. Counterfeits are out."
  },
  {
    "q": "What about VAT and DAC7?",
    "a": "Danish VAT, EU rules and DAC7 reporting can apply to regular sellers. Classifieds format changes none of that; take tax advice."
  },
  {
    "q": "How do we avoid scams?",
    "a": "No external payment or courier links, no overpayment, verify funds in your own account, meet safely and keep communication documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-chair",
    "value": "Design-literate",
    "label": "Furniture with names"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Postcode first",
    "label": "Local and collectable"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Danish",
    "label": "Plain, exact ads"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Safe handover",
    "label": "Verified payment"
  }
];

const heroChecks = [
  "Classifieds, not guaranteed escrow: many categories close by message, collection and payment between parties, so scam prevention is built into every routine",
  "Business eligibility, CVR and category rules verified first; trade stock in private ads is a removal and legal risk",
  "Danish ads with designer, materials, dimensions, defects and postcode — the facts Danish buyers filter and judge by"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Design furniture, anonymous ad",
    "body": "Designer, maker, wood and era omitted where buyers pay for exactly that."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Replicas implied to be originals",
    "body": "'Style of' buried, trust and the account put at risk."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "A catalogue in a classifieds feed",
    "body": "National new-goods copy with no postcode or collection logic."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Trader in private clothing",
    "body": "CVR, consumer rights and VAT dodged until removal."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Dimensions and defects missing",
    "body": "Tables that will not fit and veneer damage found at the door."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Island logistics ignored",
    "body": "Zealand prices and promises applied to Jutland and Funen journeys."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Bikes and cars on adjectives",
    "body": "Frame numbers, service, faults and paperwork left vague."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Payment-link and courier scams",
    "body": "Fake shipping pages sent to hurried sellers."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow replies in English",
    "body": "The chair in the next postcode sold while you translated."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Summer-house stock in November",
    "body": "Garden and cabin goods mistimed by a season."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Prohibited and unsafe items",
    "body": "Restricted categories and recalled goods listed unchecked."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Sold ads still live",
    "body": "Messages for weeks about a sofa already in Odense."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "DBA Account & Eligibility Management",
    "body": "Private-versus-business status, identity, category rules and the daily rhythm once eligibility in Denmark is confirmed.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Ad Management",
    "body": "Danish titles, condition, dimensions, defects, location and terms for design furniture, cars and bikes, electronics, appliances, fashion, garden and tools, children's items and used household goods."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "DBA Search & Discovery",
    "body": "Research built on Danish search words, place names, brands, materials and the filters buyers actually use.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Boosts & Paid Visibility",
    "body": "Optional boosts, renewals and featured placement only where the item value and local demand justify the fee.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Local Timing",
    "body": "Stock timed to spring gardens and bikes, summer-house furnishing, student moves, autumn design hunting and January clear-outs, not to a warehouse clear-out alone."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Actual-Item Photography",
    "body": "The real item, every side, scale and flaws included — the trust currency of used and local trade.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Pricing & Message Conversion",
    "body": "Local price logic, fast replies and clear terms that turn views into viewings and sales.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Cost per sold item, sell-through by town and category, and an honest route to marketplaces or your own store where they fit better.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Danish keyword and category research by brand, material, era, size and place",
      "Local price comparison across Copenhagen, Aarhus, Odense, Aalborg and the islands and Jutland beyond",
      "Rules mapping: eligibility, prohibited goods, consumer rights, tax and category fees"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Ad Content",
    "items": [
      "Titles in Danish with item, brand or maker, size and place up front",
      "Condition graded honestly, defects named and photographed",
      "Dimensions, accessories, paperwork and what is not included",
      "Collection, shipping, payment and return terms stated before messages begin"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Stock Structure",
    "items": [
      "Unique items listed singly; low-value goods bundled sensibly",
      "Categories and filters matched to how buyers browse",
      "Local, shippable and bulky stock separated by logistics",
      "Sold items closed promptly, relists deliberate rather than spammy"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Views, messages, viewings and sales tracked per ad",
      "Price drops and renewals timed, not panicked",
      "Repeated questions fed back into the ad copy",
      "Scam, no-show and dispute patterns reviewed weekly"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — eligibility file and category rules in Denmark",
    "Ad creation, refresh, relist and sold-item hygiene",
    "Pricing in Danish kroner (DKK) against local comparables"
  ],
  [
    "Danish message handling with fast, plain replies",
    "Viewing, collection and shipping scheduling",
    "Payment verification and scam screening on every sale"
  ],
  [
    "Boost and renewal spend controlled per item",
    "Reporting on cost per sold item and sell-through",
    "Exceptions — no-shows, disputes, flagged ads — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Danish search terms, synonyms and place names buyers use",
    "Brand, maker, material and size in the title, not buried",
    "Category and filter completeness"
  ],
  [
    "First photograph that earns the click honestly",
    "Price positioned against the local feed",
    "Freshness, renewal and timing by category"
  ],
  [
    "Competitor ads tracked town by town",
    "Seasonal words added before demand peaks",
    "No keyword stuffing, duplicate ads or misleading attribution"
  ]
];

const paidLists: string[][] = [
  [
    "Boosts reserved for items whose margin can carry them",
    "Renewals timed to payday, weekends and season",
    "Featured placement tested by category, not bought by habit"
  ],
  [
    "Campaigns around spring gardens and bikes, summer-house furnishing, student moves, autumn design hunting and January clear-outs",
    "Local radius and category chosen before budget",
    "Creative refreshed when an ad goes stale"
  ],
  [
    "Fee, packing, travel and time in the margin model",
    "Budget split between classifieds and proper checkout channels",
    "Measured on sold items, never on views alone"
  ]
];

const healthLists: string[][] = [
  [
    "Flagged, removed or duplicated ads monitored",
    "Scam messages and fake payment attempts logged",
    "Reply speed and no-show rate tracked"
  ],
  [
    "Disputes and returns by cause, with ad fixes",
    "Payment verification before dispatch or handover",
    "Prohibited-goods and authenticity checks before listing"
  ],
  [
    "Compliance: Danish VAT, EU distance-selling and DAC7 platform reporting where the rules apply",
    "Consumer rights for traders kept current",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-acquisition-2.webp",
    "alt": "Material and fabric swatches with a white ball on a red surface",
    "title": "Materials & finish"
  },
  {
    "img": "/images/aus-ind-auto.webp",
    "alt": "A mechanic repairing an engine in a workshop",
    "title": "Cars & parts"
  },
  {
    "img": "/images/etsy-tile-lifestyle.webp",
    "alt": "Hands shaping a clay cup on a pottery wheel",
    "title": "Ceramics & craft"
  },
  {
    "img": "/images/can-ind-fashion.webp",
    "alt": "Bright patterned clothes on rails in a two-level shop",
    "title": "Fashion"
  },
  {
    "img": "/images/can-ind-sports.webp",
    "alt": "People training with resistance bands in a dark studio",
    "title": "Sports kit"
  },
  {
    "img": "/images/ebay-tile-main.webp",
    "alt": "An amber dropper bottle beside gel and two brown eggs on white",
    "title": "Small-item detail"
  },
  {
    "img": "/images/uk-journey-discover.webp",
    "alt": "A woman holding a phone showing a clothing item",
    "title": "Buyer messages"
  },
  {
    "img": "/images/etsy-case-harvest.webp",
    "alt": "Hands opening a small black presentation box",
    "title": "Packing small goods"
  }
];

const creativeLists: string[][] = [
  [
    "The actual item from every side, in daylight",
    "Flaws, wear and repairs photographed close",
    "Scale, labels, marks and serial-safe detail",
    "Accessories and everything included in one frame"
  ],
  [
    "Measurements shown, not merely claimed",
    "Colour kept honest across fabric, wood and finish",
    "Short working-condition clips for electronics and machines",
    "No stock photos passed off as the used item for sale"
  ]
];

const journeyLabels = [
  "Local search",
  "Ad & photos",
  "Message",
  "Safe handover"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price in Danish kroner (DKK) against the local feed, fees included",
      "Bundles where single items cannot carry an ad",
      "Price drops planned, not begged in messages"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Actual-item photographs with flaws visible",
      "Dimensions, materials and accessories up front",
      "Location and availability kept current"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Honest grading and attribution",
      "Trader status declared where it applies",
      "Payment and handover rules stated plainly"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Fast replies in Danish",
      "Appointments confirmed, no-shows managed",
      "Sold ads closed and buyers thanked"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Eligibility & rules",
  "Ads ready",
  "Season launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Denmark Calendar",
    "items": [
      "Spring gardens and bikes, summer-house furnishing, student moves, autumn design hunting and January clear-outs",
      "Stock photographed and priced before demand arrives",
      "Collection and carrier capacity planned for peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Asking prices with local evidence",
      "Renewal and price-drop cadence by category",
      "Boosts only where margin survives"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Local Traffic",
    "items": [
      "Visibility by town across Copenhagen, Aarhus, Odense, Aalborg and the islands and Jutland beyond",
      "Seasonal words and photographs refreshed",
      "No duplicate-ad spam across regions"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net proceeds after fees, packing, travel and time",
      "Sell-through by category and place",
      "Learnings fed into the next season"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Eligibility, stock fit, local demand, fees, tax and logistics in Denmark. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local prices and sell-through, plus a margin model with ad fees, boosts, packing, travel and disputes in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month local calendar, with channel choice — classifieds, auction, marketplace or store — decided per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Danish ads, actual-item photography and safe-sale routines fixed before any boost is bought."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal timing and selective visibility, inside category rules."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Scams, no-shows and sell-through monitored weekly, then more towns or categories where the model works."
  }
];

const fitRows = [
  {
    "goal": "Find out if you may sell here",
    "fit": "Eligibility review first: business seller eligibility, CVR, identity and category package rules must be verified — DBA ads are not a universal checkout."
  },
  {
    "goal": "Clear bulky or used stock",
    "fit": "Local pricing, collection routines and ads that answer the doorway question."
  },
  {
    "goal": "Stop time-wasting messages",
    "fit": "Dimensions, defects, place and terms in the ad, in Danish."
  },
  {
    "goal": "Price like the local feed",
    "fit": "Evidence from Copenhagen, Aarhus, Odense, Aalborg and the islands and Jutland beyond, in Danish kroner (DKK)."
  },
  {
    "goal": "Win a season",
    "fit": "Stock ready for spring gardens and bikes, summer-house furnishing, student moves, autumn design hunting and January clear-outs."
  },
  {
    "goal": "Sell safely",
    "fit": "Payment verification, scam screening and handover rules on every sale."
  },
  {
    "goal": "Stay lawful as a trader",
    "fit": "Danish VAT, EU distance-selling and DAC7 platform reporting where the rules apply, consumer rights and prohibited-goods checks."
  },
  {
    "goal": "Choose the right channel",
    "fit": "Classifieds for local and unique, checkout marketplaces and your store for repeatable new goods."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Classifieds-First Thinking",
    "body": "We run DBA as a Danish classified-ads marketplace, Den Blå Avis, not as a pretend web shop."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Limits",
    "body": "No guaranteed checkout, escrow or acceptance where none exists; we say so first."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Ad Discipline",
    "body": "Condition, dimensions and defects treated as the product, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Scams, disputes, flagged ads and no-shows monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Local seasons planned while stock can still be photographed."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Messages, viewings and sold items drive decisions, not views."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net proceeds after fees, packing and time — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Classifieds, auctions, marketplaces and your own store, each used for what it is good at."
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
    "name": "Design furniture dealer",
    "sub": "DBA — Danish design",
    "img": "/images/fsh-acquisition.webp",
    "alt": "A smiling woman seated in a living room beside a camera on a tripod",
    "gallery": "Names, wood, evidence",
    "challenge": "Good chairs advertised as 'nice old chairs' in English.",
    "services": "Danish research, photography and honest attribution.",
    "strategy": "Designer or 'in the style of' stated plainly, joints and veneer photographed, dimensions in centimetres.",
    "result": "The right buyers, fewer arguments at the door.",
    "metrics": [
      {
        "value": "Better",
        "label": "Buyer match"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Clearer",
        "label": "Attribution"
      }
    ]
  },
  {
    "name": "Used electronics trader",
    "sub": "DBA — electronics",
    "img": "/images/elc-lifecycle.webp",
    "alt": "Cables, chargers, a mouse and power bank strapped in a black case",
    "gallery": "Tested and complete",
    "challenge": "Devices sold without chargers, battery state or fault notes.",
    "services": "Grading, accessory checks and safe shipping.",
    "strategy": "What is included photographed, defects named, payment verified before dispatch.",
    "result": "Fewer returns and a reputation that survives classifieds.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Clearer",
        "label": "Grading"
      },
      {
        "value": "Safer",
        "label": "Payment"
      }
    ]
  },
  {
    "name": "Sports and home clearance",
    "sub": "DBA — local clearance",
    "img": "/images/sft-merchandising.webp",
    "alt": "Dumbbells and resistance bands laid on weathered wooden planks",
    "gallery": "Season and postcode",
    "challenge": "Training and garden stock listed at the wrong time, to the whole country.",
    "services": "Seasonal timing and local pricing.",
    "strategy": "January fitness, spring garden, collection windows and ads closed when sold.",
    "result": "Space cleared without freight eating the price.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Clearance"
      },
      {
        "value": "Lower",
        "label": "Logistics cost"
      },
      {
        "value": "Cleaner",
        "label": "Ad hygiene"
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
    <div className="dba-card-head">
      <span className="dba-tile dba-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="dba-list-card">
      <div className="dba-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function DbaDkSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero dba-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">DBA Seller Management</Pill>
              <h1>DBA Seller Management for Danish Classifieds</h1>
              <p className="lead">DBA — Den Blå Avis — is Denmark's long-running marketplace of used and local things: a Wegner-style chair in Aarhus, a cargo bike in Copenhagen, prams, tools, summer-house furniture and electronics that still have years in them. Danish buyers are design-literate, postcode-driven and allergic to vague ads. There is no basket to hide behind; the photograph, the Danish detail, the price in kroner and a safe handover do the work. We manage DBA as classifieds, honestly.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row dba-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a DBA audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="dba-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-insight-seo.webp"
                  alt="A pale sofa in a high-ceilinged living room at sunset"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="dba-hero-stats">
                {heroStats.map((s) => (
                  <div className="dba-hero-stat" key={s.label}>
                    <span className="dba-hero-stat-icon">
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
      <section className="section dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>DBA seller challenges we solve</h2>
            <p className="lead">Most stalled sellers here have a trust or logistics problem dressed up as a marketing one. Danish buyers who know design, filter by postcode and price, and message in Danish expecting a quick, plain answer will forgive a plain ad; they will not forgive a hidden defect.</p>
          </div>
          <div className="dba-prob-grid">
            {problems.map((pr) => (
              <article className="dba-prob-card" key={pr.title}>
                <span className="dba-tile dba-tile-orange dba-tile-lg">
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
      <section className="section section-soft dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our DBA services</h2>
            <p className="lead">Eight services in the order this channel judges you: eligibility and rules, honest Danish ads, then discovery, selective boosts and safe sales.</p>
          </div>
          <div className="dba-services-grid">
            {services.map((sv) => (
              <article className="dba-service-card" key={sv.num}>
                <p className="dba-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="dba-closing">Selling through checkout marketplaces and your own store too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Denmark classifieds account management</h2>
            <p className="lead">Daily operations for a Danish classified-ads marketplace, Den Blå Avis — fast Danish replies, appointments, payment verification and no improvising when a stranger sends a link.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="dba-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a classifieds safety gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listings, ads &amp; condition optimization</h2>
            <p className="lead">Condition, dimensions, defects, location and terms are the listing. In used and local trade, missing detail is not a conversion leak; it is the dispute, scheduled.</p>
          </div>
          <div className="dba-ops-grid">
            {catalogCards.map((c) => (
              <article className="dba-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dba-closing">On many ads we review, the defects and dimensions live only in the seller's head. Putting them in the Danish ad is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>DBA search &amp; local visibility</h2>
            <p className="lead">Discovery is Danish search, categories, filters and place. Words must match how buyers in Denmark actually look, not how a catalogue names things.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="dba-closing">Local classifieds search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>DBA boosts &amp; paid visibility</h2>
            <p className="lead">Paid visibility here means boosts and renewals, not a media plan. Timing, price and the first photograph usually beat spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="dba-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, restraint is the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Actual-item photography &amp; creative</h2>
            <p className="lead">Photographs must show the actual item, flaws included. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="dba-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="dba-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="dba-bullets-card">
            <div className="dba-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="dba-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section dba-page dba-navy">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from view to safe sale</h2>
            <p className="lead">You do not control a universal checkout, so conversion is upstream: the right town, an honest price, complete detail and a reply while the buyer still cares.</p>
          </div>
          <div className="dba-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="dba-journey-item">
                <h4 className="dba-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dba-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dba-conv-grid">
            {conversionCards.map((c) => (
              <article className="dba-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list dba-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="dba-closing dba-closing-navy">A fairly priced item collected tomorrow is worth more than a proud price and forty messages. Honest detail and fast replies quietly out-earn boosts.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, scams &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Scams, no-shows, flagged ads and disputes affect proceeds far more than view counts.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Seasons, towns &amp; local peaks</h2>
            <p className="lead">The calendar runs on spring gardens and bikes, summer-house furnishing, student moves, autumn design hunting and January clear-outs — planned with stock photographed and collection capacity ready.</p>
          </div>
          <div className="dba-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="dba-timeline-item">
                <h4 className="dba-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dba-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dba-ops-grid">
            {campaignCards.map((c) => (
              <article className="dba-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dba-closing">Local peaks are won on stock photographed and priced weeks earlier, not on ads written during the rush in Denmark.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our DBA growth process</h2>
            <p className="lead">Six steps, with eligibility and channel fit deliberately first. Photographing stock you may not lawfully sell is money spent in the wrong order.</p>
          </div>
          <div className="dba-steps-grid">
            {steps.map((st) => (
              <article className="dba-step-card" key={st.num}>
                <p className="dba-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="dba-closing">Boosting a vague or unlawful ad only gets it flagged faster. Eligibility and evidence come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>DBA services by business goal</h2>
            <p className="lead">Start from the outcome: a lawful launch, cleared bulky stock, or fewer messages that go nowhere.</p>
          </div>
          <div className="dba-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`dba-compare-row${i % 2 === 1 ? " dba-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for DBA</h2>
            <p className="lead">Eight reasons you can check. Ask us what we would refuse to list here, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="dba-why-grid">
            {whyUs.map((w) => (
              <article className="dba-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>DBA results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for design furniture, cars and bikes, electronics, appliances, fashion, garden and tools, children's items and used household goods in Denmark — directional outcomes only, never guaranteed sales, prices or acceptance. Full write-ups on the case studies page.</p>
          </div>
          <div className="dba-case-grid">
            {cases.map((c) => (
              <article className="dba-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="dba-case-sub">{c.sub}</p>
                <Image className="dba-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="dba-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="dba-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="dba-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="dba-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="dba-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="dba-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="dba-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row dba-case-btns">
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
      <section className="section dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>DBA FAQs</h2>
            <p className="lead">Eight questions that come up in most DBA conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section dba-page final-cta-blue dba-cta">
        <div className="container">
          <h2>Put Danish stock in front of Danish buyers, properly</h2>
          <p className="lead">Book a DBA audit. We will review eligibility, stock fit, Danish ads, local pricing, fees, tax, shipping and scam exposure, and tell you which lines belong here, which belong on a checkout marketplace and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row dba-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a DBA audit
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
