import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Kleinanzeigen Seller Management Agency | German Classifieds Growth",
  description: "Kleinanzeigen seller management in Germany: German-language classified ads, business seller setup, local search visibility, safe payment, messaging and pickup or shipping operations.",
  alternates: { canonical: "https://dazzlecommerce.com/kleinanzeigen-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/kleinanzeigen-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Kleinanzeigen Seller Management Agency | German Classifieds Growth",
    description: "Kleinanzeigen seller management in Germany: German-language classified ads, business seller setup, local search visibility, safe payment, messaging and pickup or shipping operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kleinanzeigen Seller Management Agency | German Classifieds Growth",
    description: "Kleinanzeigen seller management in Germany: German-language classified ads, business seller setup, local search visibility, safe payment, messaging and pickup or shipping operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Kleinanzeigen a marketplace with a normal checkout?",
    "a": "Not mainly. Kleinanzeigen, formerly eBay Kleinanzeigen, is Germany's big classifieds platform. Buyers usually message the seller, agree a price and either collect locally or arrange shipping. Secure payment and direct-purchase options exist for eligible ads, but the enquiry-and-negotiation model still drives most categories, so we build for messages, not just clicks."
  },
  {
    "q": "Do our ads really need to be in German?",
    "a": "Yes. Search, category names and buyer messages are German, and machine-translated ads read as untrustworthy in a market where trust decides whether someone drives across town. We write titles and descriptions in natural German, including the compound words and abbreviations buyers actually type."
  },
  {
    "q": "Can a business sell on Kleinanzeigen?",
    "a": "Yes, but as a commercial seller, not disguised as a private one. Businesses need a commercial account, an Impressum, clear consumer information including withdrawal rights where they apply, and ads that respect category rules. Selling commercially through a private account risks removal and legal warnings from competitors."
  },
  {
    "q": "What does selling on Kleinanzeigen cost?",
    "a": "Many private ads are free within limits, while commercial sellers, certain categories and visibility options such as pushing an ad up or featuring it generally carry fees, and secure-payment transactions can add charges. Tariffs change and vary by category, so we model your actual category and account type rather than quoting a generic number."
  },
  {
    "q": "How do we avoid scams and time-wasters?",
    "a": "Keep communication and payment inside the platform's own systems where possible, never follow payment links sent by chat or email, verify buyers before shipping anything valuable, and use tracked shipping or in-person handover for high-value items. We set those rules up as a written playbook your team follows every time."
  },
  {
    "q": "Is local pickup really that important?",
    "a": "For furniture, bikes, appliances, cars and bulky goods, yes — distance is a ranking and conversion factor because buyers filter by postcode and radius. A seller in one city cannot serve all of Germany equally. We plan locations, delivery radii and shipping offers around where your stock physically sits."
  },
  {
    "q": "Who owns the Kleinanzeigen account and ads?",
    "a": "You do, always. The account, ratings, followers and ad history sit with your business. We operate with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Kleinanzeigen alongside eBay.de, Kaufland and OTTO?",
    "a": "Yes, and usually should. Kleinanzeigen is strongest for local, used, bulky and long-tail stock, while checkout marketplaces suit standardised new goods. One stock pool, with channel roles kept clear, beats forcing everything through classifieds. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Local first",
    "label": "Town-by-town demand"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "German",
    "label": "Ads written natively"
  },
  {
    "icon": "fa-solid fa-handshake",
    "value": "Classifieds",
    "label": "Enquiry-led selling"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Safety-led",
    "label": "Verified, careful trading"
  }
];

