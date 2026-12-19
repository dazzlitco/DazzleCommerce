import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Tori Seller Management | Tori.fi Classifieds Finland Agency",
  description: "Tori.fi seller management for Finland: Finnish classified ads, used and new goods, local pickup, scam-safe messaging, pricing, consumer law, VAT and DAC7.",
  alternates: { canonical: "https://dazzlecommerce.com/tori-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/tori-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Tori Seller Management | Tori.fi Classifieds Finland Agency",
    description: "Tori.fi seller management for Finland: Finnish classified ads, used and new goods, local pickup, scam-safe messaging, pricing, consumer law, VAT and DAC7.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tori Seller Management | Tori.fi Classifieds Finland Agency",
    description: "Tori.fi seller management for Finland: Finnish classified ads, used and new goods, local pickup, scam-safe messaging, pricing, consumer law, VAT and DAC7.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Tori a normal eCommerce marketplace?",
    "a": "Not really. Tori.fi is primarily classified advertising: sellers publish individual ads, buyers search by place and keyword, then message, collect or agree delivery. Some platform payment and shipping options may be available in eligible cases, but the operating model is still ad quality, response speed and trust rather than a shared checkout catalogue."
  },
  {
    "q": "Can a business sell on Tori, or is it only private C2C?",
    "a": "Businesses can advertise too, but a trader does not become a private seller by using classifieds. Consumer rights, price information, withdrawal where it applies, VAT, invoicing and product-safety duties follow the business, and ads should make the seller's status clear."
  },
  {
    "q": "Do listings need to be in Finnish?",
    "a": "In practice, yes for most demand. Finnish buyers search with Finnish nouns, abbreviations and place names, and an English title can miss the query entirely. Swedish can help in some coastal areas, but Finnish copy and Finnish customer replies are the baseline we plan for."
  },
  {
    "q": "How do fees generally work?",
    "a": "Think in terms of ad or category charges where they apply, optional visibility boosts, business packages, plus your own photography, messaging time, packaging and transport. Terms vary by category and seller type, so we check the current rate card before modelling anything."
  },
  {
    "q": "How do we avoid scams?",
    "a": "Never move to a payment link sent by a buyer, never hand over bank codes, be wary of overpayment, couriers arranged by strangers and pressure to act fast. Use recognised platform routes where available, verify payment in your own account, and train whoever answers messages."
  },
  {
    "q": "Is local pickup essential?",
    "a": "For furniture, appliances, bikes and bulky used goods, usually. Finland is geographically large and freight can erase the bargain. Clear pickup area, floor or lift details, dimensions and loading help often sell an item faster than a small price cut."
  },
  {
    "q": "What about VAT, DAC7, EPR and GPSR?",
    "a": "Businesses need correct Finnish or EU VAT treatment; platforms may have DAC7 seller-information reporting duties; new and imported goods can bring GPSR, labelling and EPR packaging obligations. Used goods still must not be unsafe, recalled or misdescribed. We flag the questions and use qualified advisers where needed."
  },
  {
    "q": "Can you run Tori alongside our own store?",
    "a": "Yes, and that is often the sensible shape: Tori for local, used, returned, bulky or one-off stock, and your store or larger marketplaces for repeatable new lines, with stock discipline so one item is never sold twice."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-tag",
    "value": "Classifieds",
    "label": "Ads, not a checkout catalogue"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Finland",
    "label": "Local pickup shapes demand"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Finnish",
    "label": "Search in the buyer's words"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Trust first",
    "label": "Condition and scam safety"
  }
];

