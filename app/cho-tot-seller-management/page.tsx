import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Cho Tot Seller Management Agency | Vietnam Classifieds That Convert",
  description: "Sell on Cho Tot (Chợ Tốt) in Vietnam: Vietnamese listings, Xe Tốt and Nhà Tốt categories, đẩy tin boosts, pricing in dong and scam-safe selling.",
  alternates: { canonical: "https://dazzlecommerce.com/cho-tot-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/cho-tot-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Cho Tot Seller Management Agency | Vietnam Classifieds That Convert",
    description: "Sell on Cho Tot (Chợ Tốt) in Vietnam: Vietnamese listings, Xe Tốt and Nhà Tốt categories, đẩy tin boosts, pricing in dong and scam-safe selling.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cho Tot Seller Management Agency | Vietnam Classifieds That Convert",
    description: "Sell on Cho Tot (Chợ Tốt) in Vietnam: Vietnamese listings, Xe Tốt and Nhà Tốt categories, đẩy tin boosts, pricing in dong and scam-safe selling.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do I sell on Cho Tot?",
    "a": "Create an account with a Vietnamese phone number, choose the right category — Xe Tốt for vehicles, Nhà Tốt for property, the main Chợ Tốt categories for phones, furniture and the rest — then post a tin đăng with real photos, an honest condition description, your quận or huyện and a price in dong. Buyers chat or call, you arrange the visit, and payment and handover happen between you in most categories."
  },
  {
    "q": "What are Cho Tot seller fees?",
    "a": "Posting has generally been free or low-cost within category limits, and the money is made on visibility: đẩy tin to push an ad back up, tin ưu tiên and business packages, priced by category and city. There is no single commission to plan around, so we judge spend by cost per real call, not per view."
  },
  {
    "q": "Who can sell on Cho Tot — individuals or businesses?",
    "a": "Both. Individuals clear out a xe máy or a sofa; dealers, phone shops, landlords and agents run it as a channel, with business options in several categories. What matters is a verified account, accurate location and stock that actually exists."
  },
  {
    "q": "Is there checkout, escrow or delivery on Chợ Tốt?",
    "a": "In most categories, no — it is classifieds, not Shopee. Some services and categories have added trust or transaction features over time, so we confirm what applies to yours rather than assuming protection that is not there. Assume you inspect, pay and hand over yourselves."
  },
  {
    "q": "What sells best on Cho Tot?",
    "a": "Things people want to see before paying: motorbikes and cars, phones and laptops, furniture and appliances, nhà đất and rentals, jobs and local services. Small shipped goods usually belong on Shopee, Lazada or TikTok Shop as well."
  },
  {
    "q": "Do my listings need to be in Vietnamese?",
    "a": "Yes. Buyers type Vietnamese, often without diacritics, plus model names and district names — vision 2022 go vap, not a translated catalogue title. We write titles that match both habits."
  },
  {
    "q": "How do we avoid scams on Cho Tot?",
    "a": "Meet somewhere public or at your shop, inspect before money moves, never trust a transfer screenshot — check your own banking app — and be wary of deposits, overpayment and anyone rushing you off the platform. For vehicles, verify giấy tờ and identity before sang tên."
  },
  {
    "q": "Can you run Cho Tot alongside Shopee and TikTok Shop?",
    "a": "That is usually the right shape: Chợ Tốt for local, used and high-value stock, transactional platforms for shipped new goods, each judged on its own numbers."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Xe Tốt",
    "label": "Motorbikes and cars"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Nhà Tốt",
    "label": "Property and rentals"
  },
  {
    "icon": "fa-solid fa-handshake",
    "value": "Quận-level",
    "label": "Buyers shop nearby"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "No checkout",
    "label": "In most categories"
  }
];

