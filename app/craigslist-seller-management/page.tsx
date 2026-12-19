import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Craigslist Seller Management Agency | Local Classifieds Growth",
  description: "Craigslist seller management for local classifieds: city-by-city listings, vehicles, goods and services, honest pricing, scam prevention and safe local pickup routines.",
  alternates: { canonical: "https://dazzlecommerce.com/craigslist-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/craigslist-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Craigslist Seller Management Agency | Local Classifieds Growth",
    description: "Craigslist seller management for local classifieds: city-by-city listings, vehicles, goods and services, honest pricing, scam prevention and safe local pickup routines.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Craigslist Seller Management Agency | Local Classifieds Growth",
    description: "Craigslist seller management for local classifieds: city-by-city listings, vehicles, goods and services, honest pricing, scam prevention and safe local pickup routines.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a business sell on Craigslist?",
    "a": "Yes. Businesses post in the relevant for-sale, services and jobs categories in their local city sites, and some categories or cities charge a posting fee for commercial listings. Rules on posting frequency, duplicate ads and category placement are enforced, so volume has to be managed within them rather than around them."
  },
  {
    "q": "What does it cost to post on Craigslist?",
    "a": "Many for-sale listings are free, while certain categories — commonly vehicles, jobs, housing-related and services in some cities — carry a posting fee. Fees vary by city and category and change over time, so we confirm the current cost for your cities and categories before planning a posting schedule."
  },
  {
    "q": "Is Craigslist available everywhere?",
    "a": "Craigslist operates through local city sites, strongest in the United States and present in a number of other countries and cities, but coverage and activity vary a lot by place. A listing only reaches buyers browsing that city site, so multi-city selling means separate, genuinely local posts — not one national ad."
  },
  {
    "q": "Why do our posts get flagged or removed?",
    "a": "Usually duplicates across cities or categories, keyword stuffing, posting in the wrong category, or content that reads like a national eCommerce ad rather than a local offer. We write compliant, city-specific posts and manage renewal timing so listings stay up."
  },
  {
    "q": "How do we avoid scams?",
    "a": "Treat overpayment, cheque and gift-card requests, shipping agents and off-platform payment links as red flags. Deal locally, meet in a public place in daytime, bring someone for high-value items, and verify payment in hand before goods or vehicle paperwork change hands."
  },
  {
    "q": "Should we offer delivery or shipping?",
    "a": "Craigslist buyers generally expect local pickup. Offering local delivery for bulky items can win sales, but shipping to strangers without checkout protection is where most losses happen, so we advise against it for high-value goods."
  },
  {
    "q": "Who owns the Craigslist account and listings?",
    "a": "You do. The account, posting history and enquiry threads sit with your business. We work with the access you grant and document templates, pricing and safety routines so they stay with you."
  },
  {
    "q": "Can Craigslist run alongside other channels?",
    "a": "Yes. It often works best as a local channel for vehicles, bulky goods, services and clearance beside your own store and marketplaces like eBay or Facebook Marketplace, provided prices and availability do not contradict each other."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-city",
    "value": "City-by-city",
    "label": "Local listings"
  },
  {
    "icon": "fa-solid fa-envelope",
    "value": "Faster",
    "label": "Enquiry replies"
  },
  {
    "icon": "fa-solid fa-handshake",
    "value": "In person",
    "label": "Pickup & payment"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Safer",
    "label": "Scam-aware selling"
  }
];