const heroChecks = [
  "The honest starting point: Tori.fi is a classifieds marketplace built around private and business ads, enquiries and local handover — not a standardised checkout where every seller shares one product page",
  "Finnish titles, exact condition, measurements, defects and pickup or postage terms written so a buyer in Helsinki, Tampere or Oulu can decide without five messages",
  "Scam-safe routines from day one: keep contact and payment inside recognised routes, never follow off-platform payment links, and separate trader obligations from private C2C selling"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Classifieds treated like Amazon",
    "body": "A feed uploaded, then nobody answering messages or arranging pickup."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "English ads for Finnish search",
    "body": "The right sofa, invisible because the buyer typed the Finnish word."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Condition described as 'good'",
    "body": "Scratches, missing parts and battery health discovered at the door."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "One dark photograph",
    "body": "No scale, no label, no defect close-up, no reason to trust the ad."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Pickup left vague",
    "body": "No area, dimensions, floor or loading detail for a bulky item."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price with no logic",
    "body": "Priced against new retail while identical used ads sit nearby."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Scam messages answered casually",
    "body": "Payment links, fake couriers and overpayment treated as real buyers."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Sold items left live",
    "body": "Enquiries wasted on stock that left the warehouse last week."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Trader status hidden",
    "body": "A business presenting as private, with consumer-law risk attached."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "New imports, no compliance",
    "body": "GPSR, labelling, EPR and VAT ignored because the ad was easy to post."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Seasonal stock posted late",
    "body": "Skis in spring, garden furniture after midsummer, heaters in April."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No record of what worked",
    "body": "Boosts bought by habit, with no view of enquiries per category."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Tori Account & Ad Management",
    "body": "Seller setup, business presentation, ad rhythm, renewals and message routines for Finnish classifieds.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Condition Management",
    "body": "Finnish titles, condition grades, measurements, defects, accessories and pickup or postage terms per item."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Tori SEO & Discovery",
    "body": "Keyword work built on Finnish search words, brands, models, sizes, municipalities and neighbourhoods.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Visibility & Boost Management",
    "body": "Optional paid visibility used selectively on high-value or time-sensitive ads, never sprayed across everything.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Local Campaigns",
    "body": "Moving season, students, midsummer cottages, winter sports, back to school and Christmas planned ahead."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Classified Photography",
    "body": "Honest, bright item photography with scale, labels, serials where safe, and defects shown plainly.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Enquiry & Conversion Optimization",
    "body": "Faster replies, clearer prices and handover terms that turn views into completed pickups.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Enquiries, sell-through and time-to-sale by category, plus a route to your own store and other Nordic channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Finnish keyword research by category, brand, model and municipality",
      "Comparable live ads checked for price, condition and time on site",
      "Seller-status, consumer-law, VAT, DAC7, GPSR and EPR questions mapped before posting"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles starting with the Finnish noun buyers actually type",
      "Condition, age, faults, missing parts and repairs stated plainly",
      "Dimensions, weight, compatibility and what's included",
      "Pickup area, postage option and payment route in every ad"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "One item, one ad for used and one-off stock",
      "Categories and attributes matched to Tori's own structure",
      "New, returned, refurbished and used stock never blurred together",
      "Location set where the item really is, not where demand looks better"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Views, saves and enquiries reviewed before any boost is bought",
      "Stale ads repriced, rephotographed or withdrawn",
      "Sold items removed the same day",
      "Recurring buyer questions folded back into the ad template"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Daily ad checks, renewals and sold-item removal",
    "Finnish message templates with a human behind them",
    "Price checks against comparable ads in the same region"
  ],
  [
    "Pickup scheduling and postage coordination",
    "Scam screening on unusual payment or courier requests",
    "Returns and complaints handled to trader standards where they apply"
  ],
  [
    "Boost spend tracked per ad, not per month in the abstract",
    "Time-to-sale reporting by category and place",
    "Weekly queue of rephotography, repricing and withdrawals"
  ]
];

const organicLists: string[][] = [
  [
    "Finnish nouns, synonyms and common misspellings in titles",
    "Brand, model, size and material where buyers filter by them",
    "Municipality and neighbourhood accuracy"
  ],
  [
    "Correct category and complete attributes",
    "First photograph that reads clearly in a phone feed",
    "Freshness managed through honest renewals, not duplicate ads"
  ],
  [
    "Price positioned against nearby used alternatives",
    "Seasonal wording refreshed before demand moves",
    "Competitor ads watched in your strongest categories"
  ]
];

