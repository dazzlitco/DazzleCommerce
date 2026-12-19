import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "ikman Seller Management Agency | Sri Lanka Classifieds That Convert",
  description: "Sell on ikman.lk in Sri Lanka: Sinhala, Tamil and English listings for vehicles, property and electronics, rupee pricing and safe local handovers.",
  alternates: { canonical: "https://dazzlecommerce.com/ikman-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ikman-seller-management/",
    siteName: "Dazzle Commerce",
    title: "ikman Seller Management Agency | Sri Lanka Classifieds That Convert",
    description: "Sell on ikman.lk in Sri Lanka: Sinhala, Tamil and English listings for vehicles, property and electronics, rupee pricing and safe local handovers.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ikman Seller Management Agency | Sri Lanka Classifieds That Convert",
    description: "Sell on ikman.lk in Sri Lanka: Sinhala, Tamil and English listings for vehicles, property and electronics, rupee pricing and safe local handovers.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do I sell on ikman.lk?",
    "a": "Register with a Sri Lankan mobile number, choose the category and city, and post an ad with real photographs, honest condition, documents where relevant and a price in rupees. Buyers call or message — often moving to WhatsApp — then inspect and pay you directly. Businesses can use shop or membership options where offered."
  },
  {
    "q": "What are ikman seller fees?",
    "a": "Many ads have historically been free within limits, with paid promotions such as Bump Ups and Top Ads, plus business memberships, varying by category. There is no universal commission, so we judge promotion spend by genuine calls and completed sales in rupees."
  },
  {
    "q": "Who can sell on ikman — and in which language?",
    "a": "Individuals and Sri Lankan businesses: vehicle yards, phone shops, agents, landlords and service providers. The site serves Sinhala, Tamil and English readers, so the right language mix depends on your city and category; Colombo vehicles may lead in English, a Jaffna rental should not ignore Tamil."
  },
  {
    "q": "Does ikman handle payment or delivery?",
    "a": "Generally no. It introduces buyer and seller; inspection, cash or bank transfer, transport and transfer papers are yours to arrange, with features varying over time. We build routines for deposits, transfer proof and safe meetings instead of assuming escrow."
  },
  {
    "q": "What sells best on ikman.lk?",
    "a": "Cars, vans and three-wheelers, property and rentals, phones and electronics, furniture, jobs, education and local services. Anything a buyer wants to inspect or collect nearby. Shipped retail goods may also suit Daraz Sri Lanka."
  },
  {
    "q": "Why do vehicle ads need so much document detail?",
    "a": "Because Sri Lankan buyers price risk: registered or unregistered, registration book, revenue licence, leasing or finance outstanding, previous owners and mileage. An ad that answers these gets serious calls; one that hides them gets suspicion and low offers."
  },
  {
    "q": "How do we avoid scams on ikman?",
    "a": "Meet in public or at your premises, verify identity and documents against each other, confirm bank transfers in your own account rather than from a slip or screenshot, and refuse overpayment, rushed deposits and third-party couriers. Never release a vehicle against uncleared funds."
  },
  {
    "q": "Can ikman run alongside Daraz and Facebook?",
    "a": "Yes. ikman for local, used and high-value stock, Facebook for community reach, Daraz where a checkout and delivery network genuinely help."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "3 languages",
    "label": "Sinhala, Tamil, English"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "City first",
    "label": "Colombo to Jaffna"
  },
  {
    "icon": "fa-solid fa-handshake",
    "value": "WhatsApp",
    "label": "Where buyers continue"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Documents",
    "label": "Book, licence, leasing"
  }
];