const heroChecks = [
  "Honest model first: Craigslist is classifieds, not eCommerce — no checkout, no shipped-order protection, and payment and pickup are arranged between buyer and seller",
  "Listings placed in the right city and category, written plainly for local buyers comparing similar posts side by side",
  "Safety built in: scam screening, public meeting routine and payment checks on every handover, especially for vehicles and high-value goods"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-city",
    "title": "Wrong city, wrong category",
    "body": "Posts placed where your buyers are not browsing, or in a category they never open."
  },
  {
    "icon": "fa-solid fa-flag",
    "title": "Posts flagged and removed",
    "body": "Duplicates, keyword stuffing and national-ad copy getting listings taken down."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "No photos, or stock photos",
    "body": "Text-only posts beside clear photo sets, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Priced without local context",
    "body": "Asking prices set nationally while buyers compare three similar items in the same city."
  },
  {
    "icon": "fa-solid fa-envelope",
    "title": "Slow enquiry replies",
    "body": "Buyers emailing the next seller while your reply waits until tomorrow."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Scam enquiries unfiltered",
    "body": "Overpayment and shipping-agent messages wasting time — or catching a new team member."
  },
  {
    "icon": "fa-solid fa-car",
    "title": "Vehicle details incomplete",
    "body": "Mileage, title status, service history and faults missing, so serious buyers move on."
  },
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Pickup terms unstated",
    "body": "No area, hours or delivery option, so every enquiry starts with the same questions."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Stale, duplicated posts",
    "body": "Sold items still listed and near-identical ads competing across neighbouring cities."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Dimensions and condition vague",
    "body": "Furniture and equipment listed without measurements or honest wear notes."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasonal demand missed",
    "body": "Moving, garden and heating lines posted after local demand has peaked."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No record of what sells",
    "body": "Posts renewed on habit, with no view of which cities, categories or prices earn enquiries."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Craigslist Account Management",
    "body": "City and category plan, posting schedule and the weekly renewal rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, descriptions and photo sets written plainly for local comparison."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Craigslist SEO & Discovery",
    "body": "Keyword and category choices for how local buyers search the board.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Paid Postings & Promotion",
    "body": "Fee-bearing categories budgeted properly, judged on enquiries and sales.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Local Campaigns",
    "body": "Moving season, garden, vehicles and holiday demand planned by city."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Honest photo sets that show condition, scale and paperwork at a glance.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Enquiry Optimization",
    "body": "Pricing, pickup terms and reply templates that turn emails into pickups.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Enquiry-to-sale tracking by city, plus routes into other local channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Comparable local posts and asking prices by city",
      "Category rules and posting fees for your goods",
      "Prohibited items and services checked before posting"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with item, brand, size and condition up front",
      "Honest condition notes, faults stated not buried",
      "Pickup area, hours and payment terms in the post",
      "Plain copy written for neighbours, not search engines"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "One post per item, city and category — no duplicates",
      "Vehicles with mileage, title and history structured",
      "Photo order: hero, scale, detail, flaws, paperwork",
      "Seasonal lines ready before local demand peaks"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Enquiries tracked by city, category and price",
      "Renewal timing managed within posting rules",
      "Stale posts refreshed, repriced or retired",
      "Sold items deleted the same day"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — city sites, categories and posting plan",
    "Renewals, reposts and sold-item deletion included",
    "Pricing monitored against comparable local posts"
  ],
  [
    "Enquiry reply templates within agreed hours",
    "Viewing and pickup scheduling, no-show follow-up",
    "Local delivery coordination where offered"
  ],
  [
    "Paid-category posting maintenance and budgeting",
    "Reporting on enquiries, viewings, sales and fees",
    "Weekly optimization queued by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from how local buyers describe items",
    "Titles with item, brand and key specification up front",
    "Correct city and category, which decide who sees the post"
  ],
  [
    "Photo quality as the main click-through factor",
    "Freshness — renewed posts, not stale duplicates",
    "Complete details that survive comparison in list view"
  ],
  [
    "Price position against same-city equivalents",
    "Seasonal titles refreshed ahead of local peaks",
    "Competitor posts tracked city by city"
  ]
];

const paidLists: string[][] = [
  [
    "Fee-bearing categories chosen where enquiry quality justifies them",
    "Posting budgets split by city and category",
    "No paid posts behind weak photos or vague descriptions"
  ],
  [
    "Campaign timing around moving, garden and holiday peaks",
    "Services and jobs posts written to category norms",
    "Clearance support separated from evergreen lines"
  ],
  [
    "Spend judged on enquiries and completed sales",
    "Renewal cadence planned, not panicked",
    "Promotion measured against margin after posting fees"
  ]
];

