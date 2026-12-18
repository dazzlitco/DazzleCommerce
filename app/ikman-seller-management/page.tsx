import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";

export const metadata: Metadata = {
  title: "ikman Seller Management Agency | Sri Lanka Classifieds That Convert",
  description: "ikman.lk seller management in Sri Lanka: Sinhala, Tamil and English listings, local pricing, condition photography, featured ads, scam prevention and enquiry handling for vehicles, electronics and local shops.",
  alternates: { canonical: "https://dazzlecommerce.com/ikman-seller-management/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ikman-seller-management/",
    siteName: "Dazzle Commerce",
    title: "ikman Seller Management Agency | Sri Lanka Classifieds That Convert",
    description: "ikman.lk seller management in Sri Lanka: Sinhala, Tamil and English listings, local pricing, condition photography, featured ads, scam prevention and enquiry handling for vehicles, electronics and local shops.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ikman Seller Management Agency | Sri Lanka Classifieds That Convert",
    description: "ikman.lk seller management in Sri Lanka: Sinhala, Tamil and English listings, local pricing, condition photography, featured ads, scam prevention and enquiry handling for vehicles, electronics and local shops.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is ikman a marketplace with checkout?",
    "a": "Not in the way a transactional eCommerce store is. ikman.lk is primarily classifieds: in many categories there is no platform checkout, escrow or managed delivery, and buyer and seller arrange inspection, payment and handover themselves. Features vary by category and change over time, so we confirm what applies to yours rather than assuming protection that is not there."
  },
  {
    "q": "What sells well on ikman?",
    "a": "Local, inspectable things: cars, vans, motorbikes and three-wheelers, phones and electronics, property, furniture and appliances, jobs and services. If a buyer wants to see it, test it or collect it nearby, classifieds fit."
  },
  {
    "q": "Which language should listings be in?",
    "a": "The one your buyers search in. ikman serves Sinhala, Tamil and English audiences, and the right mix differs between Colombo, Kandy, Galle and Jaffna. We write titles with model numbers and town names up front and localise condition detail rather than posting one English ad everywhere."
  },
  {
    "q": "What does ikman cost?",
    "a": "Basic posting has generally been free or low-cost within limits, with paid featured placement, bumps and business or shop packages on top, varying by category. There is no single commission tariff to plan around, so we model cost per real enquiry on the packages actually offered to your account."
  },
  {
    "q": "How do we avoid scams?",
    "a": "Meet in a safe, public place, inspect before money moves, be wary of deposits from strangers, fake bank slips and buyers who cannot meet, and verify payment in your own banking app — never from a screenshot. For vehicles, check the registration book, chassis and engine numbers and identity carefully."
  },
  {
    "q": "Can a business sell on ikman, or only individuals?",
    "a": "Both. Vehicle dealers, phone shops, furniture traders, employers and service businesses trade there alongside individuals, with shop-style options in several categories. The discipline is the same: fresh stock, honest ads, sold items closed and fast replies."
  },
  {
    "q": "Who owns the ikman account and listings?",
    "a": "You do, always. The account, listings and enquiry history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run ikman alongside Daraz and our own store?",
    "a": "Yes, and often that is the right answer: ikman for local, used and high-value stock, transactional channels for shipped new goods. See our platforms page for the wider Sri Lanka picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Local",
    "label": "Town-level buying"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "3 languages",
    "label": "Sinhala, Tamil, English"
  },
  {
    "icon": "fa-solid fa-handshake",
    "value": "In person",
    "label": "Inspect, then pay"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "No escrow",
    "label": "In many categories"
  }
];

