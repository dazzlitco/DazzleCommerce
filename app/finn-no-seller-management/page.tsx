import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "FINN.no Seller Management | Norwegian Classifieds Agency",
  description: "FINN.no seller management for Norway: Torget classifieds, cars and used goods, Norwegian copy, business eligibility, NOK pricing, customs and VAT outside the EU, safe payment and logistics.",
  alternates: { canonical: "https://dazzlecommerce.com/finn-no-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/finn-no-seller-management/",
    siteName: "Dazzle Commerce",
    title: "FINN.no Seller Management | Norwegian Classifieds Agency",
    description: "FINN.no seller management for Norway: Torget classifieds, cars and used goods, Norwegian copy, business eligibility, NOK pricing, customs and VAT outside the EU, safe payment and logistics.",
  },
  twitter: {
    card: "summary_large_image",
    title: "FINN.no Seller Management | Norwegian Classifieds Agency",
    description: "FINN.no seller management for Norway: Torget classifieds, cars and used goods, Norwegian copy, business eligibility, NOK pricing, customs and VAT outside the EU, safe payment and logistics.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign business sell on FINN.no?",
    "a": "Verify it first. Business advertiser, identity, organisation, payout and category requirements may assume a Norwegian presence, and importing stock brings customs and VAT duties. We check eligibility before building ads."
  },
  {
    "q": "Is Norway covered by EU VAT and DAC7?",
    "a": "Norway is not in the EU. Expect Norwegian VAT, customs and possibly VOEC or importer arrangements, and Norwegian tax reporting rather than a simple copy of EU DAC7 and OSS assumptions. Take local advice."
  },
  {
    "q": "Is there guaranteed checkout or escrow?",
    "a": "Not across every category. FINN is classifieds at heart; use platform payment and shipping options where offered, verify bank payment yourself and never follow links sent in messages."
  },
  {
    "q": "How do fees generally work?",
    "a": "Ad, package and visibility fees vary by category — motors and property differ from Torget — plus optional boosts. Check current terms and measure cost per sold item."
  },
  {
    "q": "Do we need Norwegian copy?",
    "a": "Yes. Buyers search and negotiate in Norwegian, and detailed, straight ads in Norwegian earn the trust classifieds run on."
  },
  {
    "q": "What sells well?",
    "a": "Local and considered goods: furniture, cars, boats, electronics, outdoor and sports equipment and quality used items. Low-value new imports rarely survive customs and postage."
  },
  {
    "q": "How do we prevent scams?",
    "a": "Ignore fake courier and payment links, beware overpayment, keep communication documented, meet safely and confirm cleared funds before handover."
  },
  {
    "q": "What about returns?",
    "a": "Agree terms before sale, respect Norwegian consumer law for traders, and plan customs paperwork and cost if goods cross the border back."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Torget & motors",
    "label": "Norway's noticeboard"
  },
  {
    "icon": "fa-solid fa-passport",
    "value": "Outside the EU",
    "label": "Customs planned first"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Norwegian",
    "label": "Detail builds trust"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Safe sale",
    "label": "Verified payment"
  }
];

