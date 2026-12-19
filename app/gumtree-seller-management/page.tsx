import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Gumtree Seller Management Agency | UK, Australia & South Africa Classifieds",
  description: "Gumtree seller management for local dealers and businesses: UK, Australian and South African classifieds listings, motors and property ads, featured boosts, chat response and safe local pickup.",
  alternates: { canonical: "https://dazzlecommerce.com/gumtree-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/gumtree-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Gumtree Seller Management Agency | UK, Australia & South Africa Classifieds",
    description: "Gumtree seller management for local dealers and businesses: UK, Australian and South African classifieds listings, motors and property ads, featured boosts, chat response and safe local pickup.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gumtree Seller Management Agency | UK, Australia & South Africa Classifieds",
    description: "Gumtree seller management for local dealers and businesses: UK, Australian and South African classifieds listings, motors and property ads, featured boosts, chat response and safe local pickup.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Where does Gumtree operate, and can anyone sell?",
    "a": "Gumtree's main markets are the UK, Australia and South Africa, each a separate local site. Private sellers can list in most categories, and businesses can use business accounts and packages where offered. Buyers expect a local seller and in-person collection in most categories, so a local presence matters."
  },
  {
    "q": "How do Gumtree fees and featured ads work?",
    "a": "Many private listings are free, with paid featured placements, bumps and business packages on top; motors, property and jobs often have their own fee structures, varying by country. We model paid visibility against completed local sales rather than quoting generic rates."
  },
  {
    "q": "What categories fit Gumtree best?",
    "a": "Motors, furniture and home goods, property to rent, jobs and local services are the classic strengths. If your range needs national shipping and checkout, a transactional marketplace may fit better — we will say so before you spend."
  },
  {
    "q": "Why do our ads get views but no messages?",
    "a": "Usually locality and trust: vague location, one poor photo, missing condition or specification detail, or a price out of line with nearby ads. Buyers compare local listings quickly and skip ads that withhold detail."
  },
  {
    "q": "Who handles collection, delivery and payment?",
    "a": "In most categories buyer and seller arrange it between themselves — there is no platform checkout behind the deal. We set clear collection points, delivery radius and payment guidance in every ad, with safety routines for viewings and high-value items."
  },
  {
    "q": "How do we avoid scams on Gumtree?",
    "a": "Watch for fake payment confirmations, courier-collection and overpayment tricks; keep communication on-platform where possible, meet in safe public places and never release goods against unverified payment. We build these checks into your message routine."
  },
  {
    "q": "Who owns the Gumtree account and ads?",
    "a": "You do, always. The account, ads and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Gumtree alongside OLX and our own store?",
    "a": "Yes. One catalogue and stock pool can serve several classifieds channels, with pricing and area targeting planned per market. See our OLX and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Local",
    "label": "Distance-based search"
  },
  {
    "icon": "fa-solid fa-car",
    "value": "Motors",
    "label": "Cars, vans & parts"
  },
  {
    "icon": "fa-solid fa-comments",
    "value": "Message-led",
    "label": "Enquiries & viewings"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Safer",
    "label": "Screened, honest ads"
  }
];