const paidLists: string[][] = [
  [
    "Boosts reserved for high-value, bulky or deadline stock",
    "Visibility tested one category at a time",
    "No paid push behind a weak photograph or vague condition"
  ],
  [
    "Timing around paydays, moving dates, student intake and seasons",
    "Student, cottage and winter-sports bundles where sensible",
    "Local demand checked before national visibility is bought"
  ],
  [
    "Cost per enquiry and cost per completed sale tracked",
    "Budget split between Tori and your other channels",
    "Boosts stopped when enquiries say the price is wrong"
  ]
];

const healthLists: string[][] = [
  [
    "Message response time and unanswered-enquiry monitoring",
    "Ad removals, policy flags and category errors",
    "Scam attempts logged so patterns are recognised"
  ],
  [
    "Sold-but-live ads checked daily",
    "Complaint and return causes by category",
    "Price drift against comparable Finnish ads"
  ],
  [
    "Trader, VAT, DAC7, GPSR and EPR documentation kept current",
    "Recalled or unsafe used lines excluded",
    "Short exception report, not a screenshot dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "White curved sofa and sculptural armchairs around a round table",
    "title": "Furniture & sofas"
  },
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper in a blue coat looking at cameras in a glass electronics counter",
    "title": "Electronics & cameras"
  },
  {
    "img": "/images/aut-catalog.webp",
    "alt": "A silver vintage car with a red roof parked among warehouse shelving",
    "title": "Vehicles & parts"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Grey sectional sofa and dark shelving beside full-height garden windows",
    "title": "Home & interior"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red pots on a gas hob in a bright white kitchen",
    "title": "Kitchen & appliances"
  },
  {
    "img": "/images/sft-merchandising.webp",
    "alt": "Two black dumbbells and an orange resistance band on weathered wood",
    "title": "Sport & fitness"
  },
  {
    "img": "/images/aut-acquisition.webp",
    "alt": "A mechanic working on an open car engine in a workshop",
    "title": "Condition & inspection"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A man handing a cardboard parcel to a woman beside a white van",
    "title": "Pickup & delivery"
  }
];

const creativeLists: string[][] = [
  [
    "Bright daylight photographs of the actual item, never a catalogue stand-in",
    "Defect, wear and label close-ups",
    "A scale reference for furniture and appliances",
    "Accessories and cables laid out so 'included' is visible"
  ],
  [
    "Model and rating plates photographed where safe",
    "Seasonal context for bikes, skis and garden stock",
    "Consistent backgrounds for business sellers with repeat stock",
    "Short working clips for electronics where the format allows"
  ]
];

