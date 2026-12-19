import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Blocket Seller Management | Swedish Classifieds Agency",
  description: "Blocket seller management for Sweden: local classifieds for furniture, cars, electronics and used goods, Swedish ads, business eligibility, safe payment, VAT, DAC7 and collection logistics.",
  alternates: { canonical: "https://dazzlecommerce.com/blocket-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/blocket-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Blocket Seller Management | Swedish Classifieds Agency",
    description: "Blocket seller management for Sweden: local classifieds for furniture, cars, electronics and used goods, Swedish ads, business eligibility, safe payment, VAT, DAC7 and collection logistics.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blocket Seller Management | Swedish Classifieds Agency",
    description: "Blocket seller management for Sweden: local classifieds for furniture, cars, electronics and used goods, Swedish ads, business eligibility, safe payment, VAT, DAC7 and collection logistics.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Blocket a checkout marketplace?",
    "a": "Not in the way retailers usually mean. It is primarily classifieds: ads, messages, and in many categories collection and payment arranged between the parties, with protected options only where offered. Plan for that reality."
  },
  {
    "q": "Can businesses advertise?",
    "a": "Business routes and packages exist in categories, but eligibility, identity, pricing and trader obligations must be verified. Do not run trade stock through private ads."
  },
  {
    "q": "How do fees generally work?",
    "a": "Typically ad or package fees by category, plus optional boosts and renewals, rather than a simple commission on everything. Check current category terms and judge cost per sold item, not per ad."
  },
  {
    "q": "What sells best here?",
    "a": "Local, bulky, used and urgent: furniture, cars, appliances, tools, sports kit and household goods a buyer wants to see and collect. Small new goods often belong elsewhere."
  },
  {
    "q": "Do ads need to be in Swedish?",
    "a": "Yes. Natural Swedish, exact place names, dimensions and condition terms are how local buyers search and decide."
  },
  {
    "q": "How do we avoid scams?",
    "a": "Never follow payment or courier links sent in messages, beware overpayment, keep to platform routes where available, meet safely and confirm money received before goods leave."
  },
  {
    "q": "What about VAT and DAC7?",
    "a": "Regular trading brings Swedish tax, VAT, consumer and possibly DAC7 reporting duties. The classifieds format does not remove them; take advice for your status."
  },
  {
    "q": "Can you handle messages and collection?",
    "a": "We can run ad copy, pricing, reply templates and scheduling routines with your team, with clear rules for viewings, no-shows and handover safety."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Local first",
    "label": "Near beats perfect"
  },
  {
    "icon": "fa-solid fa-couch",
    "value": "Bulky & used",
    "label": "Furniture, cars, tools"
  },
  {
    "icon": "fa-solid fa-comments",
    "value": "Messages",
    "label": "Speed wins the sale"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Safe handover",
    "label": "No payment links"
  }
];