const heroChecks = [
  "Honest model first: in many ikman categories there is no platform checkout, escrow or delivery — you agree the deal, meet and get paid yourselves, so trust routines matter",
  "Listings written for Sinhala, Tamil and English search as your district actually uses it, with model numbers, town and condition up front",
  "Pricing checked against live rupee listings, with featured-ad spend reserved for stock that already earns enquiries"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-cart-shopping",
    "title": "Treating it like a checkout store",
    "body": "Expecting ikman to take payment, hold escrow and ship orders, when in many categories it simply introduces a local buyer and seller."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Listings in the wrong language",
    "body": "English-only titles copied from a global catalogue, while buyers in Sri Lanka search in Sinhala, Tamil and English and local shorthand."
  },
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Vague location",
    "body": "No clear district or pickup area, so buyers in Colombo, Kandy, Galle and Jaffna cannot judge whether the item is actually reachable."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "One blurry photo",
    "body": "A single dark image for a used item whose condition is the entire buying decision."
  },
  {
    "icon": "fa-solid fa-eye-slash",
    "title": "Condition left unstated",
    "body": "Scratches, battery health, mileage, repairs or missing accessories discovered only at the meeting."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing with no local anchor",
    "body": "A price converted from another market instead of checked against live rupee listings for the same model and condition."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow replies",
    "body": "Classifieds buyers message several sellers at once; the first clear, helpful answer usually wins the visit."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "No scam routine",
    "body": "Deposits sent to strangers, fake payment screenshots accepted, or meetings arranged with no safety plan."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Missing proof",
    "body": "No serial number, ownership papers, warranty card or service history where the category expects them."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Duplicate and stale ads",
    "body": "Sold items still live, the same item posted repeatedly, and an account that looks careless or suspicious."
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Boosting weak listings",
    "body": "Paying for featured placement before the photos, title and price could convert the extra views."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No enquiry tracking",
    "body": "Views counted, but nobody knows which ads produced real calls, meetings and completed sales."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "ikman Seller Account Management",
    "body": "Account setup, category planning, posting rhythm and enquiry handling for sellers and local businesses in Sri Lanka.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Classified Listing Management",
    "body": "Sinhala, Tamil and English titles, complete condition detail, honest photos and location information for every ad."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "ikman Search & Discovery",
    "body": "Keyword research for how buyers in Sri Lanka actually search — model numbers, local terms and place names.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Featured Ads & Paid Visibility",
    "body": "Boosts and featured placements used selectively, only where margin and stock justify the spend.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-shield-halved",
    "title": "Trust & Scam Prevention",
    "body": "Verification, safe-meeting, deposit and payment routines written into the way your team sells."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Condition photography that shows the real item, including its faults, instead of catalogue images.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Enquiry-to-Sale Optimization",
    "body": "Faster replies, clearer pricing and meeting arrangements that turn messages into completed local sales.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Enquiries, meetings and sales by category and city, plus a route to transactional channels when ikman is not enough.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Live ikman listings checked for price, condition and how fast similar items move",
      "Search terms in Sinhala, Tamil and English, including model numbers and local shorthand",
      "Category and subcategory placement mapped before anything is posted"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, model, key specification and location up front",
      "Condition described plainly — faults, repairs, age and what is included",
      "Price in rupee, with negotiability and delivery or pickup terms stated",
      "Contact hours and meeting area made clear, not left to guesswork"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Account Structure",
    "items": [
      "Categories organised the way local buyers browse them",
      "One honest ad per item, sold listings closed promptly",
      "Shop or business profile completed where the account type allows it",
      "Recurring stock separated from one-off used items"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Views, enquiries and meetings tracked per listing",
      "Titles and first photos reworked on ads that get views but no calls",
      "Price steps planned for stock that sits, rather than panic cuts",
      "Stale ads refreshed or retired on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — profile, categories and posting calendar for Sri Lanka",
    "Listing maintenance and sold-item clean-up included",
    "Price monitoring against live local listings in rupee"
  ],
  [
    "Enquiry handling standards, with response times the team can actually keep",
    "Meeting, inspection and handover coordination",
    "Scam checks on deposits, payment proof and unusual requests"
  ],
  [
    "Featured-ad and boost maintenance",
    "Reporting on enquiries, meetings and completed sales",
    "Ongoing optimization queued weekly by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research in Sinhala, Tamil and English, not translated global terms",
    "Brand, model and specification in the title, where search looks first",
    "Correct category and attributes, which feed filters"
  ],
  [
    "Location accuracy, because distance decides most classifieds clicks",
    "First photo treated as the click-through factor it is",
    "Freshness managed honestly, without duplicate ads"
  ],
  [
    "Price position against comparable rupee listings",
    "Seasonal listings refreshed ahead of local demand",
    "Competitor tracking across local classifieds and social selling"
  ]
];

