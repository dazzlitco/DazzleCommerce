import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Kaidee Seller Management Agency | Thailand Classifieds That Convert",
  description: "Sell on Kaidee in Thailand: Thai-language classifieds for cars, motorbikes, property and machinery, baht pricing, LINE enquiries and safe handovers.",
  alternates: { canonical: "https://dazzlecommerce.com/kaidee-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/kaidee-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Kaidee Seller Management Agency | Thailand Classifieds That Convert",
    description: "Sell on Kaidee in Thailand: Thai-language classifieds for cars, motorbikes, property and machinery, baht pricing, LINE enquiries and safe handovers.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kaidee Seller Management Agency | Thailand Classifieds That Convert",
    description: "Sell on Kaidee in Thailand: Thai-language classifieds for cars, motorbikes, property and machinery, baht pricing, LINE enquiries and safe handovers.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do I sell on Kaidee?",
    "a": "Register with a Thai mobile number, choose the category — vehicles, property, phones, machinery, amulets, jobs and more — and post a ประกาศ with real photos, condition in Thai, your province and district, and a price in baht. Buyers message in the app, move to LINE or phone, then inspect and pay you directly in most categories."
  },
  {
    "q": "What are Kaidee seller fees?",
    "a": "Basic posting has generally been free or inexpensive within limits, with paid ดันประกาศ pushes, featured positions and business packages varying by category. There is no single commission rate, so we measure any spend against genuine calls and completed handovers."
  },
  {
    "q": "Who is eligible to sell on Kaidee?",
    "a": "Individuals and Thai businesses alike — car tents (เต็นท์รถ), phone shops, machinery yards, agents and landlords. Verification, a real location and stock you actually hold matter more than company size. Overseas sellers without Thai presence, stock or a Thai-speaking contact will struggle, and we will say so."
  },
  {
    "q": "Does Kaidee handle payment and delivery?",
    "a": "Not as a general rule. It is classifieds: inspection, PromptPay, transfer or cash, and transport are arranged between buyer and seller, though features vary by category over time. We confirm what applies to yours and build safe routines for the rest."
  },
  {
    "q": "What sells well on Kaidee?",
    "a": "Used cars and pickups, motorbikes, phones, property and land, agricultural and industrial machinery, amulets and collectibles, furniture, jobs and local services. If it needs inspecting or collecting, Kaidee fits; small shipped goods usually also belong on Shopee or Lazada Thailand."
  },
  {
    "q": "Must listings be in Thai?",
    "a": "Effectively, yes. Buyers search in Thai script mixed with English model names — โตโยต้า รีโว่, ไอโฟน, รถไถ — and filter by province. English-only ads are decoration. We write Thai titles with the model terms buyers actually use."
  },
  {
    "q": "How do we avoid Kaidee scams?",
    "a": "Meet in public or at your premises, check the เล่มทะเบียน and ID against each other, confirm PromptPay in your own banking app rather than from a slip image, and refuse overpayment, rushed deposits and couriers sent by strangers. For vehicles, agree the transfer process at the ขนส่ง in advance."
  },
  {
    "q": "Can Kaidee run beside Shopee and Facebook?",
    "a": "Yes, and in Thailand it usually should: Kaidee for inspectable and local stock, Facebook groups and Marketplace for community reach, Shopee or Lazada for shipped goods."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "ขายดี",
    "label": "Thai classifieds, Thai script"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "77 provinces",
    "label": "Distance decides the click"
  },
  {
    "icon": "fa-solid fa-handshake",
    "value": "LINE",
    "label": "Where deals get discussed"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "In person",
    "label": "Inspect, then PromptPay"
  }
];