const heroChecks = [
  "Tin đăng written in Vietnamese buyers really type — model, year, quận and price in dong up front, with and without dấu",
  "Papers, condition and faults shown rather than discovered, because trust is the whole transaction here",
  "Đẩy tin reserved for ads already earning calls, never used to rescue a vague listing"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-cart-shopping",
    "title": "Expecting a checkout that is not there",
    "body": "Waiting for Chợ Tốt to take payment and ship, when in most categories it introduces two people in the same city."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Titles no Vietnamese buyer types",
    "body": "English catalogue copy while the search box is full of xe may cu, dien thoai and district names."
  },
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Location set to a whole city",
    "body": "Ho Chi Minh City is not a location. Buyers filter by quận and travel time, and vague ads lose the visit."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "One dark photo of a motorbike",
    "body": "A Vision or Wave judged on a single blurry image, with no odometer, no plates, no close-ups."
  },
  {
    "icon": "fa-solid fa-eye-slash",
    "title": "Giấy tờ left unmentioned",
    "body": "Cavet, chính chủ or not, sang tên possible or not — the first questions every xe buyer asks, unanswered in the ad."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Prices converted, not checked",
    "body": "A dong price derived from another market instead of the same model listed this week in the same city."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Replies after the buyer has moved on",
    "body": "Classifieds buyers message five sellers. The one who answers clearly, first, gets the visit."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Deposits and fake screenshots",
    "body": "Transfer images accepted as payment, deposits sent to strangers, meetings arranged with no safety routine."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Battery health and repairs hidden",
    "body": "Phones listed as máy đẹp with no battery percentage, repair history or IMEI conversation ready."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Sold stock still live",
    "body": "Ads for xe sold last month teaching buyers that your account wastes their time."
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Boosting before fixing",
    "body": "Đẩy tin spend on listings whose photo, price or papers could not convert the extra views."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Counting views, not visits",
    "body": "No record of which tin produced calls, viewings and money, so budget follows habit."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Cho Tot Account Management",
    "body": "Profile, categories, posting rhythm and message standards for dealers, shops and landlords.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Tin Đăng Writing",
    "body": "Vietnamese titles and descriptions with condition, papers, price and quận stated plainly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Cho Tot Search Visibility",
    "body": "Keywords with and without dấu, correct categories and attributes, freshness managed honestly.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Đẩy Tin and Tin Ưu Tiên",
    "body": "Paid visibility tested by category and city, judged on calls rather than impressions.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-shield-halved",
    "title": "Trust and Scam Prevention",
    "body": "Deposit, payment-proof and meeting routines your whole team follows, including sang tên checks."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Condition Photography",
    "body": "The real xe, phone or room, faults included, shot in daylight on a phone you already own.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Enquiry-to-Sale Work",
    "body": "Reply scripts, pricing room decided in advance, and visits booked rather than chats that drift.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Channel Expansion",
    "body": "Shopee, Lazada or TikTok Shop added when shipped goods outgrow classifieds.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Reading the Local Market",
    "items": [
      "Live Chợ Tốt listings in your city checked for price, condition and time on market",
      "Search terms in Vietnamese, both spellings, with model and district patterns",
      "Xe Tốt, Nhà Tốt or main categories chosen before anything is posted"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "The Tin Itself",
    "items": [
      "Brand, model, year and quận in the title, where eyes and search land first",
      "Condition, repairs, giấy tờ and what is included, in plain Vietnamese",
      "Price in dong, thương lượng or not, delivery or pickup stated",
      "Viewing hours and a meeting point that feels safe"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Account Housekeeping",
    "items": [
      "One honest ad per item, sold tin closed the same day",
      "Shop or dealer profile completed where the account allows it",
      "Recurring stock separated from one-off used items",
      "Photos and prices consistent across the whole account"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Improving What Is Live",
    "items": [
      "Views, chats, calls and visits tracked per listing",
      "First photo and title reworked on ads that get seen but not called",
      "Price steps planned by stock age, not panic cuts before Tết",
      "Stale tin refreshed or retired on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Posting calendar by category and city, not everything on Monday",
    "Sold-item clean-up and duplicate control included",
    "Dong pricing checked against live neighbours weekly"
  ],
  [
    "Chat and call standards with response times the team can keep",
    "Visit, inspection and handover coordination, sang tên included",
    "Scam checks on deposits, screenshots and unusual requests"
  ],
  [
    "Đẩy tin budgets maintained per category",
    "Reporting in calls, visits and completed sales",
    "Weekly fixes queued by money, not by noise"
  ]
];

const organicLists: string[][] = [
  [
    "Vietnamese keyword research, có dấu and không dấu",
    "Model, year and specification in the title",
    "Correct category and attributes so filters find you"
  ],
  [
    "Quận and phường accuracy, because distance decides clicks",
    "First photo treated as the click-through factor it is",
    "Freshness without duplicate ads or rule-bending"
  ],
  [
    "Price position against comparable local tin",
    "Seasonal stock listed ahead of Tết and school season",
    "Competitors watched in your districts, not nationally"
  ]
];

const paidLists: string[][] = [
  [
    "Đẩy tin tested on proven ads before it becomes a habit",
    "Tin ưu tiên reserved for margin, stock and good papers",
    "City and category spend separated, never averaged"
  ],
  [
    "Timing built around Tết, student season and year-end bonuses",
    "Photos and titles refreshed before any paid push",
    "High-value xe and nhà đất budgeted apart from everyday stock"
  ],
  [
    "Cost per real call tracked, not cost per view",
    "Budget split honestly across Chợ Tốt, social and Shopee",
    "Spend stopped quickly when calls do not follow"
  ]
];

const healthLists: string[][] = [
  [
    "Account warnings and rejected tin monitored",
    "Duplicate, stale and sold listings cleaned out",
    "Response times and unanswered chats tracked"
  ],
  [
    "Scam attempts logged and patterns shared with the team",
    "Stock age and price drift by category",
    "Photo and giấy tờ completeness checks"
  ],
  [
    "Category rules and prohibited items respected",
    "Vietnamese seasonal calendar kept in view",
    "An exception list each week, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-specification.webp",
    "alt": "A smartphone, mouse, stylus and earbuds laid out on a desk",
    "title": "Phones, battery health shown"
  },
  {
    "img": "/images/aut-hero.webp",
    "alt": "A mechanic inspecting a car engine with the bonnet open in a workshop",
    "title": "Xe máy walk-arounds"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A bright living room with sculptural white sofas and armchairs",
    "title": "Furniture with dimensions"
  },
  {
    "img": "/images/ebay-hero.webp",
    "alt": "Rails of assorted clothing in a resale store",
    "title": "Used fashion, honestly lit"
  },
  {
    "img": "/images/ind-channel-store.webp",
    "alt": "A seller packing parcels at a desk with a laptop and boxes",
    "title": "The shop behind the account"
  },
  {
    "img": "/images/dub-commerce-mobile.webp",
    "alt": "A smartphone and paper shopping bag on a teal background",
    "title": "Mobile-first enquiries"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "Cables, chargers, a mouse and adapters organised in a carry case",
    "title": "Accessories laid out"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A worker loading boxed furniture into a white truck on a street",
    "title": "Pickup and local delivery"
  }
];

const creativeLists: string[][] = [
  [
    "The actual item, never a manufacturer catalogue shot",
    "Odometer, plates, cavet and service history for xe",
    "Scratches, wear and repairs in close-up",
    "Dimensions and scale for furniture and appliances"
  ],
  [
    "Daylight, plain background, consistent first image",
    "Short walk-around clips for vehicles and nhà đất",
    "Documents and included accessories in one frame",
    "No filters that make condition look younger than it is"
  ]
];

const journeyLabels = [
  "Search nearby",
  "Chat or call",
  "Inspect in person",
  "Pay, sang tên, ride home"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Price With an Anchor",
    "items": [
      "Checked against live dong listings for the same condition",
      "Negotiating room decided before the ad goes live",
      "Delivery, pickup and sang tên costs stated"
    ]
  },
  {
    "title": "Proof in the Ad",
    "items": [
      "Real photos, faults included",
      "Papers and history where the category expects them",
      "Location precise enough to plan the trip"
    ]
  },
  {
    "title": "The Conversation",
    "items": [
      "Fast, clear Vietnamese replies with the key facts ready",
      "No pressure for deposits before inspection",
      "Visits booked at times buyers can actually come"
    ]
  },
  {
    "title": "Being the Local Name",
    "items": [
      "A recognisable dealer or shop profile",
      "Fresh stock on a predictable rhythm",
      "Buyers who had a straight deal calling you first"
    ]
  }
];

const campaignTimeline = [
  "Plan stock",
  "Photograph",
  "List early",
  "Peak weeks",
  "Clearance",
  "Review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The Vietnamese Calendar",
    "items": [
      "Tết clear-outs and upgrades, students furnishing rooms, year-end bonuses into xe and phones",
      "Listing effort matched to when each city actually spends",
      "Hanoi, Ho Chi Minh City and Da Nang treated as different markets"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Through a Season",
    "items": [
      "Steps by stock age rather than blanket giảm giá",
      "Bundles on accessories, helmets and warranties",
      "Live competitor tin checked before every change"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Visibility at Peak",
    "items": [
      "Đẩy tin scaled only where calls already happen",
      "Photos and titles refreshed before the rush",
      "Reply capacity staffed for evenings and weekends"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Rush",
    "items": [
      "Calls, visits and sales counted, not views",
      "Which categories earned their paid spend",
      "Lessons written into next season's stock plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit the Account",
    "body": "Live tin, photos, papers, dong pricing and reply times, against competitors in your districts. Yours to keep."
  },
  {
    "num": "02",
    "title": "Price the Neighbourhood",
    "body": "What the same xe, phone or room actually asks and gets, city by city."
  },
  {
    "num": "03",
    "title": "Plan the Year",
    "body": "Stock and listing effort mapped to Tết, school season and year-end, with owners named."
  },
  {
    "num": "04",
    "title": "Fix the Listings",
    "body": "Photos, Vietnamese copy, location and reply routines before a dong of paid visibility."
  },
  {
    "num": "05",
    "title": "Push What Works",
    "body": "Đẩy tin and tin ưu tiên on proven ads, timed to real demand."
  },
  {
    "num": "06",
    "title": "Watch and Widen",
    "body": "Calls, scams and stock age weekly, then more districts or a checkout channel when ready."
  }
];

const fitRows = [
  {
    "goal": "Move used xe máy faster",
    "fit": "Papers, odometer and walk-around photos in every Xe Tốt ad."
  },
  {
    "goal": "Get calls, not views",
    "fit": "Vietnamese titles, correct quận and a first photo that earns the tap."
  },
  {
    "goal": "Stop wasting đẩy tin",
    "fit": "Paid pushes only on listings already converting."
  },
  {
    "goal": "Cut scam exposure",
    "fit": "Deposit, screenshot and meeting routines for the whole team."
  },
  {
    "goal": "Fill rentals or sell nhà đất",
    "fit": "Nhà Tốt listings with real rooms, legal status and clear terms."
  },
  {
    "goal": "Run a phone shop on classifieds",
    "fit": "Battery health, repair history and live dong pricing."
  },
  {
    "goal": "Clear aged stock before Tết",
    "fit": "Price steps, new photos and bundles, planned early."
  },
  {
    "goal": "Add Shopee or TikTok Shop",
    "fit": "Shipped goods given a checkout, local stock kept local."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Districts, Not Demographics",
    "body": "Buyers think in quận and travel time, so listings are built for Gò Vấp or Cầu Giấy, not an abstract Vietnam."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Straight About the Model",
    "body": "No checkout or escrow in most categories. We say it before you spend, and build the routines that replace it."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Vietnamese as Typed",
    "body": "Có dấu, không dấu, model shorthand and district names — the search behaviour that actually exists."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Papers Before Promises",
    "body": "Cavet, chính chủ, sang tên, sổ đỏ where relevant: the questions buyers ask first, answered in the ad."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Faults in the Photos",
    "body": "The scratch in the photo saves the wasted visit. Honest condition is a conversion tactic here."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Calls Over Views",
    "body": "Chats, calls, visits and completed sales drive decisions. Views are weather, not revenue."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Spend You Can Audit",
    "body": "Đẩy tin measured against money taken, category by category, in dong."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Classifieds Plus Checkout",
    "body": "Chợ Tốt for local and used, Shopee or TikTok Shop for shipped and new, each doing its own job."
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
    "name": "Illustrative: a xe máy dealer",
    "sub": "Cho Tot — Xe Tốt, used motorbikes",
    "img": "/images/aut-catalog.webp",
    "alt": "A silver vintage car parked in a warehouse lined with shelving",
    "gallery": "Vehicle listings",
    "challenge": "Good stock, thin ads: no odometer shots, giấy tờ unmentioned, location set to the whole city.",
    "services": "Listing rebuild, documentation and reply standards.",
    "strategy": "Walk-around photos, cavet and chính chủ status stated, quận and viewing hours clear, chats answered within the hour.",
    "result": "The aim: qualified viewings instead of the same five questions, and fewer wasted trips. Illustrative scenario, not a client claim.",
    "metrics": [
      {
        "value": "Clear",
        "label": "Papers and sang tên"
      },
      {
        "value": "Local",
        "label": "Quận-level listings"
      },
      {
        "value": "Fast",
        "label": "Replies that book visits"
      }
    ]
  },
  {
    "name": "Illustrative: a used-phone shop",
    "sub": "Cho Tot — phones and electronics",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones, a smartphone and a smartwatch beside a closed laptop",
    "gallery": "Device listings",
    "challenge": "Đẩy tin on every ad, battery health hidden, and haggling because nothing was proven.",
    "services": "Condition content, live dong pricing and paid-visibility discipline.",
    "strategy": "Battery, repairs and included accessories in each tin, boosts only on models already earning calls.",
    "result": "What good looks like: paid spend concentrated where it returns calls. Illustrative, with no invented numbers.",
    "metrics": [
      {
        "value": "Stated",
        "label": "Battery and repairs"
      },
      {
        "value": "Proven",
        "label": "Ads get the budget"
      },
      {
        "value": "Calmer",
        "label": "Negotiation at the shop"
      }
    ]
  },
  {
    "name": "Illustrative: a furniture seller",
    "sub": "Cho Tot — home goods and rentals season",
    "img": "/images/fur-hero.webp",
    "alt": "A calm living room with a light sofa, shelving and garden windows",
    "gallery": "Furniture listings",
    "challenge": "Dark photos, no dimensions, and students asking the same questions every August.",
    "services": "Photography, measurements and delivery terms by district.",
    "strategy": "Daylight photos, sizes, fault close-ups and clear pickup or delivery costs, listed before student season.",
    "result": "Steadier local sales and fewer repeat questions is the honest goal. Illustrative only.",
    "metrics": [
      {
        "value": "Measured",
        "label": "Every piece"
      },
      {
        "value": "Timed",
        "label": "Before student season"
      },
      {
        "value": "Clear",
        "label": "Delivery by quận"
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
    <div className="cht-card-head">
      <span className="cht-tile cht-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="cht-list-card">
      <div className="cht-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ChoTotSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero cht-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-location-dot">Cho Tot Seller Management</Pill>
              <h1>Sell on Cho Tot Like a Local, Not Like a Catalogue</h1>
              <p className="lead">Chợ Tốt — Cho Tot to anyone typing without diacritics — is Vietnam's neighbourhood noticeboard at national scale, part of the Carousell group's classifieds family, with Xe Tốt for vehicles, Nhà Tốt for property and Việc Làm Tốt for jobs beside the main marketplace. People come for a Honda Vision in their quận, a used iPhone they can test, a phòng trọ near work. In most categories there is no checkout standing between you and the buyer, which is exactly why the listing, the reply and the meeting have to be right.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row cht-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Cho Tot audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="cht-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/lazada-hero.webp"
                  alt="Shoppers and stalls in a busy Asian street market between apartment blocks"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="cht-hero-stats">
                {heroStats.map((s) => (
                  <div className="cht-hero-stat" key={s.label}>
                    <span className="cht-hero-stat-icon">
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
      <section className="section cht-page">
        <div className="container">
          <div className="cht-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Why Chợ Tốt listings go quiet</h2>
            <p className="lead">A Chợ Tốt ad competes with the same motorbike listed four streets away. Proximity, papers and a fast reply beat polish every time.</p>
          </div>
          <div className="cht-prob-grid">
            {problems.map((pr) => (
              <article className="cht-prob-card" key={pr.title}>
                <span className="cht-tile cht-tile-orange cht-tile-lg">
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
      <section className="section section-soft cht-page">
        <div className="container">
          <div className="cht-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Cho Tot work we handle for Vietnamese sellers</h2>
            <p className="lead">Eight pieces of work, in the order they pay: honest tin đăng first, visibility second, paid đẩy tin only once an ad has proved it can convert a view into a call.</p>
          </div>
          <div className="cht-services-grid">
            {services.map((sv) => (
              <article className="cht-service-card" key={sv.num}>
                <p className="cht-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="cht-closing">New, shipped goods may also belong on Shopee or TikTok Shop. See <Link href="/platforms/">all platforms we support</Link> and keep each channel doing its own job.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft cht-page">
        <div className="container">
          <div className="cht-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Your Chợ Tốt account, run daily</h2>
            <p className="lead">Fresh stock, sold items closed, messages answered while the buyer is still looking at your ad rather than your neighbour's.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="cht-closing">The operating discipline behind our <Link href="/ecommerce-management/">eCommerce management</Link> service, translated into tin đăng, chats and visits in Vietnam.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section cht-page">
        <div className="container">
          <div className="cht-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Writing tin đăng buyers actually call about</h2>
            <p className="lead">A classified listing has to do the whole job — prove the xe is real, show the giấy tờ, state the price in dong and make the visit easy to arrange.</p>
          </div>
          <div className="cht-ops-grid">
            {catalogCards.map((c) => (
              <article className="cht-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cht-closing">An ad that states the quận, the papers and what the dong price includes answers the first questions before the chat opens. That is the cheapest improvement on Chợ Tốt.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft cht-page">
        <div className="container">
          <div className="cht-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Being found in Cho Tot search, with and without dấu</h2>
            <p className="lead">Buyers search in Vietnamese, half of them without dấu: xe may cu, dien thoai, nha dat quan 7. We write for both spellings and for the filters beside the search box.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="cht-closing">Ranking inside Chợ Tốt is not Google SEO. For your own website, see our <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  cht-page">
        <div className="container">
          <div className="cht-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Đẩy tin and tin ưu tiên, spent with restraint</h2>
            <p className="lead">Đẩy tin pushes an ad back up the list; tin ưu tiên buys prominence. Both amplify whatever is already there, including a bad photo.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="cht-closing">Dẩy tin is only one paid lever; the wider method is on our <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft cht-page">
        <div className="container">
          <div className="cht-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Photos for motorbikes, phones and nhà đất</h2>
            <p className="lead">The camera roll is the inspection before the inspection: odometer, cavet, battery health, the scratch you would rather hide.</p>
          </div>
          <div className="cht-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="cht-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="cht-bullets-card">
            <div className="cht-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="cht-closing">Photography standards and process sit on the <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section cht-page cht-navy">
        <div className="container">
          <div className="cht-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From first Zalo message to sang tên</h2>
            <p className="lead">No platform checkout in most categories means the funnel is a conversation — chat, a call, a visit, cash or transfer, and sang tên if papers are involved.</p>
          </div>
          <div className="cht-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="cht-journey-item">
                <h4 className="cht-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cht-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cht-conv-grid">
            {conversionCards.map((c) => (
              <article className="cht-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list cht-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="cht-closing cht-closing-navy">Cutting price first teaches buyers to haggle. Papers, honest faults and a fast reply often protect more margin than a discount gives away.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  cht-page">
        <div className="container">
          <div className="cht-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Keeping a Cho Tot account in good standing</h2>
            <p className="lead">Warnings, rejected tin, stale ads and scam attempts, watched weekly so a good account stays a trusted one.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section cht-page">
        <div className="container">
          <div className="cht-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Tết, school season and the Vietnamese selling year</h2>
            <p className="lead">Vietnam sells to a calendar: the Tết clear-out and upgrade rush, students arriving in the cities, year-end bonuses turning into xe and phones.</p>
          </div>
          <div className="cht-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="cht-timeline-item">
                <h4 className="cht-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cht-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cht-ops-grid">
            {campaignCards.map((c) => (
              <article className="cht-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cht-closing">Tết and student season reward stock listed early and replies staffed late. A last-minute boost cannot photograph a motorbike.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft cht-page">
        <div className="container">
          <div className="cht-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>How we take on a Cho Tot seller</h2>
            <p className="lead">We start with your live listings and your competitors in the same quận, not with a generic classifieds playbook.</p>
          </div>
          <div className="cht-steps-grid">
            {steps.map((st) => (
              <article className="cht-step-card" key={st.num}>
                <p className="cht-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="cht-closing">Paying to push a vague tin đăng only shows more people a vague tin đăng. Fix the ad, then buy position.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section cht-page">
        <div className="container">
          <div className="cht-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Cho Tot help matched to what you sell</h2>
            <p className="lead">A xe máy dealer in Gò Vấp and a phone shop in Cầu Giấy need different things. Start from your category.</p>
          </div>
          <div className="cht-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`cht-compare-row${i % 2 === 1 ? " cht-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft cht-page">
        <div className="container">
          <div className="cht-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why sellers in Vietnam use us for Chợ Tốt</h2>
            <p className="lead">Local language, local prices, local caution — and reporting in calls and completed sales rather than views.</p>
          </div>
          <div className="cht-why-grid">
            {whyUs.map((w) => (
              <article className="cht-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section cht-page">
        <div className="container">
          <div className="cht-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Cho Tot scenarios, honestly labelled</h2>
            <p className="lead">Illustrative scenarios drawn from how these categories behave, labelled as such. No invented percentages, no borrowed client names.</p>
          </div>
          <div className="cht-case-grid">
            {cases.map((c) => (
              <article className="cht-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="cht-case-sub">{c.sub}</p>
                <Image className="cht-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="cht-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="cht-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="cht-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="cht-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="cht-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="cht-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="cht-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row cht-case-btns">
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
      <section className="section cht-page">
        <div className="container">
          <div className="cht-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Cho Tot seller FAQs</h2>
            <p className="lead">Eight questions that come up in most Cho Tot conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section cht-page final-cta-blue cht-cta">
        <div className="container">
          <h2>See what your stock could do on Chợ Tốt</h2>
          <p className="lead">Send us your Chợ Tốt account and your stock list. We will check listing quality, dong pricing against live neighbours, papers and photos, and tell you the two fixes worth making first.</p>
          <div className="btn-row cht-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Cho Tot audit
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