const paidLists: string[][] = [
  [
    "Featured and boosted placement tested by category, not bought by habit",
    "Spend reserved for listings with margin, stock and good photos",
    "City-level targeting where the platform offers it"
  ],
  [
    "Campaign timing built around Sinhala and Tamil New Year, Christmas, back to school, and year-end vehicle and phone upgrades",
    "Creative and copy refreshed before any paid push",
    "High-value items separated from everyday stock"
  ],
  [
    "Cost per real enquiry tracked, not cost per view",
    "Budget split across classifieds, social and transactional channels",
    "Paid visibility stopped quickly when enquiries do not follow"
  ]
];

const healthLists: string[][] = [
  [
    "Account standing, warnings and rejected-listing monitoring",
    "Duplicate, stale and sold listings cleaned up",
    "Response-time and enquiry-handling tracking"
  ],
  [
    "Scam attempts logged, with patterns shared back to the team",
    "Price and stock-age monitoring by category",
    "Photo and condition-detail quality checks"
  ],
  [
    "Category rules and prohibited-item awareness",
    "Local seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-specification.webp",
    "alt": "A smartphone, mouse, stylus and earbuds laid out on a desk",
    "title": "Phones & electronics"
  },
  {
    "img": "/images/aut-catalog.webp",
    "alt": "A silver vintage car parked in a warehouse lined with shelving",
    "title": "Vehicle listings"
  },
  {
    "img": "/images/fur-hero.webp",
    "alt": "A calm living room with a light sofa, shelving and garden windows",
    "title": "Furniture & home goods"
  },
  {
    "img": "/images/ebay-hero.webp",
    "alt": "Rails of assorted clothing in a resale store",
    "title": "Used fashion listings"
  },
  {
    "img": "/images/ind-channel-store.webp",
    "alt": "A seller packing parcels at a desk with a laptop and boxes",
    "title": "Local shop operations"
  },
  {
    "img": "/images/dub-commerce-mobile.webp",
    "alt": "A smartphone and paper shopping bag on a teal background",
    "title": "Mobile-first enquiries"
  },
  {
    "img": "/images/daraz-tile-store.webp",
    "alt": "A seller reviewing headphone product designs on a desktop monitor",
    "title": "Listing preparation"
  },
  {
    "img": "/images/ind-journey-deliver.webp",
    "alt": "A courier handing parcels to a customer at her front door",
    "title": "Local handover clarity"
  }
];

const creativeLists: string[][] = [
  [
    "The actual item photographed, never a manufacturer catalogue shot",
    "Faults and wear shown close up, which builds trust",
    "Serial plates, odometers, screens and labels where relevant",
    "Scale and dimension references for furniture and appliances"
  ],
  [
    "Daylight, plain backgrounds and a consistent first image",
    "Short walk-around clips for vehicles and high-value items",
    "Documents and accessories laid out in one honest frame",
    "No filters that make condition look better than it is"
  ]
];