const heroChecks = [
  "Local first: Gumtree buyers search by distance, so ads are targeted to the cities and suburbs you can actually serve",
  "Honest classifieds craft — real photos, condition and faults stated, collection and delivery terms clear before the first message",
  "Featured and bump spend modelled against completed local sales, not page views"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Location too vague",
    "body": "Ads pinned to a county or capital city when buyers filter by distance from home, so the right people never see them."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photos that undersell",
    "body": "One dark phone photo of a car or sofa beside sellers showing every angle, faults included."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow replies",
    "body": "Gumtree buyers message several sellers; the first credible answer books the viewing."
  },
  {
    "icon": "fa-solid fa-car",
    "title": "Motors ads missing detail",
    "body": "No mileage, service history, MOT or registration detail where buyers expect it, so enquiries stall."
  },
  {
    "icon": "fa-solid fa-house",
    "title": "Property ads without essentials",
    "body": "Rentals missing deposit, bills, availability date or room detail, drawing unsuitable enquiries."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing off local market",
    "body": "Prices set nationally while the same item fetches very different money suburb by suburb."
  },
  {
    "icon": "fa-solid fa-user-secret",
    "title": "Scams and time-wasters",
    "body": "Fake payment confirmations, courier tricks and viewing no-shows with no screening routine."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Featured spend spread thin",
    "body": "Bumps and featured slots bought on everything instead of the listings with margin and demand."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Duplicate and stale ads",
    "body": "Sold items left live and the same stock reposted, risking moderation and buyer frustration."
  },
  {
    "icon": "fa-solid fa-briefcase",
    "title": "Trading as a private seller",
    "body": "A business hiding behind a personal profile where a business account would build more trust."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Collection terms unclear",
    "body": "No stated collection point, delivery radius or cost, so chats die at the logistics question."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No view of what sold",
    "body": "Views counted, completed sales and viewings not — no idea which areas actually perform."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Gumtree Account Management",
    "body": "Business account setup where it fits, location strategy and the weekly listing and message rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Ad titles, attributes, condition detail and photo sets completed for local search and comparison."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Gumtree SEO & Discovery",
    "body": "Keyword research for how buyers search motors, property, furniture and services near home.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Boosts & Paid Visibility",
    "body": "Featured, bump and homepage visibility where offered, budgeted by area and margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Local Campaigns",
    "body": "Moving season, student intake, spring clear-outs and local demand peaks planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Real-condition photography that builds trust on used cars, furniture and equipment.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Enquiry & Conversion Optimization",
    "body": "Message scripts, response-time discipline and viewing arrangements that close local sales safely.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Enquiries, viewings and completed sales by area, plus a route into adjacent classifieds channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from local buyer search behaviour",
      "Competitor ad and price analysis by town and suburb",
      "Category and attribute requirement mapping for motors, property and goods"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with make, model and key specification up front",
      "Condition, mileage, age and faults stated plainly",
      "Collection area, delivery radius and payment terms in every ad",
      "Copy written for buyers comparing nearby ads on a phone"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Stock grouped the way buyers filter — fuel, gearbox, rooms, size",
      "Location targeting matched to real collection behaviour",
      "Photo standards: real item, every angle, defects shown",
      "Core range versus one-off used stock kept clearly separate"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Enquiry and sell-through tracking by ad, area and price band",
      "Message drop-off analysis feeding ad fixes",
      "Stale-ad refresh, reprice and re-photo cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — business profile, locations and verification where offered",
    "Ad publishing, renewal and expiry management by area",
    "Pricing checks against comparable local listings"
  ],
  [
    "Message handling within agreed response windows",
    "Viewing and collection coordination, with safe-meeting guidance",
    "Sold-item removal and duplicate-ad cleanup"
  ],
  [
    "Featured and bump maintenance by listing",
    "Reporting on enquiries, viewings and completed sales by area",
    "Weekly optimization queued by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from local buyer search behaviour",
    "Title optimization with model and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Correct category and subcategory placement",
    "Freshness and renewal timing so ads stay near the top",
    "Photo quality as a click-through factor in ad grids"
  ],
  [
    "Price position against comparable ads nearby",
    "Seasonal ad refreshes ahead of local demand peaks",
    "Competitor tracking across Gumtree and rival classifieds"
  ]
];

const paidLists: string[][] = [
  [
    "Featured and bump selection by margin, stock and local demand",
    "Visibility tested category by category, area by area",
    "Bundle offers that raise the value of a collection trip"
  ],
  [
    "Spend timed to moving season, student intake and payday",
    "Ad photos and titles refreshed before boosting, not after",
    "New-area launch support separated from evergreen trading"
  ],
  [
    "Boost cost modelled against completed sales, not clicks",
    "Budget split across UK, Australian or South African areas by sell-through",
    "Promotion measured on net margin after delivery costs"
  ]
];

const healthLists: string[][] = [
  [
    "Ad status monitoring — rejected, flagged or expired listings",
    "Account standing and business-profile status",
    "Reply-time tracking against agreed windows"
  ],
  [
    "Scam-pattern screening: fake payments, courier and overpayment tricks",
    "No-show and failed-viewing tracking by area",
    "Pricing monitoring against local competitors"
  ],
  [
    "Category-rule and prohibited-item compliance",
    "Featured spend versus completed-sale tracking",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/uk-ind-auto.webp",
    "alt": "A mechanic inspecting a car engine with the bonnet open",
    "title": "Motors & vehicles"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "A bright living room with a grey sofa and garden views",
    "title": "Furniture & home"
  },
  {
    "img": "/images/fur-hero.webp",
    "alt": "A calm living room with a light sofa, shelving and large windows",
    "title": "Property & rentals"
  },
  {
    "img": "/images/lon-tower-bridge.webp",
    "alt": "Tower Bridge in London seen through an archway at sunset",
    "title": "London & UK local"
  },
  {
    "img": "/images/uk-channel-store.webp",
    "alt": "A smartphone, computer mouse and miniature shopping trolley on teal",
    "title": "Phones & electronics"
  },
  {
    "img": "/images/aus-market-sydney.webp",
    "alt": "Sydney harbour and skyline lit up at night",
    "title": "Australia local"
  },
  {
    "img": "/images/bri-skyline.webp",
    "alt": "Aerial view of Brisbane, its river and bridges in daylight",
    "title": "City-by-city targeting"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A man handing a parcel to a woman beside a white van",
    "title": "Collection & delivery"
  }
];

