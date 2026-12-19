import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Kijiji Seller Management Agency | Canadian Classifieds Growth",
  description: "Kijiji seller management for Canadian classifieds: local listings in English and French markets, autos, goods and services, paid visibility options and safe pickup routines.",
  alternates: { canonical: "https://dazzlecommerce.com/kijiji-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/kijiji-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Kijiji Seller Management Agency | Canadian Classifieds Growth",
    description: "Kijiji seller management for Canadian classifieds: local listings in English and French markets, autos, goods and services, paid visibility options and safe pickup routines.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kijiji Seller Management Agency | Canadian Classifieds Growth",
    description: "Kijiji seller management for Canadian classifieds: local listings in English and French markets, autos, goods and services, paid visibility options and safe pickup routines.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a business sell on Kijiji?",
    "a": "Yes. Businesses post in the relevant buy-and-sell, autos, services and jobs categories, and business-focused options and ad packages exist for higher-volume sellers. Category rules, posting limits and duplicate-ad policies still apply, so volume has to be managed within them."
  },
  {
    "q": "What does it cost to post on Kijiji?",
    "a": "Many buy-and-sell listings are free to post, while certain categories and optional visibility features — such as bumping an ad back to the top or highlighting it — carry fees. Costs vary by category, city and package and change over time, so we confirm current pricing for your categories before planning spend."
  },
  {
    "q": "Is Kijiji only for Canada?",
    "a": "Yes, Kijiji is a Canadian platform, organised around Canadian cities and regions. If you sell outside Canada, it will not reach those buyers; if you sell inside Canada, the city-level structure is exactly its strength, provided each post is genuinely local."
  },
  {
    "q": "Do we need French listings?",
    "a": "If you sell in Quebec or other francophone markets, yes — buyers there browse and message in French, and English-only posts underperform and can read as out-of-town. We prepare French versions that sound local rather than machine-translated, alongside English where the market is mixed."
  },
  {
    "q": "Why do our ads get removed or buried?",
    "a": "Usually duplicates across cities or categories, keyword stuffing, wrong category, or stale ads sinking as newer posts arrive. We write compliant, city-specific ads and manage renewal and bump timing so listings stay visible without breaking rules."
  },
  {
    "q": "How do we avoid scams?",
    "a": "Treat overpayment, cheque and gift-card requests, shipping agents and off-platform payment links as red flags. Deal locally, meet in a public place in daytime, and verify payment in hand before goods or vehicle paperwork change hands."
  },
  {
    "q": "Should we offer delivery or shipping?",
    "a": "Kijiji buyers generally expect local pickup. Offering local delivery for bulky items can win sales, but shipping to strangers without checkout protection is where most losses happen, so we advise against it for high-value goods."
  },
  {
    "q": "Who owns the Kijiji account and listings?",
    "a": "You do. The account, posting history and message threads sit with your business. We work with the access you grant and document templates, pricing and safety routines so they stay with you."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-city",
    "value": "City-by-city",
    "label": "Canadian listings"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "EN / FR",
    "label": "Bilingual markets"
  },
  {
    "icon": "fa-solid fa-comments",
    "value": "Faster",
    "label": "Message replies"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Safer",
    "label": "Scam-aware selling"
  }
];