const journeyLabels = [
  "Local search",
  "Message or call",
  "Inspect in person",
  "Pay and collect"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price checked against live rupee listings for the same condition",
      "Negotiability decided before the ad goes live",
      "Delivery or pickup terms stated, with real costs"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Real photos, faults included",
      "Specification and condition complete enough to pre-qualify buyers",
      "Location precise enough to plan a visit"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Proof of ownership and history where the category expects it",
      "Safe, public meeting arrangements",
      "No pressure for deposits before inspection"
    ]
  },
  {
    "title": "Repeat Business",
    "items": [
      "A recognisable local seller profile",
      "Fresh stock posted on a predictable rhythm",
      "Buyers who had a straight deal coming back first"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Listings ready",
  "Season launch",
  "Peak demand",
  "Clearance",
  "Review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Sri Lanka Demand Calendar",
    "items": [
      "Sinhala and Tamil New Year, Christmas, back to school, and year-end vehicle and phone upgrades planned ahead, not discovered late",
      "Stock and listing effort matched to when local buyers actually spend",
      "City-level demand differences respected rather than averaged away"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Price steps by stock age, not blanket cuts",
      "Bundle offers on accessories and related items",
      "Live competitor listings checked before every change"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Featured placement scaled only in proven categories",
      "Photos and titles refreshed ahead of peak",
      "New stock introduced inside existing demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Enquiries, meetings and completed sales, not just views",
      "Which categories earned their paid spend",
      "Learnings fed into the next local season"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account, categories, listing quality, Sinhala, Tamil and English copy, pricing, photos and enquiry handling. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local keyword and price research on live ikman listings, plus a margin view that includes boosts, delivery and your time."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around demand in Sri Lanka, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix listings, photos, location and reply routines before paying for visibility."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Featured placement and seasonal pushes timed to real local demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Enquiries, meetings, scams and stock age monitored weekly, then scaling into more cities or transactional channels."
  }
];

const fitRows = [
  {
    "goal": "Sell used or local stock faster",
    "fit": "Listing management — real photos, honest condition and local pricing."
  },
  {
    "goal": "Get more real enquiries",
    "fit": "ikman search work in Sinhala, Tamil and English plus correct category and location."
  },
  {
    "goal": "Stop wasting boost spend",
    "fit": "Paid visibility only on listings already converting organically."
  },
  {
    "goal": "Reduce scam exposure",
    "fit": "Deposit, payment-proof and safe-meeting routines for the whole team."
  },
  {
    "goal": "Sell vehicles or high-value items",
    "fit": "Documentation, inspection-ready listings and qualified enquiries."
  },
  {
    "goal": "Run a local shop on classifieds",
    "fit": "Posting rhythm, stock hygiene and enquiry standards."
  },
  {
    "goal": "Clear aged stock",
    "fit": "Price steps, re-photography and bundle offers."
  },
  {
    "goal": "Add a real checkout channel",
    "fit": "Multi-channel strategy when classifieds reach their limit."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Local, Not Global",
    "body": "ikman buyers think in districts and travel time; we build listings for Colombo, Kandy, Galle and Jaffna, not for an abstract national market."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Model",
    "body": "In many categories there is no checkout, escrow or platform delivery. We say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Language That Gets Found",
    "body": "Titles and descriptions written for Sinhala, Tamil and English search behaviour, including the shorthand buyers really type."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Scam Prevention Built In",
    "body": "Verification and meeting routines treated as core operations, not a footnote."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Condition Photography",
    "body": "The real item, faults included — the fastest way to qualified enquiries."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Enquiries, Not Vanity Views",
    "body": "Calls, meetings and completed sales drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Boost spend measured against completed local sales."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Classifieds alongside transactional marketplaces and your own store, each doing the job it is good at."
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
    "name": "Colombo Auto Exchange",
    "sub": "ikman — used vehicles",
    "img": "/images/aut-hero.webp",
    "alt": "A mechanic inspecting a car engine with the bonnet open in a workshop",
    "gallery": "Colombo Auto Exchange listings",
    "challenge": "Good stock, thin ads: no service history, vague location and catalogue-style photos buyers did not trust.",
    "services": "Listing rebuild, documentation and enquiry standards.",
    "strategy": "Real walk-around photos, book and history stated, town and viewing hours clear, replies answered the same hour.",
    "result": "More qualified viewings and fewer wasted trips on the same stock.",
    "metrics": [
      {
        "value": "More",
        "label": "Qualified viewings"
      },
      {
        "value": "Fewer",
        "label": "Wasted trips"
      },
      {
        "value": "Faster",
        "label": "Stock turn"
      }
    ]
  },
  {
    "name": "Kandy Mobile House",
    "sub": "ikman — phones & electronics",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones, a smartphone and a smartwatch beside a closed laptop",
    "gallery": "Kandy Mobile House listings",
    "challenge": "Every ad promoted, battery health and repair history unstated, and buyers haggling because nothing was proven.",
    "services": "Condition content, pricing and paid-visibility discipline.",
    "strategy": "Battery, repairs and included accessories in every ad, rupee pricing checked live, promotion only on proven models.",
    "result": "Enquiries up on lower paid spend, with less haggling at the meeting.",
    "metrics": [
      {
        "value": "More",
        "label": "Real enquiries"
      },
      {
        "value": "Lower",
        "label": "Ad spend"
      },
      {
        "value": "Less",
        "label": "Haggling"
      }
    ]
  },
  {
    "name": "Galle Home Traders",
    "sub": "ikman — furniture",
    "img": "/images/fur-acquisition.webp",
    "alt": "A styled living room with a beige sofa, armchairs and framed artwork",
    "gallery": "Galle furniture listings",
    "challenge": "Furniture photographed in the dark with no dimensions, so buyers asked the same questions and rarely visited.",
    "services": "Photography, dimensions and local delivery terms.",
    "strategy": "Daylight photos, measurements, fault close-ups and clear pickup or delivery costs by area.",
    "result": "Steadier sales and far fewer repeat questions per listing.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Local sales"
      },
      {
        "value": "Fewer",
        "label": "Repeat questions"
      },
      {
        "value": "Faster",
        "label": "Meetings booked"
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
    <div className="ikm-card-head">
      <span className="ikm-tile ikm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ikm-list-card">
      <div className="ikm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function IkmanSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ikm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-location-dot">ikman Seller Management</Pill>
              <h1>ikman Seller Management for Local Sellers in Sri Lanka</h1>
              <p className="lead">ikman.lk is Sri Lanka's best-known classifieds platform, where people buy and sell vehicles, phones, property, furniture, jobs and services close to home, in Sinhala, Tamil and English. It is not a checkout store in many categories: the platform introduces buyer and seller, and inspection, payment and handover usually happen between you. We run it on those terms — listings in the language your buyers use, honest condition, town-level location and replies fast enough to win the visit.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ikm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an ikman audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ikm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/daraz-hero.webp"
                  alt="Shoppers browsing colourful stalls in a busy South Asian market lane"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ikm-hero-stats">
                {heroStats.map((s) => (
                  <div className="ikm-hero-stat" key={s.label}>
                    <span className="ikm-hero-stat-icon">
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
      <section className="section ikm-page">
        <div className="container">
          <div className="ikm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>ikman seller challenges we solve</h2>
            <p className="lead">ikman rewards sellers who are local, specific and quick to reply. Most stalled accounts have a trust, language or listing problem long before demand is the issue.</p>
          </div>
          <div className="ikm-prob-grid">
            {problems.map((pr) => (
              <article className="ikm-prob-card" key={pr.title}>
                <span className="ikm-tile ikm-tile-orange ikm-tile-lg">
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
      <section className="section section-soft ikm-page">
        <div className="container">
          <div className="ikm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our ikman services</h2>
            <p className="lead">Eight services covering the whole classifieds operation in Sri Lanka. Listing quality, local language and enquiry handling gate everything else, so that is where the work starts.</p>
          </div>
          <div className="ikm-services-grid">
            {services.map((sv) => (
              <article className="ikm-service-card" key={sv.num}>
                <p className="ikm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ikm-closing">Selling on transactional marketplaces too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ikm-page">
        <div className="container">
          <div className="ikm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Classifieds account &amp; listing management</h2>
            <p className="lead">The daily operational work. Fresh, honest listings and fast replies are the two things that most often decide whether a local seller wins the enquiry.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ikm-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to classifieds in Sri Lanka.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ikm-page">
        <div className="container">
          <div className="ikm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listing content &amp; category optimization</h2>
            <p className="lead">A classified ad has to do the work a checkout page would normally do: prove the item is real, describe its condition and make the meeting easy to arrange.</p>
          </div>
          <div className="ikm-ops-grid">
            {catalogCards.map((c) => (
              <article className="ikm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ikm-closing">On the last few local sellers we took on, most ads never stated the exact area or what was included in the price. Fixing that is usually free enquiries and fewer wasted calls.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ikm-page">
        <div className="container">
          <div className="ikm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>ikman search &amp; organic visibility</h2>
            <p className="lead">Discovery here mixes Sinhala, Tamil and English search, category browsing, location filters and freshness. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ikm-closing">Classifieds search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ikm-page">
        <div className="container">
          <div className="ikm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>ikman featured ads &amp; paid visibility</h2>
            <p className="lead">Paid levers are mainly featured placement and boosts. They amplify a good listing; they cannot rescue a vague one with one dark photo.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ikm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ikm-page">
        <div className="container">
          <div className="ikm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Condition photography &amp; listing creative</h2>
            <p className="lead">In classifieds the photos are the inspection before the inspection. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="ikm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ikm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ikm-bullets-card">
            <div className="ikm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ikm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ikm-page ikm-navy">
        <div className="container">
          <div className="ikm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Enquiry &amp; local sale optimization</h2>
            <p className="lead">There is often no platform checkout to optimize, so the work is everything around it — price, proof, replies and a meeting the buyer feels safe attending.</p>
          </div>
          <div className="ikm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ikm-journey-item">
                <h4 className="ikm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ikm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ikm-conv-grid">
            {conversionCards.map((c) => (
              <article className="ikm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ikm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ikm-closing ikm-closing-navy">A seller who only cuts price quietly trains buyers to haggle harder. Better proof and faster replies are often worth more than a discount.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ikm-page">
        <div className="container">
          <div className="ikm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Classifieds operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Account standing, stale listings and scam attempts affect buyer trust directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ikm-page">
        <div className="container">
          <div className="ikm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, seasons &amp; local peaks</h2>
            <p className="lead">Demand in Sri Lanka concentrates around Sinhala and Tamil New Year, Christmas, back to school, and year-end vehicle and phone upgrades. Planning stock, listings and reply capacity around those moments decides a large share of the year.</p>
          </div>
          <div className="ikm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ikm-timeline-item">
                <h4 className="ikm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ikm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ikm-ops-grid">
            {campaignCards.map((c) => (
              <article className="ikm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ikm-closing">Peak moments are won on listing and stock preparation, not last-minute boosts. Treating a local festival season as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ikm-page">
        <div className="container">
          <div className="ikm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our ikman growth process</h2>
            <p className="lead">Six steps. Listing quality, local language and trust routines sit at the front, because paid visibility only works once buyers believe the ad.</p>
          </div>
          <div className="ikm-steps-grid">
            {steps.map((st) => (
              <article className="ikm-step-card" key={st.num}>
                <p className="ikm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ikm-closing">Boosting a thin listing harder is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ikm-page">
        <div className="container">
          <div className="ikm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>ikman services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="ikm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ikm-compare-row${i % 2 === 1 ? " ikm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ikm-page">
        <div className="container">
          <div className="ikm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for ikman</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="ikm-why-grid">
            {whyUs.map((w) => (
              <article className="ikm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ikm-page">
        <div className="container">
          <div className="ikm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>ikman results &amp; case studies</h2>
            <p className="lead">Three local sellers in Sri Lanka with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="ikm-case-grid">
            {cases.map((c) => (
              <article className="ikm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ikm-case-sub">{c.sub}</p>
                <Image className="ikm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ikm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ikm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ikm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ikm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ikm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ikm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ikm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ikm-case-btns">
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
      <section className="section ikm-page">
        <div className="container">
          <div className="ikm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>ikman FAQs</h2>
            <p className="lead">Eight questions that come up in most ikman conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ikm-page final-cta-blue ikm-cta">
        <div className="container">
          <h2>Find out what your stock could do on ikman</h2>
          <p className="lead">Book an ikman audit. We will review account standing, categories, listing quality, Sinhala, Tamil and English copy, pricing, photos and enquiry handling, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ikm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an ikman audit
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