const creativeLists: string[][] = [
  [
    "Real photos of the actual item, never stock shots on used goods",
    "Condition close-ups that prevent disputes at collection",
    "Dimension graphics for furniture and appliances",
    "Room-by-room sets for property and rentals"
  ],
  [
    "Consistent photo sets across every listing and area",
    "Seasonal campaign creative for local demand peaks",
    "Business branding kept within Gumtree ad rules",
    "Short walkaround clips for cars and high-value items"
  ]
];

const journeyLabels = [
  "Local search",
  "Ad page",
  "Message enquiry",
  "Viewing & collection"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ads in the same area",
      "Range split between core stock and one-off used items",
      "Negotiation room planned, not improvised in messages"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Photos that survive grid comparison on a phone",
      "Condition and specification clarity up front",
      "Location and availability kept honest"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Business profile and verification where available",
      "Fast, polite replies that book the viewing",
      "Safe meeting and payment guidance in every deal"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Fresh stock alerts for repeat local buyers",
      "Accessories, parts and spares offered with the main item",
      "Fair dealing that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Ads & trust ready",
  "Boost window",
  "Peak demand",
  "Follow-up",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Local Demand Calendar",
    "items": [
      "Moving, student and seasonal peaks mapped by area",
      "Ranges built around local life events",
      "Stock and staffing planned against message volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Featured construction with modelled net margin",
      "Markdown cadence by item age, not blanket cuts",
      "Price monitoring across rival classifieds during peaks"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for peak windows in proven areas",
      "Photo and title refresh ahead of demand surges",
      "New-category support inside peak traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after boosts, delivery and failed viewings",
      "Completed-sale quality from peak buyers",
      "Learnings fed into the next area's plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account type, locations, ad quality, pricing, photos, reply speed and safety routines. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local keyword research, competitor ad analysis by area, plus a margin model with boost and delivery costs in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around local demand peaks, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix ad titles, attributes, photos and condition detail before buying visibility."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Featured placements and bumps timed to local peaks, scaled into proven areas."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Messages, moderation and completed sales monitored weekly, then scaling — more areas or categories."
  }
];