const heroChecks = [
  "Honest model first: Kleinanzeigen is a classifieds platform, not a checkout marketplace — most sales start with a message, a negotiation and often a local pickup",
  "German ads written the way buyers in Munich, Hamburg or Cologne actually search, with condition, dimensions and pickup terms unmistakably clear",
  "Business-seller duties handled properly: commercial account, Impressum, consumer rights and pricing that survives fees, shipping and returns"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Treating it like Amazon",
    "body": "Expecting checkout orders from a classifieds audience that messages, negotiates and collects."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Private account, commercial selling",
    "body": "Trading as a business without a commercial account, Impressum or consumer information."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "English or translated ads",
    "body": "Titles no German buyer searches for, and copy that quietly signals an untrustworthy seller."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "One blurry photo",
    "body": "A single dark phone picture for an item someone must drive across town to collect."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "No condition honesty",
    "body": "Scratches, defects and missing parts discovered at handover, killing the sale and the rating."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Visibility money wasted",
    "body": "Paying to push ads that were never going to convert because price or photos were wrong."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Wrong location strategy",
    "body": "Stock listed from one postcode while buyers filter by radius around their own town."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Negotiation chaos",
    "body": "No floor prices or reply templates, so every message thread becomes a fresh argument."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow message replies",
    "body": "Enquiries answered the next day, by which time the buyer has collected from someone else."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Duplicate and stale ads",
    "body": "Sold items still live, the same product listed five ways, and account quality suffering."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Scam exposure",
    "body": "Fake payment links, overpayment tricks and shipping requests your team was never trained to spot."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "No sell-through view",
    "body": "No idea which categories, towns or price bands actually turn ads into completed sales."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Kleinanzeigen Account Management",
    "body": "Commercial account setup, ad rhythm, messaging standards and the weekly trading routine.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Ad & Catalogue Management",
    "body": "German titles, attributes, condition detail and category placement completed properly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Kleinanzeigen SEO & Local Discovery",
    "body": "Keyword and postcode research for how German buyers search within a radius.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Visibility Options & Promotion",
    "body": "Push, feature and gallery options used only where the maths of the item supports them.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Local Campaigns",
    "body": "Moving season, garden, bikes, back to school and Christmas planned around local demand."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Honest, bright item photography that shows condition instead of hiding it.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Enquiry & Conversion Optimization",
    "body": "Reply speed, negotiation playbooks and pickup or shipping clarity that close sales.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Enquiries, completed sales and margin by category and town, plus the next German channel.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "German keyword research, including compound words and abbreviations",
      "Comparable ads and realistic local price analysis",
      "Category, attribute and commercial-seller requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Ad Content",
    "items": [
      "Searchable German titles with brand, model, size and condition clear",
      "Defects, dimensions, age and included accessories stated honestly",
      "Pickup location, delivery radius and shipping terms up front",
      "Copy that answers the questions buyers would otherwise message about"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Account Structure",
    "items": [
      "Commercial account with Impressum and consumer information in place",
      "Categories matched to how buyers browse and filter",
      "One clear ad per item, no duplicates or keyword stuffing",
      "Locations and stock points planned around real buyer radius"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Views, saves, enquiries and completed sales tracked per ad",
      "Price adjustments based on enquiry quality, not panic",
      "Stale and sold ads retired on a documented cycle",
      "Relisting rhythm matched to category turnover"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — commercial status, profile and ratings",
    "Ad creation, refresh and retirement included",
    "Pricing checked against comparable local ads"
  ],
  [
    "Message handling to agreed response-time standards",
    "Negotiation within floor prices you set in advance",
    "Pickup appointments and shipping coordination"
  ],
  [
    "Visibility-option maintenance and budget control",
    "Reporting on enquiries, completed sales and net margin",
    "Ongoing optimization queued weekly by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "German keyword research from real buyer search behaviour",
    "Titles with brand, model and size terms up front",
    "Attributes completed so filters actually find the ad"
  ],
  [
    "Correct category and postcode placement",
    "First photo quality as the click-through factor in lists",
    "Ratings, response time and seller history as trust inputs"
  ],
  [
    "Price position against comparable ads in the same radius",
    "Seasonal refreshes ahead of local demand peaks",
    "Competitor tracking across German classifieds and marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Push and feature options tested item by item",
    "Gallery and highlight spend reserved for margin that supports it",
    "Budget split by category, town and stock age"
  ],
  [
    "Timing built around weekends, paydays and seasonal peaks",
    "Creative refreshed before any paid visibility runs",
    "New-stock support separated from clearance activity"
  ],
  [
    "Fee and shipping costs modelled before promotion",
    "Channel budget split across Kleinanzeigen and checkout marketplaces",
    "Promotion measured on completed sales, not ad views"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, followers and message response monitoring",
    "Ad status — removed, flagged or rule-breaking listings",
    "Commercial-seller and consumer-information compliance"
  ],
  [
    "Scam-pattern and suspicious-enquiry tracking",
    "Stock accuracy so sold items never stay live",
    "Price monitoring against local comparable ads"
  ],
  [
    "Category rule and fee-change awareness",
    "Seasonal and local calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-hero.webp",
    "alt": "A calm living room with a light grey sofa, shelving and garden windows",
    "title": "Furniture & home ads"
  },
  {
    "img": "/images/aut-catalog.webp",
    "alt": "A silver vintage car parked in a warehouse lined with boxed shelving",
    "title": "Cars & vehicles"
  },
  {
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Black headphones, a smartphone and a smartwatch beside a closed laptop",
    "title": "Electronics condition shots"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded neutral clothing packed neatly into an open cardboard box",
    "title": "Clothing bundles"
  },
  {
    "img": "/images/uk-ind-sports.webp",
    "alt": "People training with resistance bands under coloured gym lighting",
    "title": "Sport & fitness gear"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "Sculptural white sofas and armchairs in a bright minimal room",
    "title": "Designer furniture"
  },
  {
    "img": "/images/ind-channel-store.webp",
    "alt": "A seller packing parcels at a desk with a laptop and stacked boxes",
    "title": "Shipping readiness"
  },
  {
    "img": "/images/aut-hero.webp",
    "alt": "A mechanic working on an open car engine in a workshop",
    "title": "Parts & workshop items"
  }
];

const creativeLists: string[][] = [
  [
    "Bright first photo that shows the whole item",
    "Condition close-ups of wear, scratches and defects",
    "Dimension and scale photos that prevent wasted trips",
    "Serial plates, labels and receipts where they build trust"
  ],
  [
    "Every included accessory photographed together",
    "Seasonal creative for garden, bikes and Christmas",
    "Consistent backgrounds across a commercial account",
    "Short working-order clips for electronics and machines"
  ]
];

const journeyLabels = [
  "Local search",
  "Message",
  "Negotiation",
  "Pickup or shipping"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ads in the same radius",
      "Negotiation room planned, with a floor price set",
      "Local stock where the buyers actually are"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Photos that prove condition instead of flattering it",
      "Dimensions, age and defects stated plainly",
      "Availability kept honest, sold ads removed fast"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Commercial identity, ratings and fast replies",
      "Payment kept inside safe platform routes",
      "Pickup and shipping terms clear before the first message"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Followers who see new stock first",
      "Repeat local buyers for trade and hobby categories",
      "A reputation in one town that compounds over time"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Account & compliance",
  "Ads live",
  "Season launch",
  "Peak weeks",
  "Clearance"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "German Local Calendar",
    "items": [
      "Spring clear-outs, garden, bike season, moving months and Christmas",
      "Ranges built around what a town needs that month",
      "Staffing planned for weekend enquiry peaks"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price Mechanics",
    "items": [
      "Asking prices with planned negotiation room",
      "Markdown cadence by stock age, not blanket cuts",
      "Local price monitoring during peak weeks"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Visibility",
    "items": [
      "Push and feature options scaled for peak windows",
      "Photo and title refresh before spend starts",
      "New stock introduced inside existing follower demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, shipping and time spent",
      "Enquiry-to-sale quality by category and town",
      "Learnings fed into the next season's stock plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account status, ad quality, pricing, photos, messaging, locations and safety practice. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "German keyword and local price research, plus a margin model with fees, shipping and handling time in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around local seasons and your stock points, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix compliance, ads and photos before paying for any visibility."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Visibility options and relisting timed to weekends and seasonal demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, response times and sell-through monitored weekly, then scaling — more towns, categories or checkout channels."
  }
];

const fitRows = [
  {
    "goal": "Sell bulky or local stock",
    "fit": "Location and radius strategy, pickup operations and honest condition ads."
  },
  {
    "goal": "Clear used or returned goods",
    "fit": "Grading, German ads and price cadence that turns returns back into cash."
  },
  {
    "goal": "Get more enquiries",
    "fit": "Kleinanzeigen SEO, attributes, first photos and realistic local pricing."
  },
  {
    "goal": "Stop wasting visibility spend",
    "fit": "Item-level testing of push and feature options against completed sales."
  },
  {
    "goal": "Sell commercially, safely",
    "fit": "Commercial account, Impressum, consumer rights and a scam playbook."
  },
  {
    "goal": "Answer messages faster",
    "fit": "Reply standards, templates and floor prices so threads close the same day."
  },
  {
    "goal": "Clear aged stock",
    "fit": "Markdown cadence, relisting and bundle ads for slow lines."
  },
  {
    "goal": "Expand across Germany",
    "fit": "Kleinanzeigen beside eBay.de, Kaufland and OTTO on one stock plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-globe",
    "title": "Classifieds, Not Checkout",
    "body": "We build for messages, negotiation and pickup, because that is how Kleinanzeigen actually sells."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Native German Ads",
    "body": "Titles and copy written the way German buyers search and judge trust."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Compliance Taken Seriously",
    "body": "Commercial status, Impressum and consumer information done before scale, not after a warning."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect the Account",
    "body": "Ratings, response times and ad rules monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Local Calendar Discipline",
    "body": "Moving season, garden, bikes and Christmas planned town by town."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Enquiries, completed sales and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, shipping and handling time — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Kleinanzeigen alongside German checkout marketplaces, with channel roles kept clear."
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
    "name": "Rheinland Wohnen",
    "sub": "Kleinanzeigen — furniture & home, Cologne area",
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "gallery": "Rheinland Wohnen ad rebuild",
    "challenge": "Good used and ex-display furniture, one photo per ad, no dimensions and enquiries that died in negotiation.",
    "services": "Ads, photography and messaging.",
    "strategy": "German condition-led ads with dimensions, floor prices and same-day replies, plus weekend pickup slots.",
    "result": "More enquiries turning into completed pickups, with fewer wasted viewings.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Enquiry quality"
      },
      {
        "value": "Faster",
        "label": "Sell-through"
      },
      {
        "value": "Fewer",
        "label": "No-shows"
      }
    ]
  },
  {
    "name": "NordRad Handel",
    "sub": "Kleinanzeigen — bikes & sport, Hamburg",
    "img": "/images/aus-ind-sports.webp",
    "alt": "People training with weights and resistance equipment in a bright gym",
    "gallery": "NordRad spring season plan",
    "challenge": "Refurbished bikes listed too late for spring, priced against national ads rather than Hamburg ones.",
    "services": "Seasonal operations and pricing.",
    "strategy": "Stock prepared a quarter out, local price checks and visibility spend only on margin lines.",
    "result": "Spring stock cleared in season instead of discounted in autumn.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Higher",
        "label": "Margin/season"
      },
      {
        "value": "More",
        "label": "Followers"
      }
    ]
  },
  {
    "name": "TechnikRestposten",
    "sub": "Kleinanzeigen — electronics clearance",
    "img": "/images/elc-hero.webp",
    "alt": "Headphones and small speakers displayed on light wooden shelving",
    "gallery": "TechnikRestposten grading system",
    "challenge": "Returned electronics sold from a private-style account with vague condition and constant disputes.",
    "services": "Commercial setup, grading and safety.",
    "strategy": "Commercial account, tested grades, working-order clips and payment kept inside safe routes.",
    "result": "Steadier sales with far fewer disputes and scam attempts succeeding.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Steadier",
        "label": "Weekly sales"
      },
      {
        "value": "Safer",
        "label": "Payments"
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
    <div className="kle-card-head">
      <span className="kle-tile kle-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="kle-list-card">
      <div className="kle-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function KleinanzeigenSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero kle-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-location-dot">Kleinanzeigen Seller Management</Pill>
              <h1>Kleinanzeigen Seller Management for German Businesses</h1>
              <p className="lead">Kleinanzeigen is where Germany buys and sells locally: furniture, bikes, cars, electronics, clothing and everything a household no longer needs or a trader can supply. It is a classifieds platform, not a checkout marketplace — buyers search by postcode, message, negotiate and often collect in person. That model rewards native German ads, honest condition, fast replies and stock in the right town. We run commercial accounts on those terms, safely and profitably.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row kle-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kleinanzeigen audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="kle-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-delivery.webp"
                  alt="A white removal truck being loaded with boxed furniture on a city street"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="kle-hero-stats">
                {heroStats.map((s) => (
                  <div className="kle-hero-stat" key={s.label}>
                    <span className="kle-hero-stat-icon">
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
      <section className="section kle-page">
        <div className="container">
          <div className="kle-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Kleinanzeigen seller challenges we solve</h2>
            <p className="lead">Most businesses fail here by importing marketplace habits: translated ads, no location strategy and slow messages. The platform rewards local trust long before it rewards spend.</p>
          </div>
          <div className="kle-prob-grid">
            {problems.map((pr) => (
              <article className="kle-prob-card" key={pr.title}>
                <span className="kle-tile kle-tile-orange kle-tile-lg">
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
      <section className="section section-soft kle-page">
        <div className="container">
          <div className="kle-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Kleinanzeigen services</h2>
            <p className="lead">Eight services covering the whole classifieds operation. On Kleinanzeigen, compliance, ad quality and response speed gate everything else, so that is where the work starts.</p>
          </div>
          <div className="kle-services-grid">
            {services.map((sv) => (
              <article className="kle-service-card" key={sv.num}>
                <p className="kle-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="kle-closing">Selling elsewhere in Germany too? See <Link href="/platforms/">all platforms we support</Link> for the wider German picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft kle-page">
        <div className="container">
          <div className="kle-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Message response time and stock accuracy are the two things that most often hold a classifieds seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="kle-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Kleinanzeigen.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section kle-page">
        <div className="container">
          <div className="kle-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">An ad has to do the work a product page, a review section and a salesperson do elsewhere — in German, in a few photos, for a buyer deciding whether to travel.</p>
          </div>
          <div className="kle-ops-grid">
            {catalogCards.map((c) => (
              <article className="kle-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kle-closing">On the last few German traders we took on, most ads never stated dimensions or defects. Fixing that is usually free conversion and far fewer wasted message threads.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft kle-page">
        <div className="container">
          <div className="kle-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Kleinanzeigen search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes keyword search, category browsing, postcode radius and saved searches. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="kle-closing">Classifieds search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  kle-page">
        <div className="container">
          <div className="kle-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Kleinanzeigen advertising &amp; paid growth</h2>
            <p className="lead">Paid levers here are visibility options — pushing, featuring and highlighting ads — not an ad auction. Spending them on the right item in the right week matters more than the budget.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="kle-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft kle-page">
        <div className="container">
          <div className="kle-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Photos are the trust signal when a buyer is deciding whether to drive across town. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="kle-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="kle-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="kle-bullets-card">
            <div className="kle-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="kle-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section kle-page kle-navy">
        <div className="container">
          <div className="kle-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">There is usually no checkout to optimize, so conversion means enquiry quality, negotiation discipline and a handover that actually happens.</p>
          </div>
          <div className="kle-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="kle-journey-item">
                <h4 className="kle-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right kle-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kle-conv-grid">
            {conversionCards.map((c) => (
              <article className="kle-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list kle-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="kle-closing kle-closing-navy">A seller who only competes on asking price trains buyers to haggle harder. Fast, honest, local selling is often worth more than another price cut.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  kle-page">
        <div className="container">
          <div className="kle-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, response times, ad compliance and scam patterns affect trust and account standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section kle-page">
        <div className="container">
          <div className="kle-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Local demand concentrates around spring clear-outs, garden and bike season, moving months and Christmas. Planning stock and staffing around them decides a large share of the year.</p>
          </div>
          <div className="kle-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="kle-timeline-item">
                <h4 className="kle-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right kle-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kle-ops-grid">
            {campaignCards.map((c) => (
              <article className="kle-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kle-closing">Peak weeks are won on ad and stock preparation, not last-minute price cuts. Listing bikes in May is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft kle-page">
        <div className="container">
          <div className="kle-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Kleinanzeigen growth process</h2>
            <p className="lead">Six steps. Compliance, ad quality and locations sit at the front, because visibility spend cannot rescue an ad nobody trusts.</p>
          </div>
          <div className="kle-steps-grid">
            {steps.map((st) => (
              <article className="kle-step-card" key={st.num}>
                <p className="kle-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="kle-closing">Paying to push a weak ad harder is the most common wasted money on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section kle-page">
        <div className="container">
          <div className="kle-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Kleinanzeigen services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most traders need two of these, not eight.</p>
          </div>
          <div className="kle-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`kle-compare-row${i % 2 === 1 ? " kle-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft kle-page">
        <div className="container">
          <div className="kle-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Kleinanzeigen</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="kle-why-grid">
            {whyUs.map((w) => (
              <article className="kle-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section kle-page">
        <div className="container">
          <div className="kle-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Kleinanzeigen results &amp; case studies</h2>
            <p className="lead">Three German traders with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="kle-case-grid">
            {cases.map((c) => (
              <article className="kle-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="kle-case-sub">{c.sub}</p>
                <Image className="kle-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="kle-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="kle-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="kle-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="kle-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="kle-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="kle-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="kle-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row kle-case-btns">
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
      <section className="section kle-page">
        <div className="container">
          <div className="kle-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Kleinanzeigen FAQs</h2>
            <p className="lead">Eight questions that come up in most Kleinanzeigen conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section kle-page final-cta-blue kle-cta">
        <div className="container">
          <h2>Find out what your stock could do on Kleinanzeigen</h2>
          <p className="lead">Book a Kleinanzeigen audit. We will review account status, ad quality, pricing, photos, messaging, locations and safety practice, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row kle-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kleinanzeigen audit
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