const heroChecks = [
  "Honest model first: Kijiji is classifieds, not eCommerce — payment and pickup are arranged between buyer and seller, with no shipped-order protection",
  "Listings placed for the right Canadian city and category, with French copy where your buyers browse in French",
  "Optional paid visibility — features that bump or highlight an ad — tested on proven listings, never used to rescue weak ones"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-city",
    "title": "Wrong city, wrong category",
    "body": "Ads placed where your buyers are not browsing, or in a category they never open."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "English-only in French markets",
    "body": "Posts that read as out-of-town in Quebec and francophone cities, losing local trust."
  },
  {
    "icon": "fa-solid fa-flag",
    "title": "Ads removed or buried",
    "body": "Duplicates, keyword stuffing and stale posts sinking beneath newer listings."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Weak first photo",
    "body": "Dark or stock imagery losing the comparison against a neighbour's clear phone photo."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Priced without local context",
    "body": "National asking prices while buyers compare three similar items in the same city."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow message replies",
    "body": "Buyers messaging the next seller while your reply waits until tomorrow."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Scam messages unfiltered",
    "body": "Overpayment and shipping-agent requests wasting time — or catching a new team member."
  },
  {
    "icon": "fa-solid fa-car",
    "title": "Vehicle details incomplete",
    "body": "Mileage, accident history and faults missing, so serious auto buyers move on."
  },
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Pickup terms unstated",
    "body": "No area, hours or delivery option, so every chat starts with the same questions."
  },
  {
    "icon": "fa-solid fa-snowflake",
    "title": "Seasonal stock mistimed",
    "body": "Winter tyres, snow equipment and garden lines posted after demand has peaked."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Stale, duplicated ads",
    "body": "Sold items still listed and near-identical ads competing across neighbouring cities."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No record of what sells",
    "body": "Ads renewed on habit, with no view of which cities, categories or prices earn messages."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Kijiji Account Management",
    "body": "City and category plan, posting schedule and the weekly renewal rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, descriptions and photo sets in English and French where needed."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Kijiji SEO & Discovery",
    "body": "Keyword and category choices for how Canadian buyers search locally.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Paid Visibility & Promotion",
    "body": "Bump and highlight features tested on proven ads, judged on messages.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Local Campaigns",
    "body": "Winter, moving season, garden and holiday demand planned by city."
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
    "body": "Pricing, pickup terms and reply templates that turn messages into pickups.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Message-to-sale tracking by city, plus routes into other channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Comparable local ads and asking prices by city",
      "Category rules, fees and visibility options",
      "Prohibited items and services checked before posting"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with item, brand, size and condition up front",
      "Honest condition notes, faults stated not buried",
      "Pickup area, hours and payment terms in the ad",
      "French versions written to sound local, not translated"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "One ad per item, city and category — no duplicates",
      "Vehicles with mileage and history structured",
      "Photo order: hero, scale, detail, flaws, paperwork",
      "Seasonal lines ready before Canadian demand peaks"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Messages tracked by city, category and price",
      "Renewal and bump timing managed within the rules",
      "Stale ads refreshed, repriced or retired",
      "Sold items deleted the same day"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — cities, categories and posting plan",
    "Renewals, bumps and sold-item deletion included",
    "Pricing monitored against comparable local ads"
  ],
  [
    "Message reply templates in English and French",
    "Viewing and pickup scheduling, no-show follow-up",
    "Local delivery coordination where offered"
  ],
  [
    "Paid-visibility maintenance and budgeting",
    "Reporting on messages, viewings, sales and fees",
    "Weekly optimization queued by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research in English and French search terms",
    "Titles with item, brand and key specification up front",
    "Correct city and category, which decide who sees the ad"
  ],
  [
    "Photo quality as the main click-through factor",
    "Freshness — renewed ads, not stale duplicates",
    "Complete details that survive grid comparison"
  ],
  [
    "Price position against same-city equivalents",
    "Seasonal titles refreshed ahead of local peaks",
    "Competitor ads tracked city by city"
  ]
];

const paidLists: string[][] = [
  [
    "Bump and highlight features tested on proven ads only",
    "Business ad packages assessed against enquiry volume",
    "No paid visibility behind weak photos or vague copy"
  ],
  [
    "Campaign timing around winter, moving and holiday peaks",
    "Services and jobs ads written to category norms",
    "Clearance support separated from evergreen lines"
  ],
  [
    "Spend judged on messages and completed sales",
    "Renewal cadence planned, not panicked",
    "Promotion measured against margin after ad fees"
  ]
];