const heroChecks = [
  "ประกาศ in Thai with model, year, province and baht price up front — the way buyers filter before they read",
  "เล่มทะเบียน, service history and faults shown early, so enquiries arrive qualified",
  "Paid pushes only on listings already drawing calls, judged per province"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-cart-shopping",
    "title": "Treating Kaidee like Shopee",
    "body": "Waiting for orders, escrow and couriers from a platform whose job is to introduce a buyer in your province."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "English titles in a Thai search box",
    "body": "Catalogue copy while buyers type รถมือสอง, ไอโฟน and the name of their amphoe."
  },
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Bangkok listed, stock in Buriram",
    "body": "Location gamed for views, then every enquiry dies when the real distance emerges."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "A pickup with no papers in the ad",
    "body": "เล่มทะเบียน, ownership, finance status and transfer readiness unmentioned — the deal's whole foundation missing."
  },
  {
    "icon": "fa-solid fa-eye-slash",
    "title": "Mileage and history left vague",
    "body": "ไมล์, accidents, LPG conversion, engine work: asked in the first LINE message, absent from the listing."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Baht prices from another province",
    "body": "Bangkok asking prices pasted onto Isan stock, or the reverse, with no check of live local ads."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow LINE replies",
    "body": "Buyers message several tents at once. Silence until tomorrow is a decision to lose."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Slip images accepted as payment",
    "body": "Fake transfer slips, overpayment tricks and deposits from people who never come to look."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Amulets and machinery photographed casually",
    "body": "Categories where edge detail, serial plates and working condition are the entire value, shot like furniture."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Sold vehicles still advertised",
    "body": "Bait stock and stale ads teaching buyers your tent wastes their drive."
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Pushing weak ประกาศ",
    "body": "ดันประกาศ spend amplifying one dark photo and an unanswered papers question."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Views reported as success",
    "body": "No count of calls, visits or transfers, so the budget repeats last month's mistakes."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Kaidee Account Management",
    "body": "Profile, categories, posting rhythm and message standards for tents, shops and agents.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Thai Listing Writing",
    "body": "ประกาศ in natural Thai with condition, documents, province and baht price plain."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Kaidee Search and Filters",
    "body": "Thai keywords, model terms, correct attributes and honest freshness.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "ดันประกาศ and Featured Ads",
    "body": "Paid position tested by category and province, stopped when calls do not follow.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-shield-halved",
    "title": "Trust and Transfer Routines",
    "body": "ID, เล่มทะเบียน, PromptPay and ขนส่ง transfer checks written into your process."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Condition Photography",
    "body": "Vehicles, machinery, amulets and property shot to the standard each category expects.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Chat-to-Handover Work",
    "body": "LINE reply scripts, pricing room agreed in advance, visits actually booked.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Beyond Classifieds",
    "body": "Shopee, Lazada Thailand or Facebook added where the stock suits them.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Province-Level Research",
    "items": [
      "Live Kaidee ads in your provinces checked for price, condition and time listed",
      "Thai search terms, model nicknames and abbreviations mapped",
      "Category and attribute placement decided before posting"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "The ประกาศ",
    "items": [
      "Brand, model, year and province in the title",
      "Condition, mileage, documents and finance status in Thai",
      "Baht price, ต่อรองได้ or not, delivery or collection stated",
      "Viewing place and hours that feel safe and real"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Account Order",
    "items": [
      "One ad per vehicle or item, sold stock removed same day",
      "Tent, shop or agent profile completed and consistent",
      "Recurring stock separated from one-offs",
      "Photos and prices coherent across the account"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Sharpening Live Ads",
    "items": [
      "Views, chats, calls and visits per listing",
      "First photo and title reworked where calls lag views",
      "Price steps by stock age and season",
      "Stale ads refreshed or retired on a cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Posting calendar by category and province",
    "Sold and duplicate ประกาศ cleaned out",
    "Baht pricing checked against live local ads"
  ],
  [
    "In-app and LINE response standards the team can keep",
    "Visit, inspection and transfer coordination",
    "Scam checks on slips, deposits and couriers"
  ],
  [
    "Paid-push budgets maintained per category",
    "Reporting in calls, visits and handovers",
    "Weekly fixes ordered by revenue at stake"
  ]
];

const organicLists: string[][] = [
  [
    "Thai keyword research, script and model English together",
    "Year, trim and key specification in the title",
    "Attributes completed so filters surface you"
  ],
  [
    "Province and district accuracy above all",
    "First photo chosen for the results page, not the album",
    "Freshness without duplicate ads"
  ],
  [
    "Price position against comparable provincial stock",
    "Seasonal listings ready before Songkran and harvest",
    "Local competitors watched tent by tent"
  ]
];

const paidLists: string[][] = [
  [
    "ดันประกาศ tested on ads already earning calls",
    "Featured spend reserved for margin and clean papers",
    "Bangkok and upcountry budgets kept apart"
  ],
  [
    "Timing around Songkran, school terms and harvest cash",
    "Photos and Thai copy refreshed before any push",
    "Vehicles and land budgeted apart from everyday items"
  ],
  [
    "Cost per genuine call, never per view",
    "Spend balanced across Kaidee, Facebook and Shopee",
    "Quick stops when enquiries do not follow"
  ]
];

const healthLists: string[][] = [
  [
    "Warnings and rejected ประกาศ monitored",
    "Stale, duplicate and sold ads removed",
    "Response times on app and LINE tracked"
  ],
  [
    "Scam attempts logged, patterns briefed to staff",
    "Stock age and baht price drift by category",
    "Document and photo completeness checks"
  ],
  [
    "Prohibited-item and category rules respected",
    "Thai seasonal calendar in the plan",
    "A weekly exception list with owners"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aut-acquisition.webp",
    "alt": "A young mechanic working on a car engine in a workshop",
    "title": "Phones with battery health"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "Headphones, speakers and small audio devices on light wooden shelves",
    "title": "Pickups and เต็นท์รถ stock"
  },
  {
    "img": "/images/fur-acquisition.webp",
    "alt": "A styled living room with a beige sofa, armchairs and framed artwork",
    "title": "Homes and shophouse rooms"
  },
  {
    "img": "/images/daraz-tile-main.webp",
    "alt": "Five pairs of eyeglasses arranged on a lit circular display",
    "title": "Amulets and collectibles"
  },
  {
    "img": "/images/ebay-case-kitchenary.webp",
    "alt": "Stainless steel cooking pots with glass lids on a dark counter",
    "title": "Machinery at work"
  },
  {
    "img": "/images/ind-journey-deliver.webp",
    "alt": "A courier handing parcels to a customer at her front door",
    "title": "LINE-first enquiries"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded neutral clothing stacked inside an open cardboard box",
    "title": "Accessories and documents"
  },
  {
    "img": "/images/aut-conversion.webp",
    "alt": "A close-up of a drilled car brake disc and calliper",
    "title": "Collection and transport"
  }
];

const creativeLists: string[][] = [
  [
    "The actual vehicle or item, never a brochure image",
    "Odometer, plates, เล่มทะเบียน and service book",
    "Dents, rust, tyres and interior wear close up",
    "Serial plates and working shots for machinery"
  ],
  [
    "Daylight and a consistent first frame per category",
    "Walk-around clips for cars, land and tractors",
    "Documents and included extras in one honest shot",
    "No filters making paint or condition younger"
  ]
];

const journeyLabels = [
  "Search your province",
  "Chat on LINE",
  "Drive to inspect",
  "PromptPay and transfer"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Baht Price, Anchored",
    "items": [
      "Checked against live ads in the same region",
      "Negotiating room decided before posting",
      "Transfer, delivery and finance costs explained"
    ]
  },
  {
    "title": "Proof Up Front",
    "items": [
      "Papers, mileage and history in the ad",
      "Faults photographed rather than discovered",
      "Exact district, so the drive can be planned"
    ]
  },
  {
    "title": "The LINE Conversation",
    "items": [
      "Fast Thai replies with documents ready to send",
      "No deposits demanded before inspection",
      "Viewing times that suit working buyers"
    ]
  },
  {
    "title": "A Name in the Province",
    "items": [
      "A tent or shop profile buyers recognise",
      "Fresh stock on a predictable rhythm",
      "Straight deals that bring the family back"
    ]
  }
];

const campaignTimeline = [
  "Stock up",
  "Photograph",
  "List ahead",
  "Season peak",
  "Clearance",
  "Count the calls"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Thailand's Selling Year",
    "items": [
      "Songkran travel and vehicles, school terms, planting and harvest machinery, year-end bonuses",
      "Effort matched to provincial cash flow, not Bangkok's calendar alone",
      "Isan, North, South and capital treated as distinct markets"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Seasonal Pricing",
    "items": [
      "Steps by stock age rather than blanket discounts",
      "Bundles: insurance, transfer, accessories, delivery",
      "Live local ads checked before each move"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Visibility in Season",
    "items": [
      "Pushes scaled only where calls already happen",
      "Thai copy and photos refreshed before the rush",
      "Evening and weekend reply cover staffed"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Afterwards",
    "items": [
      "Calls, visits and transfers counted",
      "Categories that earned their spend kept",
      "Lessons fed into next season's stock"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Look at the Account",
    "body": "Live ประกาศ, Thai copy, papers, photos, baht pricing and reply times against provincial rivals."
  },
  {
    "num": "02",
    "title": "Price the Province",
    "body": "What the same pickup, phone or tractor asks and achieves where you actually sell."
  },
  {
    "num": "03",
    "title": "Map the Seasons",
    "body": "Stock and effort planned around Songkran, terms and harvest, with named owners."
  },
  {
    "num": "04",
    "title": "Repair the Listings",
    "body": "Photos, documents, Thai titles and LINE routines before paid position."
  },
  {
    "num": "05",
    "title": "Push the Proven",
    "body": "ดันประกาศ on ads already drawing calls, timed to demand."
  },
  {
    "num": "06",
    "title": "Monitor, Then Widen",
    "body": "Scams, stock age and calls weekly; new provinces or channels when ready."
  }
];

const fitRows = [
  {
    "goal": "Turn tent stock faster",
    "fit": "เล่มทะเบียน, mileage and walk-arounds in every vehicle ad."
  },
  {
    "goal": "Sell machinery upcountry",
    "fit": "Working-condition proof and provincial pricing."
  },
  {
    "goal": "Stop wasting paid pushes",
    "fit": "ดันประกาศ only behind proven listings."
  },
  {
    "goal": "Reduce slip and deposit scams",
    "fit": "PromptPay and meeting routines for all staff."
  },
  {
    "goal": "Move property or land",
    "fit": "โฉนด status, real boundaries and clear terms."
  },
  {
    "goal": "Run a phone shop on Kaidee",
    "fit": "Battery health, repair history, live baht prices."
  },
  {
    "goal": "Clear stock before Songkran",
    "fit": "Early price steps and fresh photography."
  },
  {
    "goal": "Add Shopee or Facebook",
    "fit": "Shipped and social stock given their own channels."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Provinces, Not Averages",
    "body": "Khon Kaen is not Chiang Mai with different weather. Pricing, stock and timing are set where you sell."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Thai as Buyers Type It",
    "body": "Thai script, model nicknames and abbreviations, written by people who know how the search box is used."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Papers in the Ad",
    "body": "เล่มทะเบียน, โฉนด, service history: the first questions, answered before the chat starts."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Honest About Classifieds",
    "body": "No general checkout or escrow. We build the inspection and payment routines that replace them."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "LINE Speed",
    "body": "Enquiries answered in Thai while the buyer is still comparing tents."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Calls, Not Views",
    "body": "Chats, calls, visits and transfers drive the budget. Views are background noise."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Baht You Can Audit",
    "body": "Paid pushes measured against handovers, category by category."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Channels in Their Place",
    "body": "Kaidee for inspectable stock, Shopee and Facebook where they genuinely help."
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
    "name": "Illustrative: a used-car tent",
    "sub": "Kaidee — pickups and family cars",
    "img": "/images/elc-acquisition.webp",
    "alt": "A customer in a blue jacket browsing glass counters in an electronics store",
    "gallery": "Vehicle listings",
    "challenge": "Strong stock, ads with no เล่มทะเบียน, vague mileage and a location buyers could not trust.",
    "services": "Listing rebuild, documents and LINE standards.",
    "strategy": "Walk-around photos, papers and finance status stated, district and hours clear, replies within the hour.",
    "result": "The realistic prize: qualified drives to the tent instead of repeated questions. Illustrative, not a client claim.",
    "metrics": [
      {
        "value": "Shown",
        "label": "Papers and mileage"
      },
      {
        "value": "Exact",
        "label": "Province and district"
      },
      {
        "value": "Booked",
        "label": "Visits, not just chats"
      }
    ]
  },
  {
    "name": "Illustrative: a machinery yard",
    "sub": "Kaidee — tractors and equipment",
    "img": "/images/fur-merchandising.webp",
    "alt": "A bright living room with sculptural white sofas and armchairs",
    "gallery": "Machinery listings",
    "challenge": "Tractors photographed parked and dusty, hours unstated, listed after planting had already started.",
    "services": "Working-condition content and seasonal timing.",
    "strategy": "Engine-running clips, serial plates, hours and service notes, stock listed before the season.",
    "result": "Machinery sold on proof and timing rather than hope. Illustrative scenario only.",
    "metrics": [
      {
        "value": "Running",
        "label": "Engines on camera"
      },
      {
        "value": "Early",
        "label": "Before planting"
      },
      {
        "value": "Local",
        "label": "Provincial pricing"
      }
    ]
  },
  {
    "name": "Illustrative: a Bangkok phone shop",
    "sub": "Kaidee — phones and gadgets",
    "img": "/images/aut-fitment.webp",
    "alt": "A blue performance car engine with chrome air filter and braided hoses",
    "gallery": "Device listings",
    "challenge": "Paid pushes on everything, battery health hidden, haggling because nothing was evidenced.",
    "services": "Condition detail and paid-spend discipline.",
    "strategy": "Battery, repairs and accessories in each ประกาศ, pushes only on models earning calls.",
    "result": "Spend concentrated where calls already happen. Illustrative, no invented figures.",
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
    <div className="kai-card-head">
      <span className="kai-tile kai-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="kai-list-card">
      <div className="kai-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function KaideeSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero kai-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-location-dot">Kaidee Seller Management</Pill>
              <h1>Kaidee Seller Management, Province by Province</h1>
              <p className="lead">Kaidee (ขายดี) is where Thailand buys the things it wants to inspect first: a used pickup in Khon Kaen, a Honda Wave for the ride to work, a tractor before planting, a พระเครื่อง amulet, a shophouse in Hat Yai. Its vehicle and property sections sit beside a general classifieds market that still runs on Thai script, LINE chats and meeting in person. There is no universal checkout to hide behind, so we build listings and routines that earn trust in the open. Upcountry, Kaidee is often where a family finds its pickup, a farmer finds a tractor and a shop finds its next premises, which makes provincial trust worth more than Bangkok polish.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row kai-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kaidee audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="kai-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/shopee-hero.webp"
                  alt="An aerial view of a crowded Asian night market lit by stall lights"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="kai-hero-stats">
                {heroStats.map((s) => (
                  <div className="kai-hero-stat" key={s.label}>
                    <span className="kai-hero-stat-icon">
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
      <section className="section kai-page">
        <div className="container">
          <div className="kai-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>What holds Thai sellers back on Kaidee</h2>
            <p className="lead">On Kaidee your competitor is not a brand. It is the same pickup, two provinces closer, with the เล่มทะเบียน photographed.</p>
          </div>
          <div className="kai-prob-grid">
            {problems.map((pr) => (
              <article className="kai-prob-card" key={pr.title}>
                <span className="kai-tile kai-tile-orange kai-tile-lg">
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
      <section className="section section-soft kai-page">
        <div className="container">
          <div className="kai-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Kaidee service, in plain terms</h2>
            <p className="lead">Eight services shaped around Thai classifieds rather than imported marketplace habits — language, papers and province first, paid pushes last.</p>
          </div>
          <div className="kai-services-grid">
            {services.map((sv) => (
              <article className="kai-service-card" key={sv.num}>
                <p className="kai-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="kai-closing">Shipped goods may suit Shopee or Lazada Thailand better; <Link href="/platforms/">all platforms we support</Link> shows where Kaidee fits.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft kai-page">
        <div className="container">
          <div className="kai-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>ประกาศ kept fresh, messages answered</h2>
            <p className="lead">Fresh ประกาศ, sold stock removed, and LINE and in-app messages answered in Thai while the buyer is still comparing.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="kai-closing">Our <Link href="/ecommerce-management/">eCommerce management</Link> model, run in Thai: ประกาศ, LINE chats, inspections and transfers.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section kai-page">
        <div className="container">
          <div className="kai-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listings that survive a Thai buyer’s questions</h2>
            <p className="lead">A listing here must answer what a Thai buyer will ask anyway: ปีอะไร, ไมล์เท่าไหร่, เอกสารครบไหม, อยู่ที่ไหน. Land needs โฉนด and access explained, machinery needs hours and working proof, and amulets need detail a collector can judge without travelling first.</p>
          </div>
          <div className="kai-ops-grid">
            {catalogCards.map((c) => (
              <article className="kai-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kai-closing">Province, เล่มทะเบียน and what the baht price includes belong in the ad itself. Buyers should not need a phone call to learn the basics.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft kai-page">
        <div className="container">
          <div className="kai-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Search on Kaidee: Thai script, filters, distance</h2>
            <p className="lead">Thai has no spaces between words and buyers mix script, English model names and abbreviations. Titles have to be built for that reality and for the filters.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="kai-closing">Kaidee filters and Google are different systems. Website search is covered on our <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  kai-page">
        <div className="container">
          <div className="kai-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Paid ดันประกาศ without the waste</h2>
            <p className="lead">ดันประกาศ and featured placements buy position, not credibility. We spend on ads whose photos and papers already do their job.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="kai-closing">For paid media beyond ดันประกาศ, see the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft kai-page">
        <div className="container">
          <div className="kai-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Photographing cars, amulets and machinery</h2>
            <p className="lead">From a pickup's chassis plate to an amulet's edge detail, condition photography is category craft, not decoration.</p>
          </div>
          <div className="kai-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="kai-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="kai-bullets-card">
            <div className="kai-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="kai-closing">The full photography and content process is on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section kai-page kai-navy">
        <div className="container">
          <div className="kai-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>LINE chat to a completed handover</h2>
            <p className="lead">The funnel is a chat, a phone call, a drive to see it, PromptPay or cash, and โอนลอย or a proper transfer at the ขนส่ง. Finance, transfer fees and transport are part of the real price, so explaining them early keeps negotiations honest and visits serious.</p>
          </div>
          <div className="kai-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="kai-journey-item">
                <h4 className="kai-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right kai-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kai-conv-grid">
            {conversionCards.map((c) => (
              <article className="kai-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list kai-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="kai-closing kai-closing-navy">A tent that only discounts trains the province to wait. Clean papers and a straight answer on LINE hold price better.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  kai-page">
        <div className="container">
          <div className="kai-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Account health on Kaidee</h2>
            <p className="lead">Warnings, rejected ads, duplicate listings and scam patterns, reviewed weekly so the account keeps its standing.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section kai-page">
        <div className="container">
          <div className="kai-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Songkran, harvest and the Thai demand year</h2>
            <p className="lead">Songkran travel, school terms, planting and harvest, year-end bonuses: Thai demand moves with the seasons and the provinces. Rainy season, planting, harvest income and school terms move categories in different directions, and the plan should know which is which.</p>
          </div>
          <div className="kai-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="kai-timeline-item">
                <h4 className="kai-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right kai-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kai-ops-grid">
            {campaignCards.map((c) => (
              <article className="kai-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kai-closing">Songkran and harvest are fixed dates. Stock, photos and reply cover should be ready before the money moves.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft kai-page">
        <div className="container">
          <div className="kai-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Working with us on Kaidee</h2>
            <p className="lead">We begin with your live ประกาศ and the sellers beating you in the same province, then fix in order of money.</p>
          </div>
          <div className="kai-steps-grid">
            {steps.map((st) => (
              <article className="kai-step-card" key={st.num}>
                <p className="kai-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="kai-closing">Position bought for a listing with one dark photo is money spent advertising the problem. Foundations first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section kai-page">
        <div className="container">
          <div className="kai-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Kaidee help by category and goal</h2>
            <p className="lead">A Bangkok phone shop, an Isan machinery yard and a Chiang Mai landlord are three different jobs. Pick yours.</p>
          </div>
          <div className="kai-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`kai-compare-row${i % 2 === 1 ? " kai-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft kai-page">
        <div className="container">
          <div className="kai-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why Thai sellers keep us on</h2>
            <p className="lead">Thai copy, baht pricing, provincial sense and reporting in calls and handovers — that is the offer.</p>
          </div>
          <div className="kai-why-grid">
            {whyUs.map((w) => (
              <article className="kai-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section kai-page">
        <div className="container">
          <div className="kai-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Kaidee examples, labelled illustrative</h2>
            <p className="lead">Illustrative scenarios based on how these categories trade, clearly labelled and free of invented statistics.</p>
          </div>
          <div className="kai-case-grid">
            {cases.map((c) => (
              <article className="kai-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="kai-case-sub">{c.sub}</p>
                <Image className="kai-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="kai-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="kai-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="kai-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="kai-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="kai-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="kai-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="kai-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row kai-case-btns">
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
      <section className="section kai-page">
        <div className="container">
          <div className="kai-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Questions about selling on Kaidee</h2>
            <p className="lead">Eight questions that come up in most Kaidee conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section kai-page final-cta-blue kai-cta">
        <div className="container">
          <h2>Get your Kaidee listings looked at</h2>
          <p className="lead">Share your Kaidee account and stock. We will review Thai copy, papers, photos and baht pricing against your province and name the first two fixes. Tell us the provinces you can genuinely serve. A smaller honest footprint will outsell a national listing nobody can collect from.</p>
          <div className="btn-row kai-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kaidee audit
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