const healthLists: string[][] = [
  [
    "Flagged or removed posts investigated and fixed",
    "Enquiry backlog and unanswered-thread checks",
    "Scam-pattern screening in incoming messages"
  ],
  [
    "Sold-item deletion and duplicate-post cleanup",
    "Price and availability accuracy across channels",
    "Vehicle paperwork and title-status accuracy"
  ],
  [
    "Posting-rule and prohibited-items awareness",
    "Pickup safety routine reviewed with your team",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aut-acquisition.webp",
    "alt": "A mechanic inspecting a car engine in a workshop",
    "title": "Vehicles & auto services"
  },
  {
    "img": "/images/aut-catalog.webp",
    "alt": "A classic silver car parked in a warehouse of shelved boxes",
    "title": "Vehicle & equipment stock"
  },
  {
    "img": "/images/aut-fitment.webp",
    "alt": "A polished blue car engine with chrome detailing",
    "title": "Parts & fitment detail"
  },
  {
    "img": "/images/usa-ind-auto.webp",
    "alt": "A mechanic working under a raised car bonnet",
    "title": "Local auto trade"
  },
  {
    "img": "/images/usa-ind-electronics.webp",
    "alt": "Shelves of cameras and lenses in a dark display wall",
    "title": "Electronics & cameras"
  },
  {
    "img": "/images/usa-ind-sports.webp",
    "alt": "A group exercising with resistance bands in a gym",
    "title": "Sporting goods & fitness"
  },
  {
    "img": "/images/usa-channel-store.webp",
    "alt": "A laptop and miniature shopping cart on a desk",
    "title": "Seller listing desk"
  },
  {
    "img": "/images/usa-journey-deliver.webp",
    "alt": "A courier with a parcel knocking at a front door",
    "title": "Local delivery option"
  }
];

const creativeLists: string[][] = [
  [
    "Daylight photos of the actual item, never stock imagery",
    "Scale and dimension shots for furniture and equipment",
    "Faults, wear and damage photographed close up",
    "Serial plates, labels and paperwork included in frame"
  ],
  [
    "Consistent photo order across every post",
    "Vehicle walk-around sets: exterior, interior, engine, tyres",
    "Seasonal creative that still reads as a local post",
    "Short clips for running machinery and vehicles"
  ]
];

const journeyLabels = [
  "City board",
  "Post view",
  "Email or call",
  "Pickup in person"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against same-city equivalents",
      "Local pickup first, delivery where it wins sales",
      "Clearance lines labelled honestly as clearance"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "First photo that earns the click in list view",
      "Condition, dimensions and faults stated up front",
      "Pickup area, hours and payment terms in the post"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Fast, plain-spoken enquiry replies",
      "Scam-aware payment and meeting routine",
      "Sold items deleted, no bait posts"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Repeat local buyers for seasonal lines",
      "Bundle offers on related goods and parts",
      "Fair dealing that earns the next enquiry"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "City & category",
  "Posts live",
  "Local peak",
  "Renew & reprice",
  "Review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Local Demand Calendar",
    "items": [
      "Moving season, garden, heating and holiday peaks",
      "Posts ready before neighbours start searching",
      "Viewing capacity planned for busy weekends"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Asking prices set against same-city equivalents",
      "Planned reductions on ageing one-off stock",
      "Bundle pricing for related goods and parts"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Paid categories used where they earn enquiries",
      "Fresh photo sets ahead of peak weekends",
      "Services posts timed to local demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Enquiries, viewings and sales reviewed by city",
      "Margin after posting fees and delivery time",
      "Learnings fed into the next local peak"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Cities, categories, posts, photos, pricing, enquiry handling and safety routine. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Same-city competitor and price research, plus posting-fee costs for your categories."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A city-by-city posting plan with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix photos, titles, condition notes and pickup terms before paying for postings."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal pushes and paid categories timed to local demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Flags, replies and sold-item hygiene weekly, then scaling into adjacent cities or channels."
  }
];