const healthLists: string[][] = [
  [
    "Removed or flagged ads investigated and fixed",
    "Message backlog and unanswered-thread checks",
    "Scam-pattern screening in incoming messages"
  ],
  [
    "Sold-item deletion and duplicate-ad cleanup",
    "Price and availability accuracy across channels",
    "Vehicle history and paperwork accuracy"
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
    "img": "/images/can-ind-home.webp",
    "alt": "A bright living room with a grey sofa and garden views",
    "title": "Furniture & home goods"
  },
  {
    "img": "/images/can-ind-auto.webp",
    "alt": "A mechanic working under the open bonnet of a car",
    "title": "Autos & auto services"
  },
  {
    "img": "/images/can-ind-electronics.webp",
    "alt": "Headphones and speakers displayed on wooden shelves in a store",
    "title": "Electronics & audio"
  },
  {
    "img": "/images/can-ind-fashion.webp",
    "alt": "Colourful clothing on rails inside a boutique",
    "title": "Clothing & accessories"
  },
  {
    "img": "/images/can-ind-sports.webp",
    "alt": "A woman lifting a resistance band in a dark gym class",
    "title": "Sporting goods & fitness"
  },
  {
    "img": "/images/can-journey-delivery.webp",
    "alt": "A courier handing parcels to a customer beside a delivery van",
    "title": "Local delivery option"
  },
  {
    "img": "/images/can-channel-store.webp",
    "alt": "A smiling seller with a fragile-labelled box among clothing rails",
    "title": "Seller packing operation"
  },
  {
    "img": "/images/can-skyline.webp",
    "alt": "The Toronto skyline and CN Tower across the water at dusk",
    "title": "City-by-city Canadian reach"
  }
];

const creativeLists: string[][] = [
  [
    "Daylight photos of the actual item, never stock imagery",
    "Scale and dimension shots for furniture and equipment",
    "Faults, wear and damage photographed close up",
    "Labels, model numbers and paperwork included in frame"
  ],
  [
    "Consistent photo order across every ad",
    "Vehicle sets: exterior, interior, engine, winter tyres",
    "Seasonal creative that still reads as a local ad",
    "Short clips for running machinery and vehicles"
  ]
];

const journeyLabels = [
  "City board",
  "Ad view",
  "Message chat",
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
      "First photo that earns the tap in the grid",
      "Condition, dimensions and faults stated up front",
      "Pickup area, hours and payment terms in the ad"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Fast replies in the buyer's language",
      "Scam-aware payment and meeting routine",
      "Sold items deleted, no bait ads"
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
  "City & language",
  "Ads live",
  "Seasonal peak",
  "Bump & reprice",
  "Review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Canadian Demand Calendar",
    "items": [
      "Winter tyres, moving season, garden and holiday peaks",
      "Ads ready before neighbours start searching",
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
      "Paid visibility only behind proven ads",
      "Fresh photo sets ahead of peak weekends",
      "French and English versions timed together"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Messages, viewings and sales reviewed by city",
      "Margin after ad fees and delivery time",
      "Learnings fed into the next seasonal peak"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Cities, categories, ads, photos, pricing, language coverage and safety routine. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Same-city competitor and price research in English and French, plus ad-fee costs for your categories."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A city-by-city posting plan with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix photos, titles, condition notes and pickup terms before paying for visibility."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal pushes and selective bumps timed to local demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Removals, replies and sold-item hygiene weekly, then scaling into adjacent cities or channels."
  }
];