const heroChecks = [
  "Ads in the language mix your city reads, with model, year, city and rupee price where filters and eyes land",
  "Registration book, leasing status and faults stated early, so calls arrive serious",
  "Promotions only behind listings already earning enquiries"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-cart-shopping",
    "title": "Waiting for a checkout",
    "body": "ikman introduces people; it does not generally take payment, hold escrow or deliver the three-wheeler."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "One language for a trilingual island",
    "body": "English-only ads in markets searching in Sinhala or Tamil, or the reverse in Colombo vehicles."
  },
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Colombo listed, stock in Anuradhapura",
    "body": "City gamed for views, enquiries lost when the real journey emerges."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Vehicles with no book in the ad",
    "body": "Registration, revenue licence and leasing unmentioned — the buyer's first risk questions unanswered."
  },
  {
    "icon": "fa-solid fa-eye-slash",
    "title": "Mileage and owners left vague",
    "body": "Genuine mileage claims with no service records, accident history or owner count to back them."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Rupee prices from another district",
    "body": "Colombo asking prices pasted onto upcountry stock in a market that knows the difference."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "WhatsApp answered tomorrow",
    "body": "Buyers message several yards at once; the first clear answer gets the inspection."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Slips and screenshots trusted",
    "body": "Fake transfer proof, overpayment and deposit tricks accepted under time pressure."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Property ads with no deed talk",
    "body": "Houses and land listed without deed type, approvals or clear extent in perches."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Sold stock still advertised",
    "body": "Bait vehicles and stale ads teaching buyers to skip your name."
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Bumping weak ads",
    "body": "Promotion spend amplifying dark photos and missing documents."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Views mistaken for demand",
    "body": "No record of calls, inspections or sales to steer next month's budget."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "ikman Account Management",
    "body": "Profile, categories, posting rhythm and enquiry standards for yards, shops and agents.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Trilingual Listing Writing",
    "body": "Sinhala, Tamil and English used where each earns its place, documents and price plain."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "ikman Search and Categories",
    "body": "Model terms, local language, correct attributes and city accuracy.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions With Discipline",
    "body": "Bump Ups and Top Ads tested by category, judged on calls in rupees.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-shield-halved",
    "title": "Trust and Document Routines",
    "body": "Book, licence, leasing, deed and payment checks built into selling."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Condition Photography",
    "body": "Vehicles, homes and electronics shot to the standard buyers inspect at.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Enquiry-to-Handover Work",
    "body": "WhatsApp scripts, pricing room agreed, inspections actually booked.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Beyond ikman",
    "body": "Daraz Sri Lanka or Facebook added where the stock suits a checkout or a community.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "City-Level Research",
    "items": [
      "Live ikman ads in your cities checked for price, condition and time listed",
      "Search terms across Sinhala, Tamil and English model names",
      "Category, city and attribute placement decided first"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "The Ad Itself",
    "items": [
      "Make, model, year and city in the title",
      "Condition, mileage, book, licence and leasing stated",
      "Rupee price, negotiable or not, finance options explained",
      "Viewing place and hours that feel safe"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Account Order",
    "items": [
      "One ad per vehicle or item, sold stock down same day",
      "Yard, shop or agent profile complete and consistent",
      "Recurring stock separated from one-offs",
      "Photos and prices coherent account-wide"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Improving Live Ads",
    "items": [
      "Views, calls, WhatsApps and inspections per listing",
      "First photo and title reworked where calls lag",
      "Price steps by stock age and season",
      "Stale ads refreshed or retired on a cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Posting calendar by category and city",
    "Sold and duplicate ads cleaned out",
    "Rupee pricing checked against live local listings"
  ],
  [
    "Call and WhatsApp standards the team can keep",
    "Inspection, payment and transfer coordination",
    "Scam checks on slips, deposits and couriers"
  ],
  [
    "Promotion budgets maintained per category",
    "Reporting in calls, inspections and sales",
    "Weekly fixes ordered by money at stake"
  ]
];

const organicLists: string[][] = [
  [
    "Keywords in the languages your buyers use",
    "Model, year and trim in the title",
    "Attributes completed so filters surface you"
  ],
  [
    "City and area accuracy above vanity reach",
    "First photograph chosen for the results page",
    "Freshness without duplicate ads"
  ],
  [
    "Price position against comparable local stock",
    "Seasonal stock ready before Avurudu and Christmas",
    "Competitors watched yard by yard"
  ]
];

const paidLists: string[][] = [
  [
    "Bump Ups tested on ads already drawing calls",
    "Top Ad spend for margin and clean documents",
    "Colombo and outstation budgets kept apart"
  ],
  [
    "Timing around Avurudu, school terms and bonuses",
    "Photos and copy refreshed before promotion",
    "Vehicles and property budgeted apart from small items"
  ],
  [
    "Cost per genuine call, never per view",
    "Spend balanced across ikman, Facebook and Daraz",
    "Quick stops when enquiries do not follow"
  ]
];

const healthLists: string[][] = [
  [
    "Moderation and rejected ads monitored",
    "Stale, duplicate and sold listings removed",
    "Call and WhatsApp response times tracked"
  ],
  [
    "Scam attempts logged and staff briefed",
    "Stock age and rupee price drift by category",
    "Document and photo completeness checks"
  ],
  [
    "Category and prohibited-item rules respected",
    "Sri Lankan seasonal calendar in the plan",
    "A weekly exception list with owners"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-specification.webp",
    "alt": "A smartphone, mouse, stylus and earbuds laid out on a desk",
    "title": "Phones with battery health"
  },
  {
    "img": "/images/aut-catalog.webp",
    "alt": "A silver vintage car parked in a warehouse lined with shelving",
    "title": "Cars and three-wheelers"
  },
  {
    "img": "/images/fur-hero.webp",
    "alt": "A calm living room with a light sofa, shelving and garden windows",
    "title": "Houses, annexes and land"
  },
  {
    "img": "/images/ebay-hero.webp",
    "alt": "Rails of assorted clothing in a resale store",
    "title": "Furniture with dimensions"
  },
  {
    "img": "/images/ind-channel-store.webp",
    "alt": "A seller packing parcels at a desk with a laptop and boxes",
    "title": "The yard or shop itself"
  },
  {
    "img": "/images/dub-commerce-mobile.webp",
    "alt": "A smartphone and paper shopping bag on a teal background",
    "title": "WhatsApp-first enquiries"
  },
  {
    "img": "/images/daraz-tile-store.webp",
    "alt": "A seller reviewing headphone product designs on a desktop monitor",
    "title": "Books, keys and accessories"
  },
  {
    "img": "/images/ind-journey-deliver.webp",
    "alt": "A courier handing parcels to a customer at her front door",
    "title": "Collection and transport"
  }
];

const creativeLists: string[][] = [
  [
    "The actual vehicle or home, never a brochure shot",
    "Odometer, plates, registration book and service records",
    "Dents, interior wear and tyres close up",
    "Room by room, deed and extent for property"
  ],
  [
    "Daylight and a consistent first frame",
    "Walk-around clips for vehicles and houses",
    "Documents and included extras in one shot",
    "No filters making condition younger"
  ]
];

const journeyLabels = [
  "Search your city",
  "Call or WhatsApp",
  "Inspect in person",
  "Pay and transfer"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Rupee Price, Anchored",
    "items": [
      "Checked against live ads in the same district",
      "Negotiating room decided before posting",
      "Leasing, transfer and delivery costs explained"
    ]
  },
  {
    "title": "Proof Up Front",
    "items": [
      "Book, licence and history in the ad",
      "Faults photographed, not discovered",
      "Exact area, so the trip can be planned"
    ]
  },
  {
    "title": "The Conversation",
    "items": [
      "Fast replies in the buyer's language where possible",
      "No deposits demanded before inspection",
      "Inspection times working people can keep"
    ]
  },
  {
    "title": "A Trusted Local Name",
    "items": [
      "A yard or shop profile buyers recognise",
      "Fresh stock on a predictable rhythm",
      "Straight deals that bring families back"
    ]
  }
];

const campaignTimeline = [
  "Stock up",
  "Photograph",
  "List early",
  "Season peak",
  "Clearance",
  "Count the calls"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Sri Lanka's Selling Year",
    "items": [
      "Avurudu upgrades and travel, Vesak, school terms, Christmas and year-end bonuses",
      "Effort matched to city and category, not a national average",
      "Colombo, Kandy, Galle, Kurunegala and Jaffna treated distinctly"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Seasonal Pricing",
    "items": [
      "Steps by stock age rather than blanket cuts",
      "Bundles: transfer, insurance guidance, accessories, delivery",
      "Live local ads checked before each move"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Visibility in Season",
    "items": [
      "Promotions scaled only where calls already happen",
      "Copy and photos refreshed before the rush",
      "Evening and weekend enquiry cover staffed"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Afterwards",
    "items": [
      "Calls, inspections and sales counted",
      "Categories that earned their spend kept",
      "Lessons into next season's stock plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Review the Account",
    "body": "Live ads, languages, documents, photos, rupee pricing and reply times against local rivals."
  },
  {
    "num": "02",
    "title": "Price the City",
    "body": "What the same car, phone or annexe asks and achieves where you sell."
  },
  {
    "num": "03",
    "title": "Plan the Seasons",
    "body": "Stock and effort around Avurudu, terms and Christmas, with owners named."
  },
  {
    "num": "04",
    "title": "Repair the Ads",
    "body": "Photos, books and deeds, trilingual titles and WhatsApp routines first."
  },
  {
    "num": "05",
    "title": "Promote the Proven",
    "body": "Bump Ups and Top Ads behind listings already drawing calls."
  },
  {
    "num": "06",
    "title": "Monitor, Then Widen",
    "body": "Scams, stock age and enquiries weekly; new cities or Daraz when ready."
  }
];

const fitRows = [
  {
    "goal": "Turn vehicle stock faster",
    "fit": "Book, mileage and walk-arounds in every ad."
  },
  {
    "goal": "Sell three-wheelers locally",
    "fit": "Documents, condition and finance clarity."
  },
  {
    "goal": "Stop wasting promotions",
    "fit": "Paid position only behind proven listings."
  },
  {
    "goal": "Cut slip and deposit scams",
    "fit": "Payment and meeting routines for all staff."
  },
  {
    "goal": "Move property or rentals",
    "fit": "Deed, perches, approvals and real rooms."
  },
  {
    "goal": "Run a phone shop on ikman",
    "fit": "Battery health, repairs and live rupee prices."
  },
  {
    "goal": "Clear stock before Avurudu",
    "fit": "Early price steps and fresh photography."
  },
  {
    "goal": "Add Daraz or Facebook",
    "fit": "Shipped and social stock in their own channels."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Cities, Not Averages",
    "body": "Jaffna is not Kandy and neither is Colombo. Stock, language and price are set where you sell."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Three Languages Considered",
    "body": "Sinhala, Tamil and English used deliberately by city and category, not translated by habit."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Documents in the Ad",
    "body": "Registration book, revenue licence, leasing, deeds: first questions answered before the call."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Honest About Classifieds",
    "body": "No general escrow or delivery. We build the inspection and payment routines that replace them."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "WhatsApp Speed",
    "body": "Enquiries answered while the buyer is still comparing yards."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Calls, Not Views",
    "body": "Calls, inspections and completed sales drive the budget."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Rupees You Can Audit",
    "body": "Promotions measured against handovers, category by category."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Channels in Their Place",
    "body": "ikman for inspectable stock, Daraz and Facebook where they help."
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
    "name": "Illustrative: a vehicle yard",
    "sub": "ikman.lk — cars and three-wheelers",
    "img": "/images/aut-hero.webp",
    "alt": "A mechanic inspecting a car engine with the bonnet open in a workshop",
    "gallery": "Vehicle listings",
    "challenge": "Good stock, ads with no book, vague mileage and leasing left for the phone call.",
    "services": "Listing rebuild, documents and WhatsApp standards.",
    "strategy": "Walk-around photos, registration and finance status stated, exact area and hours, replies within the hour.",
    "result": "The realistic aim: serious inspections instead of repeated questions. Illustrative, not a client claim.",
    "metrics": [
      {
        "value": "Shown",
        "label": "Book and licence"
      },
      {
        "value": "Exact",
        "label": "City and area"
      },
      {
        "value": "Booked",
        "label": "Inspections, not chats"
      }
    ]
  },
  {
    "name": "Illustrative: a property agent",
    "sub": "ikman.lk — houses and land",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones, a smartphone and a smartwatch beside a closed laptop",
    "gallery": "Property listings",
    "challenge": "Beautiful fronts, no deed type, extent in perches unclear, rooms photographed at night.",
    "services": "Document-led listings and daylight photography.",
    "strategy": "Deed and approvals stated, room-by-room photos, access road and utilities explained.",
    "result": "Fewer wasted visits and better-qualified buyers is the honest goal. Illustrative only.",
    "metrics": [
      {
        "value": "Clear",
        "label": "Deed and perches"
      },
      {
        "value": "Daylight",
        "label": "Every room"
      },
      {
        "value": "Qualified",
        "label": "Before the visit"
      }
    ]
  },
  {
    "name": "Illustrative: a Colombo phone shop",
    "sub": "ikman.lk — phones and electronics",
    "img": "/images/fur-acquisition.webp",
    "alt": "A styled living room with a beige sofa, armchairs and framed artwork",
    "gallery": "Device listings",
    "challenge": "Promotions on everything, battery health hidden, haggling because nothing was evidenced.",
    "services": "Condition detail and promotion discipline.",
    "strategy": "Battery, repairs and accessories in each ad, paid position only on models earning calls.",
    "result": "Spend concentrated where enquiries already happen. Illustrative, no invented figures.",
    "metrics": [
      {
        "value": "Stated",
        "label": "Battery and repairs"
      },
      {
        "value": "Proven",
        "label": "Ads get budget"
      },
      {
        "value": "Calmer",
        "label": "Negotiation in store"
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
              <h1>ikman.lk Seller Management in Three Languages</h1>
              <p className="lead">ikman.lk is Sri Lanka's default noticeboard: cars and three-wheelers, houses and annexes, phones, jobs, furniture and services from Colombo to Jaffna, browsed in Sinhala, Tamil and English. It is classifieds in the true sense — the site makes the introduction, and inspection, payment and transfer happen between people. We run ikman as that kind of market: trilingual where it counts, priced in rupees against the same city, and careful with documents and deposits. The island is small enough that reputation travels: a yard in Kurunegala that wastes buyers' journeys hears about it, and so does a landlord in Kandy whose annexe photographs were taken five years ago.</p>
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
            <h2>Where ikman sellers lose the enquiry</h2>
            <p className="lead">Your rival on ikman is the same Alto or Wagon R listed in Nugegoda with the book photographed and a seller who answers WhatsApp. Distance, documents and language decide most enquiries before price is even discussed, which is why national averages are useless here and city-level work is not.</p>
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
            <h2>What we do for ikman.lk sellers</h2>
            <p className="lead">Eight services for a trilingual classifieds market — language, city and documents before any paid promotion.</p>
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
          <p className="ikm-closing">Retail goods that ship well may also suit Daraz; see <Link href="/platforms/">all platforms we support</Link> for the Sri Lankan picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ikm-page">
        <div className="container">
          <div className="ikm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Running an ikman account without the drift</h2>
            <p className="lead">Fresh ads, sold vehicles taken down, and calls and WhatsApp messages answered in the buyer's language where we can.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ikm-closing">The same discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to ikman cities, calls and WhatsApp.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ikm-page">
        <div className="container">
          <div className="ikm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Ads that answer Sri Lankan buyers first</h2>
            <p className="lead">A good ikman ad settles the questions every Sri Lankan buyer asks: registered or unregistered, book in hand, leasing, mileage, where exactly. For property that means deed type, extent in perches, access road and utilities; for vehicles, book, licence, leasing and owners; for phones, battery and repair history.</p>
          </div>
          <div className="ikm-ops-grid">
            {catalogCards.map((c) => (
              <article className="ikm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ikm-closing">City, registration book, leasing status and what the rupee price includes should be in the ad, not extracted over three phone calls.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ikm-page">
        <div className="container">
          <div className="ikm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Found on ikman: search, city and category</h2>
            <p className="lead">Search here is part English model names, part Sinhala and Tamil, part city filter. Titles and categories have to serve all three.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ikm-closing">ikman search is its own discipline. For Google and your website, see our <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ikm-page">
        <div className="container">
          <div className="ikm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Bump Ups and Top Ads, used sparingly</h2>
            <p className="lead">Bump Ups, Top Ads and similar promotions buy position in a crowded category. They cannot buy a missing registration book. In a category with hundreds of similar cars, position helps a complete ad and exposes an incomplete one to more sceptical buyers, faster.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ikm-closing">Bump Ups are a small part of paid media; the wider method is on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ikm-page">
        <div className="container">
          <div className="ikm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Photography for cars, three-wheelers and homes</h2>
            <p className="lead">Odometer, book, chassis, room by room for a house: photographs are how a stranger decides you are real.</p>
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
          <p className="ikm-closing">Photography and content standards are set out on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ikm-page ikm-navy">
        <div className="container">
          <div className="ikm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>WhatsApp enquiry to a safe handover</h2>
            <p className="lead">No checkout to optimise, so the work is the conversation, the inspection, the bank transfer checked properly and the transfer papers. Cash, bank transfer and leasing all appear in the same week, and each needs its own checks, paperwork and patience from the person answering the phone.</p>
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
          <p className="ikm-closing ikm-closing-navy">Hiding documents invites low offers. A photographed book and an honest fault list bring buyers who are ready to pay fairly.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ikm-page">
        <div className="container">
          <div className="ikm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Trust, moderation and account standing</h2>
            <p className="lead">Moderation, rejected ads, duplicates and scam attempts watched weekly, because standing is a seller's real asset here.</p>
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
            <h2>Avurudu to Christmas: Sri Lanka’s selling year</h2>
            <p className="lead">Avurudu in April, Vesak, school terms, Christmas and year-end bonuses move Sri Lankan demand in waves worth planning for. Vehicle demand, rentals near schools and universities, and festival spending do not peak together, so the calendar is built by category and city.</p>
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
          <p className="ikm-closing">Avurudu and Christmas reward ads listed early and inspections staffed properly, not promotions bought in a panic.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ikm-page">
        <div className="container">
          <div className="ikm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our way of working on ikman</h2>
            <p className="lead">We start from your live ads and the sellers above you in Colombo, Kandy or Galle — not from a template. You keep the audit, including the competitor ads we measured you against and the document gaps we found, whether or not we run the account.</p>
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
          <p className="ikm-closing">Promoting an ad without documents or dimensions simply reaches more sceptics. Repair the listing first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ikm-page">
        <div className="container">
          <div className="ikm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>ikman help by what you need to move</h2>
            <p className="lead">A Kurunegala vehicle yard, a Jaffna landlord and a Colombo phone shop need different ikman work.</p>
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
            <h2>Why Sri Lankan sellers use us</h2>
            <p className="lead">Three languages considered, rupees checked locally, documents respected and results counted in calls and sales.</p>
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
            <h2>ikman scenarios, clearly illustrative</h2>
            <p className="lead">Illustrative scenarios, labelled as such, showing the work rather than promising numbers nobody can guarantee.</p>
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
            <h2>Selling on ikman.lk: your questions</h2>
            <p className="lead">Eight questions that come up in most ikman conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ikm-page final-cta-blue ikm-cta">
        <div className="container">
          <h2>Have your ikman ads reviewed</h2>
          <p className="lead">Send us your ikman account and stock. We will review language, documents, photos and rupee pricing city by city and tell you the first two fixes. If another channel should carry part of the stock — Daraz for shipped retail, Facebook for a local community — we will say that in the same review.</p>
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