const heroChecks = [
  "Classifieds, not guaranteed checkout: many categories end in messages, collection and payment arranged between parties, so scam prevention and handover rules are part of the service",
  "Business eligibility and ad packages verified category by category; a trader posing as a private seller risks removal and legal trouble",
  "Swedish ads with exact location, dimensions, condition, defects and collection terms — the details that stop fifty pointless messages"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "A web shop pasted into classifieds",
    "body": "National catalogue copy with no location, collection or local reason to buy."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "No checkout, no plan",
    "body": "Sales assumed complete at 'interested', with payment and handover improvised."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Trader dressed as private seller",
    "body": "Business stock in private ads until the account or the law objects."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Dimensions missing",
    "body": "Sofas and wardrobes that buyers cannot check against a doorway or car."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Defects photographed around",
    "body": "Stains, scratches and faults discovered at the door, sale dead."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price with no local logic",
    "body": "Asking Stockholm money in a small town, or inviting only lowball messages."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Replies two days late",
    "body": "The buyer bought the identical sofa three streets away yesterday."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Payment-link scams",
    "body": "Fake couriers, overpayment and external links aimed at hurried sellers."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Collection chaos",
    "body": "No appointment, no help with stairs, no plan for a no-show."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Cars sold on adjectives",
    "body": "Mileage, service history, faults and ownership paperwork left vague."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Prohibited goods and duplicates",
    "body": "Restricted items or the same ad spammed across regions."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Ads left live after sale",
    "body": "Weeks of messages about an item that left on Saturday."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Blocket Account & Eligibility Management",
    "body": "Private-versus-business status, identity, category rules and the daily rhythm once eligibility in Sweden is confirmed.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Ad Management",
    "body": "Swedish titles, condition, dimensions, defects, location and terms for furniture, cars and parts, electronics, appliances, fashion, sports equipment, tools and used household goods."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Blocket Search & Discovery",
    "body": "Research built on Swedish search words, place names, brands, materials and the filters buyers actually use.",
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
    "body": "Stock timed to spring moving and garden demand, summer boats and bikes, student moves, winter sports and January clear-outs, not to a warehouse clear-out alone."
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
      "Swedish keyword and category research by brand, material, era, size and place",
      "Local price comparison across Stockholm, Gothenburg, Malmö, Uppsala and regional Sweden",
      "Rules mapping: eligibility, prohibited goods, consumer rights, tax and category fees"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Ad Content",
    "items": [
      "Titles in Swedish with item, brand or maker, size and place up front",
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
    "Account management — eligibility file and category rules in Sweden",
    "Ad creation, refresh, relist and sold-item hygiene",
    "Pricing in Swedish kronor (SEK) against local comparables"
  ],
  [
    "Swedish message handling with fast, plain replies",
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
    "Swedish search terms, synonyms and place names buyers use",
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
    "Campaigns around spring moving and garden demand, summer boats and bikes, student moves, winter sports and January clear-outs",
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
    "Compliance: Swedish VAT, trader obligations and DAC7 reporting where the rules apply",
    "Consumer rights for traders kept current",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/can-ind-home.webp",
    "alt": "A pale sofa, round table and dark shelving beside large windows",
    "title": "Furniture"
  },
  {
    "img": "/images/can-ind-auto.webp",
    "alt": "A mechanic working under the open bonnet of a car",
    "title": "Cars & parts"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "Headphones and speakers arranged on pale wooden shelves",
    "title": "Electronics"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "A folded shirt, wallet, glasses, watch and shoe in a flat lay",
    "title": "Fashion & accessories"
  },
  {
    "img": "/images/aus-ind-sports.webp",
    "alt": "People training with weights and equipment in a gym",
    "title": "Sports equipment"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a cardboard parcel to a woman beside a van",
    "title": "Local handover"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "Boxes being unloaded from a truck on a city street",
    "title": "Bulky collection"
  },
  {
    "img": "/images/can-ind-electronics.webp",
    "alt": "Headphones and round speakers in an audio shop",
    "title": "Tested tech"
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
      "Price in Swedish kronor (SEK) against the local feed, fees included",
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
      "Fast replies in Swedish",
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
    "title": "Sweden Calendar",
    "items": [
      "Spring moving and garden demand, summer boats and bikes, student moves, winter sports and January clear-outs",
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
      "Visibility by town across Stockholm, Gothenburg, Malmö, Uppsala and regional Sweden",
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
    "body": "Eligibility, stock fit, local demand, fees, tax and logistics in Sweden. You keep the document either way."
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
    "body": "Swedish ads, actual-item photography and safe-sale routines fixed before any boost is bought."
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
    "fit": "Eligibility review first: business-advertiser eligibility, category packages, identity and Swedish trading requirements must be verified — Blocket is not an open checkout marketplace in every category."
  },
  {
    "goal": "Clear bulky or used stock",
    "fit": "Local pricing, collection routines and ads that answer the doorway question."
  },
  {
    "goal": "Stop time-wasting messages",
    "fit": "Dimensions, defects, place and terms in the ad, in Swedish."
  },
  {
    "goal": "Price like the local feed",
    "fit": "Evidence from Stockholm, Gothenburg, Malmö, Uppsala and regional Sweden, in Swedish kronor (SEK)."
  },
  {
    "goal": "Win a season",
    "fit": "Stock ready for spring moving and garden demand, summer boats and bikes, student moves, winter sports and January clear-outs."
  },
  {
    "goal": "Sell safely",
    "fit": "Payment verification, scam screening and handover rules on every sale."
  },
  {
    "goal": "Stay lawful as a trader",
    "fit": "Swedish VAT, trader obligations and DAC7 reporting where the rules apply, consumer rights and prohibited-goods checks."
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
    "body": "We run Blocket as a local classified-ads marketplace, not as a pretend web shop."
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
    "name": "Furniture reseller",
    "sub": "Blocket — Stockholm furniture",
    "img": "/images/fur-merchandising.webp",
    "alt": "A white curved sofa and sculptural chairs in a pale room",
    "gallery": "Dimensions and defects",
    "challenge": "Good sofas generating messages instead of viewings.",
    "services": "Swedish ad rebuild, photography and pricing by area.",
    "strategy": "Measurements, fabric, flaws, floor and lift details in every ad; replies within the hour.",
    "result": "Fewer time-wasting messages and faster collections.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Collection"
      },
      {
        "value": "Fewer",
        "label": "Dead messages"
      },
      {
        "value": "Clearer",
        "label": "Condition"
      }
    ]
  },
  {
    "name": "Used clothing trader",
    "sub": "Blocket — fashion bundles",
    "img": "/images/fsh-returns.webp",
    "alt": "Folded neutral clothes stacked inside an open cardboard box",
    "gallery": "Bundles that make sense",
    "challenge": "Single low-value garments whose ad cost and messages exceeded the price.",
    "services": "Eligibility check, bundling and safe-payment routine.",
    "strategy": "Size-and-season bundles, honest grading and no off-platform payment links.",
    "result": "Better value per ad and fewer disputes.",
    "metrics": [
      {
        "value": "Better",
        "label": "Ad value"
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
    "name": "Home-goods clearance",
    "sub": "Blocket — regional home goods",
    "img": "/images/aus-ind-home.webp",
    "alt": "A grey sectional sofa in a room with full-height windows",
    "gallery": "Local before national",
    "challenge": "Bulky clearance stock advertised as if postage were free.",
    "services": "Regional pricing, collection scheduling and ad refresh rhythm.",
    "strategy": "Right town, right price, appointment windows and ads removed when sold.",
    "result": "Space cleared without carrier bills eating the proceeds.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Logistics cost"
      },
      {
        "value": "Fewer",
        "label": "No-shows"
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
    <div className="bkt-card-head">
      <span className="bkt-tile bkt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="bkt-list-card">
      <div className="bkt-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BlocketSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bkt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Blocket Seller Management</Pill>
              <h1>Blocket Seller Management for Swedish Local Classifieds</h1>
              <p className="lead">Blocket is Sweden's noticeboard at national scale: sofas in Södermalm, cars outside Gothenburg, prams, tools, phones and garden furniture bought because they are near, available now and priced honestly. There is no universal basket doing the selling for you. The ad, the photographs, the location, the reply speed and a safe handover are the whole funnel. We manage Blocket as local classifieds — useful for used, bulky and local stock, and the wrong tool for pretending it is Amazon.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bkt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Blocket audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bkt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-hero.webp"
                  alt="A grey sofa and wooden shelving in a bright room with garden windows"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bkt-hero-stats">
                {heroStats.map((s) => (
                  <div className="bkt-hero-stat" key={s.label}>
                    <span className="bkt-hero-stat-icon">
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
      <section className="section bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Blocket seller challenges we solve</h2>
            <p className="lead">Most stalled sellers here have a trust or logistics problem dressed up as a marketing one. Local buyers who filter by place and price, message quickly and often collect in person will forgive a plain ad; they will not forgive a hidden defect.</p>
          </div>
          <div className="bkt-prob-grid">
            {problems.map((pr) => (
              <article className="bkt-prob-card" key={pr.title}>
                <span className="bkt-tile bkt-tile-orange bkt-tile-lg">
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
      <section className="section section-soft bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Blocket services</h2>
            <p className="lead">Eight services in the order this channel judges you: eligibility and rules, honest Swedish ads, then discovery, selective boosts and safe sales.</p>
          </div>
          <div className="bkt-services-grid">
            {services.map((sv) => (
              <article className="bkt-service-card" key={sv.num}>
                <p className="bkt-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="bkt-closing">Selling through checkout marketplaces and your own store too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Sweden classifieds account management</h2>
            <p className="lead">Daily operations for a local classified-ads marketplace — fast Swedish replies, appointments, payment verification and no improvising when a stranger sends a link.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="bkt-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a classifieds safety gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listings, ads &amp; condition optimization</h2>
            <p className="lead">Condition, dimensions, defects, location and terms are the listing. In used and local trade, missing detail is not a conversion leak; it is the dispute, scheduled.</p>
          </div>
          <div className="bkt-ops-grid">
            {catalogCards.map((c) => (
              <article className="bkt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bkt-closing">On many ads we review, the defects and dimensions live only in the seller's head. Putting them in the Swedish ad is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Blocket search &amp; local visibility</h2>
            <p className="lead">Discovery is Swedish search, categories, filters and place. Words must match how buyers in Sweden actually look, not how a catalogue names things.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="bkt-closing">Local classifieds search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Blocket boosts &amp; paid visibility</h2>
            <p className="lead">Paid visibility here means boosts and renewals, not a media plan. Timing, price and the first photograph usually beat spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="bkt-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, restraint is the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Actual-item photography &amp; creative</h2>
            <p className="lead">Photographs must show the actual item, flaws included. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="bkt-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="bkt-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="bkt-bullets-card">
            <div className="bkt-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="bkt-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section bkt-page bkt-navy">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from view to safe sale</h2>
            <p className="lead">You do not control a universal checkout, so conversion is upstream: the right town, an honest price, complete detail and a reply while the buyer still cares.</p>
          </div>
          <div className="bkt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bkt-journey-item">
                <h4 className="bkt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bkt-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bkt-conv-grid">
            {conversionCards.map((c) => (
              <article className="bkt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bkt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bkt-closing bkt-closing-navy">A fairly priced item collected tomorrow is worth more than a proud price and forty messages. Honest detail and fast replies quietly out-earn boosts.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  bkt-page">
        <div className="container">
          <div className="bkt-head">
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
      <section className="section bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Seasons, towns &amp; local peaks</h2>
            <p className="lead">The calendar runs on spring moving and garden demand, summer boats and bikes, student moves, winter sports and January clear-outs — planned with stock photographed and collection capacity ready.</p>
          </div>
          <div className="bkt-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="bkt-timeline-item">
                <h4 className="bkt-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bkt-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bkt-ops-grid">
            {campaignCards.map((c) => (
              <article className="bkt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bkt-closing">Local peaks are won on stock photographed and priced weeks earlier, not on ads written during the rush in Sweden.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Blocket growth process</h2>
            <p className="lead">Six steps, with eligibility and channel fit deliberately first. Photographing stock you may not lawfully sell is money spent in the wrong order.</p>
          </div>
          <div className="bkt-steps-grid">
            {steps.map((st) => (
              <article className="bkt-step-card" key={st.num}>
                <p className="bkt-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="bkt-closing">Boosting a vague or unlawful ad only gets it flagged faster. Eligibility and evidence come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Blocket services by business goal</h2>
            <p className="lead">Start from the outcome: a lawful launch, cleared bulky stock, or fewer messages that go nowhere.</p>
          </div>
          <div className="bkt-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`bkt-compare-row${i % 2 === 1 ? " bkt-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Blocket</h2>
            <p className="lead">Eight reasons you can check. Ask us what we would refuse to list here, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="bkt-why-grid">
            {whyUs.map((w) => (
              <article className="bkt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Blocket results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for furniture, cars and parts, electronics, appliances, fashion, sports equipment, tools and used household goods in Sweden — directional outcomes only, never guaranteed sales, prices or acceptance. Full write-ups on the case studies page.</p>
          </div>
          <div className="bkt-case-grid">
            {cases.map((c) => (
              <article className="bkt-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="bkt-case-sub">{c.sub}</p>
                <Image className="bkt-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="bkt-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="bkt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bkt-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bkt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bkt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bkt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bkt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bkt-case-btns">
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
      <section className="section bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Blocket FAQs</h2>
            <p className="lead">Eight questions that come up in most Blocket conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section bkt-page final-cta-blue bkt-cta">
        <div className="container">
          <h2>Sell local stock where Sweden actually looks</h2>
          <p className="lead">Book a Blocket audit. We will review eligibility, stock fit, Swedish ads, local pricing, fees, tax, shipping and scam exposure, and tell you which lines belong here, which belong on a checkout marketplace and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row bkt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Blocket audit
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