const fitRows = [
  {
    "goal": "Launch or relaunch locally",
    "fit": "Account setup — business profile, location strategy and ad templates for your areas."
  },
  {
    "goal": "Fix ads that get views but no messages",
    "fit": "Listing management — titles, photos, condition detail and price position by area."
  },
  {
    "goal": "Improve local discovery",
    "fit": "Gumtree SEO plus category, attribute and distance-filter completeness."
  },
  {
    "goal": "Increase completed sales",
    "fit": "Ad optimization plus reply discipline plus featured spend, in that order."
  },
  {
    "goal": "Win moving or student season",
    "fit": "Stock, ad refresh and boost planning for your area's biggest weeks."
  },
  {
    "goal": "Reduce scams and no-shows",
    "fit": "Buyer screening, safe-meeting guidance and payment routines that protect staff."
  },
  {
    "goal": "Clear slow stock",
    "fit": "Reprice, re-photo and bundle offers for aged items, area by area."
  },
  {
    "goal": "Expand across classifieds",
    "fit": "Multi-channel strategy across Gumtree, OLX and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Locality First",
    "body": "Gumtree buyers filter by distance, and we target the areas you can genuinely serve."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Model",
    "body": "No checkout stands behind most deals; we build the trust and routines that close them safely."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Condition Honesty",
    "body": "Used-goods detail treated as conversion work, not a liability to hide."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "We Protect Reply Time",
    "body": "Response speed monitored weekly, because the first credible reply books the viewing."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Safety Routines Built In",
    "body": "Scam screening and safe collection guidance on every deal, not after an incident."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Enquiries, viewings and completed sales by area drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after boosts and delivery — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Gumtree alongside OLX, eBay and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Northgate Sofa Co.",
    "sub": "Gumtree — furniture, UK",
    "img": "/images/fur-acquisition-2.webp",
    "alt": "Fabric and material samples in red, teal and houndstooth with a golf ball for scale",
    "gallery": "Northgate fabric & condition sets",
    "challenge": "Good stock, weak ads: one photo per sofa, no dimensions and a county-wide location, so messages came from buyers an hour away.",
    "services": "Ad catalogue, photography and area targeting.",
    "strategy": "Rebuild every ad with dimension graphics, fabric close-ups and town-level targeting, then feature only the fastest-moving lines.",
    "result": "More qualified messages per listing and faster stock turn in the pilot towns.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Qualified enquiries"
      },
      {
        "value": "Faster",
        "label": "Stock turn"
      },
      {
        "value": "Fewer",
        "label": "Wasted messages"
      }
    ]
  },
  {
    "name": "Harbour Motors",
    "sub": "Gumtree — used cars, Australia",
    "img": "/images/aut-acquisition.webp",
    "alt": "A mechanic leaning over a car engine with the bonnet open",
    "gallery": "Harbour motors ad rebuild",
    "challenge": "Cars listed without service history or registration detail, replies taking a day, and viewings lost to faster dealers.",
    "services": "Motors listings, reply discipline and featured planning.",
    "strategy": "Complete attribute sets, walkaround photo routines and same-hour replies, with featured spend on proven price bands.",
    "result": "Steadier viewing bookings and fewer price-only hagglers.",
    "metrics": [
      {
        "value": "More",
        "label": "Viewings booked"
      },
      {
        "value": "Faster",
        "label": "Replies"
      },
      {
        "value": "Steadier",
        "label": "Sale prices"
      }
    ]
  },
  {
    "name": "CityNest Lettings",
    "sub": "Gumtree — property to rent, UK",
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing a shoe into a box among stacked parcels and a laptop",
    "gallery": "CityNest rental ad refresh",
    "challenge": "Rental ads missing deposit, bills and availability detail, drawing unsuitable enquiries and viewing no-shows.",
    "services": "Property listings, screening and seasonal planning.",
    "strategy": "Essentials-first ad templates, pre-viewing screening questions and student-season timing.",
    "result": "Better-matched enquiries and fewer wasted viewings through intake season.",
    "metrics": [
      {
        "value": "Better",
        "label": "Enquiry quality"
      },
      {
        "value": "Fewer",
        "label": "No-shows"
      },
      {
        "value": "Faster",
        "label": "Lets agreed"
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
    <div className="gmt-card-head">
      <span className="gmt-tile gmt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="gmt-list-card">
      <div className="gmt-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function GumtreeSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero gmt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Gumtree Seller Management</Pill>
              <h1>Gumtree Seller Management for Local Classifieds Sellers</h1>
              <p className="lead">Gumtree is the local noticeboard that went digital — cars, vans, furniture, property to rent, jobs and services advertised city by city in the UK, Australia and South Africa. There is no central checkout for most categories: buyers search near home, message the seller and collect in person. That makes Gumtree a trust and locality game. We run it that way — precise location targeting, honest condition detail, business-seller presentation where it helps, and replies fast enough to win the buyer who messaged three sellers at once.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row gmt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Gumtree audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="gmt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/uk-market.webp"
                  alt="Aerial view of London and the River Thames under a cloudy sky"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="gmt-hero-stats">
                {heroStats.map((s) => (
                  <div className="gmt-hero-stat" key={s.label}>
                    <span className="gmt-hero-stat-icon">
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
      <section className="section gmt-page">
        <div className="container">
          <div className="gmt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Gumtree seller challenges we solve</h2>
            <p className="lead">Gumtree rewards sellers who look nearby, specific and trustworthy. Most stalled accounts have a locality, presentation or response-time problem long before price is the issue.</p>
          </div>
          <div className="gmt-prob-grid">
            {problems.map((pr) => (
              <article className="gmt-prob-card" key={pr.title}>
                <span className="gmt-tile gmt-tile-orange gmt-tile-lg">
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
      <section className="section section-soft gmt-page">
        <div className="container">
          <div className="gmt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Gumtree services</h2>
            <p className="lead">Eight services covering the whole local classifieds operation. On Gumtree, locality, trust and reply speed gate everything else, so that is where the work starts.</p>
          </div>
          <div className="gmt-services-grid">
            {services.map((sv) => (
              <article className="gmt-service-card" key={sv.num}>
                <p className="gmt-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="gmt-closing">Selling on classifieds elsewhere too? See <Link href="/olx-seller-management/">OLX</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft gmt-page">
        <div className="container">
          <div className="gmt-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Classifieds account &amp; store management</h2>
            <p className="lead">The daily operational work. Reply speed and ad freshness are the two things that most often hold a Gumtree seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="gmt-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Gumtree.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section gmt-page">
        <div className="container">
          <div className="gmt-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Ad listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work on Gumtree means ad quality at volume: complete attributes and honest condition detail are what distance filters and buyers judge first.</p>
          </div>
          <div className="gmt-ops-grid">
            {catalogCards.map((c) => (
              <article className="gmt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="gmt-closing">On the last few Gumtree accounts we took on, most ads never stated a collection area. Adding one cut wasted messages immediately.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft gmt-page">
        <div className="container">
          <div className="gmt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Gumtree search &amp; organic visibility</h2>
            <p className="lead">Gumtree discovery is local search, category browsing, distance filters and recency. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="gmt-closing">Classifieds search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  gmt-page">
        <div className="container">
          <div className="gmt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Gumtree advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on Gumtree centre on featured placements, bumps and business packages, varying by country and category. Area selection and timing matter more than total spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="gmt-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft gmt-page">
        <div className="container">
          <div className="gmt-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Ad photos &amp; classifieds creative</h2>
            <p className="lead">Photos are the storefront in classifieds comparison, especially on used goods. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="gmt-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="gmt-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="gmt-bullets-card">
            <div className="gmt-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="gmt-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section gmt-page gmt-navy">
        <div className="container">
          <div className="gmt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; enquiry optimization</h2>
            <p className="lead">There is no Gumtree checkout to optimise in most categories, so conversion means everything upstream — and on Gumtree, locality, honest detail and reply speed do most of the selling.</p>
          </div>
          <div className="gmt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="gmt-journey-item">
                <h4 className="gmt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right gmt-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="gmt-conv-grid">
            {conversionCards.map((c) => (
              <article className="gmt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list gmt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="gmt-closing gmt-closing-navy">A seller who only competes on price trains buyers to haggle harder. Building a trusted local profile is often worth more than another discount.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  gmt-page">
        <div className="container">
          <div className="gmt-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Account health, safety &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ad moderation, account standing and scam prevention affect whether you can trade at all, not just how well.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section gmt-page">
        <div className="container">
          <div className="gmt-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">Gumtree demand follows local life — moving season, student intake, spring clear-outs, new-year fitness and payday cycles. Planning stock and boosts around them decides a large share of the year.</p>
          </div>
          <div className="gmt-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="gmt-timeline-item">
                <h4 className="gmt-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right gmt-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="gmt-ops-grid">
            {campaignCards.map((c) => (
              <article className="gmt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="gmt-closing">Peak moments are won on ad quality and reply capacity, not last-minute price cuts. Treating student intake as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft gmt-page">
        <div className="container">
          <div className="gmt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Gumtree growth process</h2>
            <p className="lead">Six steps. Locality, trust and ad quality sit at the front, because nothing else can start until buyers nearby can find and believe your ads.</p>
          </div>
          <div className="gmt-steps-grid">
            {steps.map((st) => (
              <article className="gmt-step-card" key={st.num}>
                <p className="gmt-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="gmt-closing">Boosting weak ads harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section gmt-page">
        <div className="container">
          <div className="gmt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Gumtree services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="gmt-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`gmt-compare-row${i % 2 === 1 ? " gmt-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft gmt-page">
        <div className="container">
          <div className="gmt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Gumtree</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="gmt-why-grid">
            {whyUs.map((w) => (
              <article className="gmt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section gmt-page">
        <div className="container">
          <div className="gmt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Gumtree results &amp; case studies</h2>
            <p className="lead">Three local sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="gmt-case-grid">
            {cases.map((c) => (
              <article className="gmt-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="gmt-case-sub">{c.sub}</p>
                <Image className="gmt-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="gmt-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="gmt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="gmt-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="gmt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="gmt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="gmt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="gmt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row gmt-case-btns">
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
      <section className="section gmt-page">
        <div className="container">
          <div className="gmt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Gumtree FAQs</h2>
            <p className="lead">Eight questions that come up in most Gumtree conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section gmt-page final-cta-blue gmt-cta">
        <div className="container">
          <h2>Find out what your stock could do on Gumtree</h2>
          <p className="lead">Book a Gumtree audit. We will review account type, locations, ad quality, pricing, photos, reply speed and safety routines, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row gmt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Gumtree audit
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