const fitRows = [
  {
    "goal": "Sell vehicles or bulky goods locally",
    "fit": "City-by-city listing management — photos, pricing, viewings and history detail."
  },
  {
    "goal": "Reach French-speaking buyers",
    "fit": "Local-sounding French ads and reply templates for Quebec and francophone markets."
  },
  {
    "goal": "Fix ads with no messages",
    "fit": "Listing optimization — first photo, title, price against neighbours and missing basics."
  },
  {
    "goal": "Use paid visibility profitably",
    "fit": "Bump and highlight testing on proven ads, judged on messages and margin."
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
    "fit": "Genuinely local ads per city, not duplicates that get removed."
  },
  {
    "goal": "Expand beyond Kijiji",
    "fit": "Multi-channel strategy across Facebook Marketplace, eBay and your own store."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-maple-leaf",
    "title": "Canadian Local Focus",
    "body": "Kijiji buyers compare same-city ads on photo, price and distance; we build ads that win that comparison."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Bilingual Where It Matters",
    "body": "French copy that sounds local, because translated ads read as out-of-town."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Honest Photography",
    "body": "Condition and faults shown plainly, because wasted viewings cost more than a slower sale."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Message Discipline",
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
    "body": "Messages and completed sales by city and category drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Margin after ad fees and delivery time — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Kijiji alongside Facebook Marketplace, eBay and your store, with stock kept in harmony."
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
    "name": "Lakeshore Home Clearance",
    "sub": "Kijiji — furniture & appliances, Ontario",
    "img": "/images/can-case-kitchenary.webp",
    "alt": "A white kitchen with red cookware on open shelves",
    "gallery": "Lakeshore seasonal ad refresh",
    "challenge": "Good stock buried under stale duplicates, with prices set without checking same-city ads.",
    "services": "Listings, pricing and renewal timing.",
    "strategy": "One compliant ad per city, daylight photo sets, and planned reductions on ageing lines.",
    "result": "More messages per ad and fewer wasted viewings, with clearance moving faster.",
    "metrics": [
      {
        "value": "More",
        "label": "Messages"
      },
      {
        "value": "Fewer",
        "label": "No-shows"
      },
      {
        "value": "Faster",
        "label": "Clearance"
      }
    ]
  },
  {
    "name": "NordSound Resale",
    "sub": "Kijiji — electronics & audio, bilingual listings",
    "img": "/images/can-case-vac.webp",
    "alt": "Black over-ear headphones on a bright yellow background",
    "gallery": "NordSound condition grading",
    "challenge": "Buyers distrusted condition claims, and English-only ads underperformed in francophone cities.",
    "services": "Grading, French copy and message templates.",
    "strategy": "Plain-English and French condition grades with flaw photos, and replies in the buyer's language.",
    "result": "Steadier sales in both language markets and fewer disputes at pickup.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Sales"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Broader",
        "label": "City reach"
      }
    ]
  },
  {
    "name": "Atelier Marchand",
    "sub": "Kijiji — clothing & home goods, Quebec",
    "img": "/images/can-case-nutriblend.webp",
    "alt": "Two people at a counter with a laptop and card reader among shelved boxes",
    "gallery": "Atelier local ad set",
    "challenge": "Seasonal lines posted after local demand peaked, and sold items left listed for weeks.",
    "services": "Seasonal campaigns and ad hygiene.",
    "strategy": "Plan French-first ads ahead of moving and holiday peaks, delete sold items same day, and bundle related goods.",
    "result": "Larger local baskets and a cleaner, more trusted seller presence.",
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
    <div className="kij-card-head">
      <span className="kij-tile kij-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="kij-list-card">
      <div className="kij-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function KijijiSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero kij-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-maple-leaf">Kijiji Seller Management</Pill>
              <h1>Kijiji Seller Management for Canadian Local Sales</h1>
              <p className="lead">Kijiji is Canada's homegrown classifieds board — local listings for vehicles, furniture, electronics, housing, jobs and services, browsed city by city in English and, in Quebec and francophone markets, in French. Buyers message through the platform and usually collect in person, so there is no checkout or delivery network to hide behind. We manage Kijiji on its own terms: the right city and category, honest bilingual-ready listings where your market needs them, and paid visibility only where it earns its keep.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row kij-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kijiji audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="kij-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/can-hero.webp"
                  alt="A seller taping a shipping label onto a cardboard box among parcels"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="kij-hero-stats">
                {heroStats.map((s) => (
                  <div className="kij-hero-stat" key={s.label}>
                    <span className="kij-hero-stat-icon">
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
      <section className="section kij-page">
        <div className="container">
          <div className="kij-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Kijiji seller challenges we solve</h2>
            <p className="lead">Kijiji rewards ads that read like a real local seller — clear photos, honest condition, fair same-city price and a fast reply in the buyer's language. Most stalled sellers have a presentation or trust problem long before demand is the issue.</p>
          </div>
          <div className="kij-prob-grid">
            {problems.map((pr) => (
              <article className="kij-prob-card" key={pr.title}>
                <span className="kij-tile kij-tile-orange kij-tile-lg">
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
      <section className="section section-soft kij-page">
        <div className="container">
          <div className="kij-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Kijiji services</h2>
            <p className="lead">Eight services covering the whole Canadian classifieds operation. On Kijiji, city, category and language gate everything else, so that is where the work starts.</p>
          </div>
          <div className="kij-services-grid">
            {services.map((sv) => (
              <article className="kij-service-card" key={sv.num}>
                <p className="kij-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="kij-closing">Selling locally elsewhere too? See <Link href="/ebay-store-management/">eBay</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft kij-page">
        <div className="container">
          <div className="kij-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Classifieds account &amp; listing management</h2>
            <p className="lead">The daily operational work. Reply speed and ad hygiene are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="kij-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Kijiji.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section kij-page">
        <div className="container">
          <div className="kij-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Listing work is unusually front-loaded, because local buyers judge the photo, condition and price before they ever send a message.</p>
          </div>
          <div className="kij-ops-grid">
            {catalogCards.map((c) => (
              <article className="kij-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kij-closing">On the last few sellers we took on, most furniture ads omitted dimensions. Adding them is usually free enquiries.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft kij-page">
        <div className="container">
          <div className="kij-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Kijiji search &amp; organic visibility</h2>
            <p className="lead">Discovery is the city board itself: category browsing, keyword search in two languages and grid comparison. Keywords alone address one of three.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="kij-closing">Classifieds search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  kij-page">
        <div className="container">
          <div className="kij-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Kijiji advertising &amp; paid growth</h2>
            <p className="lead">Paid levers are optional visibility features and business ad packages, not ad auctions. Spending them on proven ads matters more than volume.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="kij-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft kij-page">
        <div className="container">
          <div className="kij-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in a classifieds grid. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="kij-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="kij-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="kij-bullets-card">
            <div className="kij-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="kij-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section kij-page kij-navy">
        <div className="container">
          <div className="kij-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">There is no checkout to optimize, so the work is everything upstream — and on Kijiji, photo, price and distance do much of the selling.</p>
          </div>
          <div className="kij-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="kij-journey-item">
                <h4 className="kij-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right kij-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kij-conv-grid">
            {conversionCards.map((c) => (
              <article className="kij-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list kij-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="kij-closing kij-closing-navy">A seller who only moves stock on deep discounts trains neighbours to wait. Building fair-price visibility is often worth more than bigger cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  kij-page">
        <div className="container">
          <div className="kij-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Removals, reply times and posting-rule compliance affect whether your ads stay visible at all.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section kij-page">
        <div className="container">
          <div className="kij-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Canadian demand concentrates around winter preparation, moving season, spring garden and home refresh, and the holidays. Planning ads and viewing capacity around them decides a large share of the year.</p>
          </div>
          <div className="kij-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="kij-timeline-item">
                <h4 className="kij-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right kij-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kij-ops-grid">
            {campaignCards.map((c) => (
              <article className="kij-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kij-closing">Peak weekends are won on ad and viewing preparation, not last-minute price cuts. Treating moving season as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft kij-page">
        <div className="container">
          <div className="kij-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Kijiji growth process</h2>
            <p className="lead">Six steps. City, language and listing quality sit at the front, because nothing else can start until ads are compliant and presentable.</p>
          </div>
          <div className="kij-steps-grid">
            {steps.map((st) => (
              <article className="kij-step-card" key={st.num}>
                <p className="kij-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="kij-closing">Paying to bump a weak ad harder is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section kij-page">
        <div className="container">
          <div className="kij-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Kijiji services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="kij-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`kij-compare-row${i % 2 === 1 ? " kij-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft kij-page">
        <div className="container">
          <div className="kij-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Kijiji</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="kij-why-grid">
            {whyUs.map((w) => (
              <article className="kij-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section kij-page">
        <div className="container">
          <div className="kij-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Kijiji results &amp; case studies</h2>
            <p className="lead">Three sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="kij-case-grid">
            {cases.map((c) => (
              <article className="kij-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="kij-case-sub">{c.sub}</p>
                <Image className="kij-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="kij-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="kij-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="kij-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="kij-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="kij-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="kij-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="kij-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row kij-case-btns">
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
      <section className="section kij-page">
        <div className="container">
          <div className="kij-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Kijiji FAQs</h2>
            <p className="lead">Eight questions that come up in most Kijiji conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section kij-page final-cta-blue kij-cta">
        <div className="container">
          <h2>Find out what your stock could do on Kijiji</h2>
          <p className="lead">Book a Kijiji audit. We will review cities, categories, ads, photos, pricing, language coverage and safety routine, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row kij-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kijiji audit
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