const journeyLabels = [
  "Finnish search",
  "Ad and photos",
  "Message",
  "Pickup or post"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price set against nearby used ads, not new retail",
      "Delivery or pickup cost made obvious",
      "A floor price decided before negotiation starts"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "First photo clean enough to stop a thumb",
      "Dimensions and condition above the fold of the description",
      "Sold and reserved status kept honest"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Trader identity and terms stated clearly",
      "Defects disclosed before anyone travels",
      "Recognised payment routes only"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Repeat categories buyers save searches for",
      "A recognisable business seller profile",
      "Fair dealing that brings local buyers back"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Photograph",
  "Post",
  "Enquiries",
  "Pickup peak",
  "Clearance"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The Finnish Calendar",
    "items": [
      "Student moves, midsummer cottages, autumn cycling, winter sports, Christmas and January clear-outs",
      "Stock photographed before the season, not during it",
      "Regional timing — snow and cottage demand do not move together"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Opening price, negotiation room and floor agreed per item",
      "Markdowns by days live and enquiries, not by panic",
      "Boosts only where the margin can carry them"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Local Demand",
    "items": [
      "Ads placed where the item sits, with honest travel detail",
      "Bulky stock aimed at pickup radius first",
      "Postage offered where size and value make it sensible"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Sale",
    "items": [
      "Net result after fees, boosts, time and transport",
      "Time-to-sale by category and municipality",
      "Learnings fed into the next intake of used stock"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Categories, condition grading, locations, seller status and scam exposure. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Finnish demand, comparable ads and a margin model with fees, boosts, time and transport in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Finnish seasons, moving dates and your stock intake."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Photography, ad templates and message routines fixed before visibility is bought."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Selective boosts and seasonal posting where enquiries justify them."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Response time, scams and time-to-sale watched weekly, then more categories or towns."
  }
];

const fitRows = [
  {
    "goal": "Clear used or returned stock",
    "fit": "Honest grading, local pricing and pickup-ready ads."
  },
  {
    "goal": "Sell bulky items locally",
    "fit": "Dimensions, access detail and a realistic pickup radius."
  },
  {
    "goal": "Stop scam losses",
    "fit": "Message screening, payment rules and staff training."
  },
  {
    "goal": "Reach Finnish buyers properly",
    "fit": "Finnish titles, descriptions and replies."
  },
  {
    "goal": "Move seasonal stock on time",
    "fit": "Cottage, student and winter calendars planned backwards."
  },
  {
    "goal": "Trade as a business, lawfully",
    "fit": "Trader status, VAT, consumer rights and product safety in order."
  },
  {
    "goal": "Cut messaging waste",
    "fit": "Ads that answer the first five questions themselves."
  },
  {
    "goal": "Add a local channel",
    "fit": "Tori beside your store, with one stock truth underneath."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Classifieds-First Thinking",
    "body": "We manage ads, enquiries and handovers — not a pretend checkout."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About C2C",
    "body": "Private sellers set your price ceiling; we plan around that, not against it."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Condition Discipline",
    "body": "Defects photographed and described before a buyer travels."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Scam Awareness",
    "body": "Payment and courier tricks screened as routine operations."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Finnish Calendar",
    "body": "Midsummer, students and winter sports planned in advance."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Enquiries and time-to-sale decide boosts and markdowns."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net result after fees, boosts, time and transport."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Tori, your store and Nordic marketplaces from one stock record."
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
    "sub": "Tori — home and interior",
    "img": "/images/fur-acquisition.webp",
    "alt": "Beige sofa, brown armchairs and a framed portrait in a dark living room",
    "gallery": "Pickup-ready ads",
    "challenge": "Good second-hand furniture photographed in a warehouse aisle with no dimensions.",
    "services": "Photography, Finnish ads and pricing.",
    "strategy": "Room context, measurements, access detail and comparable-ad pricing.",
    "result": "Fewer wasted messages and steadier local pickups.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Wasted enquiries"
      },
      {
        "value": "Faster",
        "label": "Time to sale"
      },
      {
        "value": "Clearer",
        "label": "Condition trust"
      }
    ]
  },
  {
    "name": "Refurbished electronics seller",
    "sub": "Tori — electronics",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Black headphones, phone, smartwatch and closed laptop on a white desk",
    "gallery": "Grading buyers believe",
    "challenge": "Phones and laptops listed as 'good' with no battery or fault detail.",
    "services": "Condition grades, templates and scam screening.",
    "strategy": "Battery health, defect close-ups and recognised payment routes only.",
    "result": "Better-quality enquiries and fewer doorstep disputes.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Safer",
        "label": "Payments"
      },
      {
        "value": "Steadier",
        "label": "Sell-through"
      }
    ]
  },
  {
    "name": "Retail returns outlet",
    "sub": "Tori — bulky and one-off stock",
    "img": "/images/dub-ind-home.webp",
    "alt": "Pale sofa and round coffee table beside tall garden windows",
    "gallery": "Local clearance",
    "challenge": "Returned and display stock ageing because freight killed every online order.",
    "services": "Local ad strategy and seasonal timing.",
    "strategy": "Pickup-first ads by town, honest grades and deadline pricing.",
    "result": "Warehouse space recovered without pretending returns were new.",
    "metrics": [
      {
        "value": "Less",
        "label": "Ageing stock"
      },
      {
        "value": "Lower",
        "label": "Freight waste"
      },
      {
        "value": "Healthier",
        "label": "Net recovery"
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
    <div className="tor-card-head">
      <span className="tor-tile tor-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="tor-list-card">
      <div className="tor-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ToriSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero tor-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Tori Seller Management</Pill>
              <h1>Tori Seller Management for Finnish Classifieds That Actually Sell</h1>
              <p className="lead">Tori.fi is where Finland buys and sells the things a standard marketplace handles badly: sofas, bikes, phones, appliances, cottage furniture, vehicles, returns and one-off stock. Buyers search in Finnish, filter by place, judge your photographs in seconds and message before they commit. We manage that reality — honest condition, local pricing, fast replies and scam-safe handovers — instead of uploading a feed and hoping.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row tor-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Tori audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="tor-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-hero.webp"
                  alt="Grey sofa, bookshelves and garden-facing windows in a calm living room"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="tor-hero-stats">
                {heroStats.map((s) => (
                  <div className="tor-hero-stat" key={s.label}>
                    <span className="tor-hero-stat-icon">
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
      <section className="section tor-page">
        <div className="container">
          <div className="tor-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Tori seller challenges we solve</h2>
            <p className="lead">Most weak Tori results are not traffic problems. The ad is in English, the condition is vague, the pickup is a mystery, or nobody answered while the buyer was still interested.</p>
          </div>
          <div className="tor-prob-grid">
            {problems.map((pr) => (
              <article className="tor-prob-card" key={pr.title}>
                <span className="tor-tile tor-tile-orange tor-tile-lg">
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
      <section className="section section-soft tor-page">
        <div className="container">
          <div className="tor-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Tori services</h2>
            <p className="lead">Eight services in the order classifieds reward: seller setup and safety, ad quality, Finnish discovery, then selective visibility and completed handovers.</p>
          </div>
          <div className="tor-services-grid">
            {services.map((sv) => (
              <article className="tor-service-card" key={sv.num}>
                <p className="tor-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="tor-closing">Also selling through Nordic marketplaces and your own store? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft tor-page">
        <div className="container">
          <div className="tor-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Classifieds account and ad management</h2>
            <p className="lead">Daily classifieds operations — renewals, messages, sold-item removal and pickup coordination — with scam screening built into the routine.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="tor-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, rebuilt around ads and enquiries.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section tor-page">
        <div className="container">
          <div className="tor-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Ad listings &amp; condition optimization</h2>
            <p className="lead">Condition, dimensions, defects and what's included are the listing. On used goods, missing detail is not a conversion leak; it is the reason nobody travels.</p>
          </div>
          <div className="tor-ops-grid">
            {catalogCards.map((c) => (
              <article className="tor-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tor-closing">On many used ranges we review, the defect everyone asks about is visible in no photograph at all. Showing it sells the item to the right buyer faster.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft tor-page">
        <div className="container">
          <div className="tor-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Tori search &amp; organic visibility</h2>
            <p className="lead">Discovery is Finnish keywords, category, place and freshness. A buyer searching a municipality will never see the ad you wrote for a search engine.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="tor-closing">Classifieds search and web search are different disciplines, and Finnish wording binds both. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  tor-page">
        <div className="container">
          <div className="tor-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Tori visibility &amp; paid growth</h2>
            <p className="lead">Paid visibility on classifieds is a scalpel, not a budget line. Boost the high-value, bulky or deadline ad; fix the photograph on the rest.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="tor-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page, applied here one ad at a time.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft tor-page">
        <div className="container">
          <div className="tor-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Item content &amp; classifieds creative</h2>
            <p className="lead">The actual item, in daylight, defects included. Eight asset types below, in the order they usually matter to a classifieds buyer.</p>
          </div>
          <div className="tor-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="tor-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="tor-bullets-card">
            <div className="tor-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="tor-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section tor-page tor-navy">
        <div className="container">
          <div className="tor-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Enquiry &amp; handover optimization</h2>
            <p className="lead">You do not control a checkout, because there mostly isn't one. Conversion is the ad, the reply, the price and a handover nobody has to guess at.</p>
          </div>
          <div className="tor-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="tor-journey-item">
                <h4 className="tor-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tor-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tor-conv-grid">
            {conversionCards.map((c) => (
              <article className="tor-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list tor-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="tor-closing tor-closing-navy">A fair price answered in ten minutes beats a bargain answered tomorrow. On classifieds, speed and honesty are the conversion rate.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  tor-page">
        <div className="container">
          <div className="tor-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations, safety &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Response time, scam attempts, stale ads and sold-but-live listings decide whether Tori is a channel or a chore.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section tor-page">
        <div className="container">
          <div className="tor-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, seasons &amp; local peaks</h2>
            <p className="lead">The calendar runs on student moves, midsummer cottages, cycling season, winter sports, Christmas and January clear-outs — with regional timing, because Finland is not one weather forecast.</p>
          </div>
          <div className="tor-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="tor-timeline-item">
                <h4 className="tor-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tor-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tor-ops-grid">
            {campaignCards.map((c) => (
              <article className="tor-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tor-closing">Student and cottage seasons are won on stock photographed weeks earlier, not on boosts bought after the moving vans have gone.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft tor-page">
        <div className="container">
          <div className="tor-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Tori growth process</h2>
            <p className="lead">Six steps, with condition grading and scam routines deliberately first. Boosting an ad you cannot safely fulfil is money spent in the wrong order.</p>
          </div>
          <div className="tor-steps-grid">
            {steps.map((st) => (
              <article className="tor-step-card" key={st.num}>
                <p className="tor-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="tor-closing">Boosting a vague ad harder only buys more questions. Condition, photographs and price come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section tor-page">
        <div className="container">
          <div className="tor-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Tori services by business goal</h2>
            <p className="lead">Start from the outcome: clear a warehouse corner, sell bulky stock locally, or stop losing evenings to messages that go nowhere.</p>
          </div>
          <div className="tor-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`tor-compare-row${i % 2 === 1 ? " tor-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft tor-page">
        <div className="container">
          <div className="tor-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Tori</h2>
            <p className="lead">Eight reasons you can check. Ask us how we would grade your worst returned item, and what we would refuse to post.</p>
          </div>
          <div className="tor-why-grid">
            {whyUs.map((w) => (
              <article className="tor-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section tor-page">
        <div className="container">
          <div className="tor-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Tori results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for furniture, refurbished electronics and returns in Finland — directional outcomes only, never guaranteed prices or sell-through. Full write-ups on the case studies page.</p>
          </div>
          <div className="tor-case-grid">
            {cases.map((c) => (
              <article className="tor-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="tor-case-sub">{c.sub}</p>
                <Image className="tor-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="tor-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="tor-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="tor-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="tor-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="tor-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="tor-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="tor-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row tor-case-btns">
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
      <section className="section tor-page">
        <div className="container">
          <div className="tor-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Tori FAQs</h2>
            <p className="lead">Eight questions that come up in most Tori conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section tor-page final-cta-blue tor-cta">
        <div className="container">
          <h2>Sell the item in front of you, to the buyer near it</h2>
          <p className="lead">Book a Tori audit. We will review your categories, Finnish titles, condition grading, photographs, pricing against nearby ads and scam exposure, and tell you which stock belongs here, which belongs elsewhere and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row tor-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Tori audit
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