const heroChecks = [
  "Norway is not the EU: customs, Norwegian VAT, importer or VOEC arrangements and cross-border returns must be solved before stock is advertised from abroad",
  "Classifieds reality — many sales close by message, collection or arranged shipping, without a guaranteed escrow in every category",
  "Norwegian ads with exact location, condition, defects and delivery terms, priced in NOK for buyers from Oslo to Tromsø"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "EU assumptions at the Norwegian border",
    "body": "VAT, customs and returns discovered after the first buyer asks."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Checkout expected, classifieds delivered",
    "body": "No routine for messages, viewings, shipping or payment verification."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Foreign seller, unverified account",
    "body": "Identity, organisation and business-ad rules checked too late."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Prices in the wrong currency logic",
    "body": "Euro prices converted without Norwegian market or import costs."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Oslo copy for a long country",
    "body": "Delivery promised as if Tromsø were a suburb."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Condition in vague English",
    "body": "Norwegian buyers skip ads they cannot interrogate."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Cars and boats on adjectives",
    "body": "Service history, faults, fees and paperwork missing."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Cabin and outdoor kit mistimed",
    "body": "Skis in May, boat gear after the season has launched."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Fake courier and payment links",
    "body": "The classic classifieds scam, aimed at new sellers."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Bulky goods, no freight plan",
    "body": "A sofa sold before anyone priced the journey."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Prohibited and restricted lines",
    "body": "Rules for animals, weapons, medicines and more ignored."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Returns across a customs border",
    "body": "No agreed route, cost or paperwork when a sale unwinds."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "FINN.no Account & Eligibility Management",
    "body": "Private-versus-business status, identity, category rules and the daily rhythm once eligibility in Norway is confirmed.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Ad Management",
    "body": "Norwegian titles, condition, dimensions, defects, location and terms for used furniture and home goods on Torget, cars and boats, electronics, outdoor and sports equipment, tools and fashion."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "FINN Search & Discovery",
    "body": "Research built on Norwegian search words, place names, brands, materials and the filters buyers actually use.",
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
    "body": "Stock timed to spring boats and bikes, summer cabins, student moves, autumn hunting and outdoor kit, and winter ski equipment, not to a warehouse clear-out alone."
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
      "Norwegian keyword and category research by brand, material, era, size and place",
      "Local price comparison across Oslo, Bergen, Trondheim, Stavanger and a long, thin country beyond them",
      "Rules mapping: eligibility, prohibited goods, consumer rights, tax and category fees"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Ad Content",
    "items": [
      "Titles in Norwegian with item, brand or maker, size and place up front",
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
    "Account management — eligibility file and category rules in Norway",
    "Ad creation, refresh, relist and sold-item hygiene",
    "Pricing in Norwegian kroner (NOK) against local comparables"
  ],
  [
    "Norwegian message handling with fast, plain replies",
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
    "Norwegian search terms, synonyms and place names buyers use",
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
    "Campaigns around spring boats and bikes, summer cabins, student moves, autumn hunting and outdoor kit, and winter ski equipment",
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
    "Compliance: Norwegian VAT, customs and VOEC or importer arrangements where relevant — Norway is not in the EU, so EU VAT and DAC7 assumptions do not simply carry over",
    "Consumer rights for traders kept current",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-acquisition.webp",
    "alt": "A beige sofa and brown chairs in a dark living room with framed art",
    "title": "Furniture & home"
  },
  {
    "img": "/images/uk-ind-auto.webp",
    "alt": "A mechanic in a cap inspecting a car engine",
    "title": "Cars & parts"
  },
  {
    "img": "/images/sft-hero.webp",
    "alt": "People exercising with green resistance bands in a dark gym",
    "title": "Sports equipment"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A phone, mouse, stylus and keyboard on a desk",
    "title": "Electronics"
  },
  {
    "img": "/images/fsh-hero.webp",
    "alt": "Colourful clothing rails beneath a mezzanine staircase",
    "title": "Fashion"
  },
  {
    "img": "/images/can-journey-delivery.webp",
    "alt": "A courier holding two parcels beside a delivery van",
    "title": "Shipping & handover"
  },
  {
    "img": "/images/uk-ind-sports.webp",
    "alt": "A fitness class raising resistance bands overhead",
    "title": "Outdoor & training kit"
  },
  {
    "img": "/images/fur-insight-conversion.webp",
    "alt": "Diagonally arranged fabric swatches in bright colours",
    "title": "Materials & condition"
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
      "Price in Norwegian kroner (NOK) against the local feed, fees included",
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
      "Fast replies in Norwegian",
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
    "title": "Norway Calendar",
    "items": [
      "Spring boats and bikes, summer cabins, student moves, autumn hunting and outdoor kit, and winter ski equipment",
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
      "Visibility by town across Oslo, Bergen, Trondheim, Stavanger and a long, thin country beyond them",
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
    "body": "Eligibility, stock fit, local demand, fees, tax and logistics in Norway. You keep the document either way."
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
    "body": "Norwegian ads, actual-item photography and safe-sale routines fixed before any boost is bought."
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
    "fit": "Eligibility review first: business advertiser eligibility, Norwegian identity, organisation and payout requirements, and category rules must be verified before a foreign seller plans volume."
  },
  {
    "goal": "Clear bulky or used stock",
    "fit": "Local pricing, collection routines and ads that answer the doorway question."
  },
  {
    "goal": "Stop time-wasting messages",
    "fit": "Dimensions, defects, place and terms in the ad, in Norwegian."
  },
  {
    "goal": "Price like the local feed",
    "fit": "Evidence from Oslo, Bergen, Trondheim, Stavanger and a long, thin country beyond them, in Norwegian kroner (NOK)."
  },
  {
    "goal": "Win a season",
    "fit": "Stock ready for spring boats and bikes, summer cabins, student moves, autumn hunting and outdoor kit, and winter ski equipment."
  },
  {
    "goal": "Sell safely",
    "fit": "Payment verification, scam screening and handover rules on every sale."
  },
  {
    "goal": "Stay lawful as a trader",
    "fit": "Norwegian VAT, customs and VOEC or importer arrangements where relevant — Norway is not in the EU, so EU VAT and DAC7 assumptions do not simply carry over, consumer rights and prohibited-goods checks."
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
    "body": "We run FINN.no as a national classified-ads marketplace, not as a pretend web shop."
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
    "name": "Used electronics seller",
    "sub": "FINN.no — electronics",
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper in a blue jacket at a glass camera counter in an electronics store",
    "gallery": "Tested, graded, Norwegian",
    "challenge": "Devices listed by model alone, with battery and fault questions unanswered.",
    "services": "Grading, Norwegian ads and safe-shipping routine.",
    "strategy": "Serial-safe detail, battery health, accessories and defects stated; payment verified before dispatch.",
    "result": "Fewer disputes and buyers who arrive decided.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Clearer",
        "label": "Grading"
      },
      {
        "value": "Safer",
        "label": "Dispatch"
      }
    ]
  },
  {
    "name": "Fashion resale trader",
    "sub": "FINN.no — Torget fashion",
    "img": "/images/fsh-conversion.webp",
    "alt": "Two women looking at a phone and bank card at a cafe table",
    "gallery": "Size, season, place",
    "challenge": "Good clothes lost among vague ads and unrealistic postage.",
    "services": "Eligibility check, bundling and seasonal timing.",
    "strategy": "Measurements, fabric, flaws and collection or tracked shipping priced in NOK.",
    "result": "Better sell-through without pretending classifieds are a boutique.",
    "metrics": [
      {
        "value": "Better",
        "label": "Sell-through"
      },
      {
        "value": "Fewer",
        "label": "Questions"
      },
      {
        "value": "Fairer",
        "label": "Pricing"
      }
    ]
  },
  {
    "name": "Home and audio clearance",
    "sub": "FINN.no — home goods",
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers on wooden shelving beside a table",
    "gallery": "Local first, freight second",
    "challenge": "Bulky stock advertised nationally with no journey priced.",
    "services": "Regional pricing and collection scheduling.",
    "strategy": "Oslo-area collection first, freight quoted before agreement, ads closed when sold.",
    "result": "Space cleared and no surprise carrier bills.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Freight surprises"
      },
      {
        "value": "Faster",
        "label": "Collection"
      },
      {
        "value": "Cleaner",
        "label": "Ads"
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
    <div className="fin-card-head">
      <span className="fin-tile fin-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="fin-list-card">
      <div className="fin-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function FinnNoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero fin-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">FINN.no Seller Management</Pill>
              <h1>FINN.no Seller Management for Norwegian Classifieds</h1>
              <p className="lead">FINN.no is where Norway buys and sells the country itself: homes and cars, boats and cabins' contents, and on Torget the sofas, skis, tools, prams and electronics of everyday life. For a seller it is a classifieds habit, not a checkout: place, price in kroner, honest Norwegian detail and a safe handover decide the sale. And Norway sits outside the EU, so customs, VAT and returns need their own plan. We manage FINN with those borders drawn in.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row fin-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a FINN audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="fin-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/uk-ind-home.webp"
                  alt="A grey sofa and dark shelving beside windows overlooking a garden"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="fin-hero-stats">
                {heroStats.map((s) => (
                  <div className="fin-hero-stat" key={s.label}>
                    <span className="fin-hero-stat-icon">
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
      <section className="section fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>FINN.no seller challenges we solve</h2>
            <p className="lead">Most stalled sellers here have a trust or logistics problem dressed up as a marketing one. Norwegian buyers who search by place, trust detailed ads and expect a straight answer in Norwegian will forgive a plain ad; they will not forgive a hidden defect.</p>
          </div>
          <div className="fin-prob-grid">
            {problems.map((pr) => (
              <article className="fin-prob-card" key={pr.title}>
                <span className="fin-tile fin-tile-orange fin-tile-lg">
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
      <section className="section section-soft fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our FINN.no services</h2>
            <p className="lead">Eight services in the order this channel judges you: eligibility and rules, honest Norwegian ads, then discovery, selective boosts and safe sales.</p>
          </div>
          <div className="fin-services-grid">
            {services.map((sv) => (
              <article className="fin-service-card" key={sv.num}>
                <p className="fin-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="fin-closing">Selling through checkout marketplaces and your own store too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Norway classifieds account management</h2>
            <p className="lead">Daily operations for a national classified-ads marketplace — fast Norwegian replies, appointments, payment verification and no improvising when a stranger sends a link.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="fin-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a classifieds safety gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listings, ads &amp; condition optimization</h2>
            <p className="lead">Condition, dimensions, defects, location and terms are the listing. In used and local trade, missing detail is not a conversion leak; it is the dispute, scheduled.</p>
          </div>
          <div className="fin-ops-grid">
            {catalogCards.map((c) => (
              <article className="fin-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fin-closing">On many ads we review, the defects and dimensions live only in the seller's head. Putting them in the Norwegian ad is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>FINN search &amp; local visibility</h2>
            <p className="lead">Discovery is Norwegian search, categories, filters and place. Words must match how buyers in Norway actually look, not how a catalogue names things.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="fin-closing">Local classifieds search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>FINN boosts &amp; paid visibility</h2>
            <p className="lead">Paid visibility here means boosts and renewals, not a media plan. Timing, price and the first photograph usually beat spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="fin-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, restraint is the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Actual-item photography &amp; creative</h2>
            <p className="lead">Photographs must show the actual item, flaws included. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="fin-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="fin-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="fin-bullets-card">
            <div className="fin-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="fin-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section fin-page fin-navy">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from view to safe sale</h2>
            <p className="lead">You do not control a universal checkout, so conversion is upstream: the right town, an honest price, complete detail and a reply while the buyer still cares.</p>
          </div>
          <div className="fin-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="fin-journey-item">
                <h4 className="fin-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right fin-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fin-conv-grid">
            {conversionCards.map((c) => (
              <article className="fin-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list fin-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fin-closing fin-closing-navy">A fairly priced item collected tomorrow is worth more than a proud price and forty messages. Honest detail and fast replies quietly out-earn boosts.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  fin-page">
        <div className="container">
          <div className="fin-head">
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
      <section className="section fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Seasons, towns &amp; local peaks</h2>
            <p className="lead">The calendar runs on spring boats and bikes, summer cabins, student moves, autumn hunting and outdoor kit, and winter ski equipment — planned with stock photographed and collection capacity ready.</p>
          </div>
          <div className="fin-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="fin-timeline-item">
                <h4 className="fin-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right fin-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fin-ops-grid">
            {campaignCards.map((c) => (
              <article className="fin-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fin-closing">Local peaks are won on stock photographed and priced weeks earlier, not on ads written during the rush in Norway.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our FINN growth process</h2>
            <p className="lead">Six steps, with eligibility and channel fit deliberately first. Photographing stock you may not lawfully sell is money spent in the wrong order.</p>
          </div>
          <div className="fin-steps-grid">
            {steps.map((st) => (
              <article className="fin-step-card" key={st.num}>
                <p className="fin-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="fin-closing">Boosting a vague or unlawful ad only gets it flagged faster. Eligibility and evidence come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>FINN.no services by business goal</h2>
            <p className="lead">Start from the outcome: a lawful launch, cleared bulky stock, or fewer messages that go nowhere.</p>
          </div>
          <div className="fin-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`fin-compare-row${i % 2 === 1 ? " fin-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for FINN.no</h2>
            <p className="lead">Eight reasons you can check. Ask us what we would refuse to list here, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="fin-why-grid">
            {whyUs.map((w) => (
              <article className="fin-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>FINN.no results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for used furniture and home goods on Torget, cars and boats, electronics, outdoor and sports equipment, tools and fashion in Norway — directional outcomes only, never guaranteed sales, prices or acceptance. Full write-ups on the case studies page.</p>
          </div>
          <div className="fin-case-grid">
            {cases.map((c) => (
              <article className="fin-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="fin-case-sub">{c.sub}</p>
                <Image className="fin-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="fin-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="fin-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="fin-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="fin-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="fin-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="fin-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="fin-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row fin-case-btns">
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
      <section className="section fin-page">
        <div className="container">
          <div className="fin-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>FINN.no FAQs</h2>
            <p className="lead">Eight questions that come up in most FINN.no conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section fin-page final-cta-blue fin-cta">
        <div className="container">
          <h2>Enter Norway with the border planned, not discovered</h2>
          <p className="lead">Book a FINN audit. We will review eligibility, stock fit, Norwegian ads, local pricing, fees, tax, shipping and scam exposure, and tell you which lines belong here, which belong on a checkout marketplace and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row fin-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a FINN audit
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