const fitRows = [
  {
    "goal": "Sell vehicles or bulky goods locally",
    "fit": "City-by-city listing management — photos, pricing, viewings and paperwork detail."
  },
  {
    "goal": "Stop posts being flagged",
    "fit": "Compliant, city-specific posts with renewal timing managed within the rules."
  },
  {
    "goal": "Fix posts with no enquiries",
    "fit": "Listing optimization — first photo, title, price against neighbours and missing basics."
  },
  {
    "goal": "Promote services or jobs locally",
    "fit": "Category-correct paid postings budgeted against enquiry quality."
  },
  {
    "goal": "Reduce scams and no-shows",
    "fit": "Reply templates, payment checks and a safe meeting routine for your team."
  },
  {
    "goal": "Clear seasonal or clearance lines",
    "fit": "Timed local campaigns with planned price reductions on ageing stock."
  },
  {
    "goal": "Sell in several cities properly",
    "fit": "Genuinely local posts per city, not duplicates that get removed."
  },
  {
    "goal": "Expand beyond Craigslist",
    "fit": "Multi-channel strategy across Facebook Marketplace, eBay and your own store."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-city",
    "title": "Local-First Thinking",
    "body": "Craigslist buyers compare same-city posts on photo, price and distance; we build posts that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Model",
    "body": "No checkout and no shipped-order protection — we plan for in-person selling instead of pretending otherwise."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Honest Photography",
    "body": "Condition and faults shown plainly, because wasted viewings cost more than a slower sale."
  },
  {
    "icon": "fa-solid fa-envelope",
    "title": "Enquiry Discipline",
    "body": "Templates and response routines that answer buyers while interest is warm."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Scam-Aware Operations",
    "body": "Payment and meeting checks built into every handover."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Enquiries and completed sales by city and category drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Margin after posting fees and delivery time — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Craigslist alongside Facebook Marketplace, eBay and your store, with stock kept in harmony."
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
    "name": "Hartwell Auto Exchange",
    "sub": "Craigslist — vehicles, local sales",
    "img": "/images/aut-conversion.webp",
    "alt": "A close-up of a car brake disc and suspension",
    "gallery": "Hartwell vehicle photo sets",
    "challenge": "Sound vehicles, thin posts: no mileage or title detail, and photos that hid more than they showed.",
    "services": "Listings, photography and enquiry handling.",
    "strategy": "Structured vehicle posts with history and fault notes, full walk-around photo sets, and same-day replies.",
    "result": "More serious enquiries and fewer wasted viewings, with ageing stock moving faster.",
    "metrics": [
      {
        "value": "More",
        "label": "Enquiries"
      },
      {
        "value": "Fewer",
        "label": "No-shows"
      },
      {
        "value": "Faster",
        "label": "Stock turn"
      }
    ]
  },
  {
    "name": "Clearance Home Goods Co.",
    "sub": "Craigslist — furniture & appliances, local pickup",
    "img": "/images/dub-ind-home.webp",
    "alt": "A grey sectional sofa and round coffee table in a bright living room",
    "gallery": "Clearance condition grading",
    "challenge": "Overstated condition and stale duplicate posts across neighbouring cities kept getting flagged.",
    "services": "Posting compliance, grading and pricing.",
    "strategy": "One compliant post per city, plain-English condition grades, and planned reductions on ageing lines.",
    "result": "Posts staying up, steadier local sales and fewer disputes at pickup.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Sales"
      },
      {
        "value": "Fewer",
        "label": "Flags"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      }
    ]
  },
  {
    "name": "Brightpath Kitchen Co.",
    "sub": "Craigslist — kitchen & appliances",
    "img": "/images/usa-case-kitchenary.webp",
    "alt": "A red enamel pot on a hob in a bright kitchen",
    "gallery": "Brightpath seasonal posts",
    "challenge": "Seasonal lines posted after moving-season demand peaked, and sold items left listed for weeks.",
    "services": "Seasonal campaigns and post hygiene.",
    "strategy": "Plan posts ahead of moving and holiday peaks, delete sold items same day, and bundle related kitchen goods.",
    "result": "Larger local baskets and a cleaner posting record.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Cleaner",
        "label": "Listings"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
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
    <div className="clg-card-head">
      <span className="clg-tile clg-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="clg-list-card">
      <div className="clg-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function CraigslistSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero clg-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-location-dot">Craigslist Seller Management</Pill>
              <h1>Craigslist Seller Management for Local Classifieds Sales</h1>
              <p className="lead">Craigslist is the original local classifieds board — plain, city-by-city listings for vehicles, furniture, electronics, housing, jobs and services, where buyers email or call and usually collect in person. There is no storefront, no checkout and no delivery network to hide behind; the listing, the price and your reply speed do all the work. We manage Craigslist the way it actually operates: the right city and category, honest descriptions, and a safety routine for every enquiry and handover.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row clg-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Craigslist audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="clg-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aut-hero.webp"
                  alt="A mechanic working under the open bonnet of a car in a workshop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="clg-hero-stats">
                {heroStats.map((s) => (
                  <div className="clg-hero-stat" key={s.label}>
                    <span className="clg-hero-stat-icon">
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
      <section className="section clg-page">
        <div className="container">
          <div className="clg-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Craigslist seller challenges we solve</h2>
            <p className="lead">Craigslist rewards posts that read like a real local seller — clear photos, honest condition, fair same-city price and a fast reply. Most stalled sellers have a presentation or trust problem long before demand is the issue.</p>
          </div>
          <div className="clg-prob-grid">
            {problems.map((pr) => (
              <article className="clg-prob-card" key={pr.title}>
                <span className="clg-tile clg-tile-orange clg-tile-lg">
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
      <section className="section section-soft clg-page">
        <div className="container">
          <div className="clg-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Craigslist services</h2>
            <p className="lead">Eight services covering the whole local classifieds operation. On Craigslist, city, category and compliance gate everything else, so that is where the work starts.</p>
          </div>
          <div className="clg-services-grid">
            {services.map((sv) => (
              <article className="clg-service-card" key={sv.num}>
                <p className="clg-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="clg-closing">Selling locally elsewhere too? See <Link href="/ebay-store-management/">eBay</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft clg-page">
        <div className="container">
          <div className="clg-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Classifieds account &amp; listing management</h2>
            <p className="lead">The daily operational work. Reply speed and post hygiene are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="clg-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Craigslist.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section clg-page">
        <div className="container">
          <div className="clg-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Listing work is unusually front-loaded, because local buyers judge the photo, condition and price before they ever send an email.</p>
          </div>
          <div className="clg-ops-grid">
            {catalogCards.map((c) => (
              <article className="clg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="clg-closing">On the last few sellers we took on, most vehicle posts omitted title status. Adding it is usually free serious enquiries.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft clg-page">
        <div className="container">
          <div className="clg-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Craigslist search &amp; organic visibility</h2>
            <p className="lead">Discovery is the city board itself: category browsing, keyword search and list-view comparison. Keywords alone address one of three.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="clg-closing">Classifieds search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  clg-page">
        <div className="container">
          <div className="clg-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Craigslist advertising &amp; paid growth</h2>
            <p className="lead">Paid levers are posting fees in certain categories and cities, not ad auctions. Spending them where enquiry quality justifies the fee matters more than volume.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="clg-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft clg-page">
        <div className="container">
          <div className="clg-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront on a text-first board. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="clg-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="clg-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="clg-bullets-card">
            <div className="clg-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="clg-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section clg-page clg-navy">
        <div className="container">
          <div className="clg-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">There is no checkout to optimize, so the work is everything upstream — and on Craigslist, photo, price and distance do much of the selling.</p>
          </div>
          <div className="clg-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="clg-journey-item">
                <h4 className="clg-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right clg-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="clg-conv-grid">
            {conversionCards.map((c) => (
              <article className="clg-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list clg-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="clg-closing clg-closing-navy">A seller who only moves stock on deep discounts trains neighbours to wait. Building fair-price visibility is often worth more than bigger cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  clg-page">
        <div className="container">
          <div className="clg-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Flags, reply times and posting-rule compliance affect whether your posts stay visible at all.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section clg-page">
        <div className="container">
          <div className="clg-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Local demand concentrates around moving season, spring garden and home refresh, vehicle-buying periods and the holidays. Planning posts and viewing capacity around them decides a large share of the year.</p>
          </div>
          <div className="clg-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="clg-timeline-item">
                <h4 className="clg-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right clg-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="clg-ops-grid">
            {campaignCards.map((c) => (
              <article className="clg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="clg-closing">Peak weekends are won on post and viewing preparation, not last-minute price cuts. Treating moving season as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft clg-page">
        <div className="container">
          <div className="clg-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Craigslist growth process</h2>
            <p className="lead">Six steps. City, category and listing quality sit at the front, because nothing else can start until posts are compliant and presentable.</p>
          </div>
          <div className="clg-steps-grid">
            {steps.map((st) => (
              <article className="clg-step-card" key={st.num}>
                <p className="clg-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="clg-closing">Paying to post a weak listing harder is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section clg-page">
        <div className="container">
          <div className="clg-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Craigslist services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="clg-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`clg-compare-row${i % 2 === 1 ? " clg-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft clg-page">
        <div className="container">
          <div className="clg-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Craigslist</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="clg-why-grid">
            {whyUs.map((w) => (
              <article className="clg-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section clg-page">
        <div className="container">
          <div className="clg-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Craigslist results &amp; case studies</h2>
            <p className="lead">Three sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="clg-case-grid">
            {cases.map((c) => (
              <article className="clg-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="clg-case-sub">{c.sub}</p>
                <Image className="clg-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="clg-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="clg-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="clg-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="clg-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="clg-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="clg-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="clg-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row clg-case-btns">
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
      <section className="section clg-page">
        <div className="container">
          <div className="clg-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Craigslist FAQs</h2>
            <p className="lead">Eight questions that come up in most Craigslist conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section clg-page final-cta-blue clg-cta">
        <div className="container">
          <h2>Find out what your stock could do on Craigslist</h2>
          <p className="lead">Book a Craigslist audit. We will review cities, categories, posts, photos, pricing, enquiry handling and safety routine, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row clg-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Craigslist audit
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
