import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Facebook Marketplace Seller Management | Local & Shipped Listings",
  description: "Facebook Marketplace seller management for local pickup and shipped Commerce listings: listing quality, Messenger response, pricing, safety checks and a clear line from Facebook Shops.",
  alternates: { canonical: "https://dazzlecommerce.com/facebook-marketplace-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/facebook-marketplace-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Facebook Marketplace Seller Management | Local & Shipped Listings",
    description: "Facebook Marketplace seller management for local pickup and shipped Commerce listings: listing quality, Messenger response, pricing, safety checks and a clear line from Facebook Shops.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Facebook Marketplace Seller Management | Local & Shipped Listings",
    description: "Facebook Marketplace seller management for local pickup and shipped Commerce listings: listing quality, Messenger response, pricing, safety checks and a clear line from Facebook Shops.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Facebook Marketplace the same as Facebook Shops?",
    "a": "No. Marketplace is a classifieds-style feed where buyers browse local listings and message sellers; Facebook Shops is a branded storefront catalogue on your Page and Instagram. Shipped Commerce listings can appear in Marketplace, but the buying behaviour, listing format and fulfilment expectations differ, so we manage them as separate channels with separate copy."
  },
  {
    "q": "Can a business sell on Facebook Marketplace?",
    "a": "Yes, in many cases, but the route matters. Local listings are typically posted from a personal profile or Page depending on setup, while shipped listings with checkout require Commerce eligibility, a catalogue and compliance with Meta commerce policies. Availability varies by country and category, and some goods are restricted or prohibited outright."
  },
  {
    "q": "What fees does Facebook Marketplace charge?",
    "a": "Local pickup listings are generally free to post, and payment is arranged between buyer and seller. Shipped orders through checkout generally carry a selling fee based on the order total, plus any shipping you offer. Fees and eligibility change over time and by country, so we model margin on the terms in your account rather than quoting a generic rate."
  },
  {
    "q": "Why do my listings get views but no messages?",
    "a": "Usually the first photo, price against nearby equivalents, or missing basics — condition, dimensions, pickup area and whether delivery is possible. Marketplace buyers skim a grid of local options; listings that withhold detail or look like stock-photo ads get skipped for a neighbour's clearer post."
  },
  {
    "q": "How do we avoid scams and no-shows?",
    "a": "Keep communication in Messenger, be wary of overpayment, gift-card and off-platform payment requests, verify shipped orders in your seller tools before dispatch, and agree a public, daytime pickup plan for local sales. We build these checks into your reply templates and handover routine."
  },
  {
    "q": "Should we offer shipping or local pickup only?",
    "a": "Bulky, fragile or one-off items usually suit local pickup; smaller repeatable stock can suit shipped listings if you are eligible and margins cover fees, packaging and returns. Many sellers run both, with different pricing and copy for each."
  },
  {
    "q": "Who owns the listings and buyer conversations?",
    "a": "You do. Listings, ratings and Messenger threads sit with your profile, Page and commerce account. We work with the access you grant and document templates and pricing logic so they stay with your business."
  },
  {
    "q": "Can Marketplace run alongside our store and other channels?",
    "a": "Yes. Marketplace often works best as a local discovery and clearance channel beside your own store, Facebook Shops and marketplaces like eBay, provided stock, pricing and pickup promises are kept in sync so channels do not contradict each other."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Local",
    "label": "Pickup-first browsing"
  },
  {
    "icon": "fa-solid fa-comments",
    "value": "Faster",
    "label": "Messenger replies"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Shipped",
    "label": "Where eligible"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Safer",
    "label": "Scam-aware selling"
  }
];

const heroChecks = [
  "Marketplace is not Shops: we keep local classifieds-style listings separate from your Facebook Shops storefront, and use each for what it does best",
  "Honest eligibility first: shipped Commerce listings, checkout and seller tools depend on country, account and category — we check what you can actually use before planning around it",
  "Listings written for nearby buyers comparing photos, condition, price and distance, with pickup and delivery terms stated plainly"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-shop-slash",
    "title": "Confused with Shops",
    "body": "Treating Marketplace like a storefront catalogue, then wondering why local buyers do not behave like website shoppers."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Weak first photo",
    "body": "Dark, cluttered or stock imagery losing the grid comparison against a neighbour's phone photo."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Priced without local context",
    "body": "Asking national retail prices in a local feed where buyers compare three similar sofas within a short drive."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow Messenger replies",
    "body": "Interested buyers messaging the next seller while your reply waits until tomorrow."
  },
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Pickup terms unclear",
    "body": "No area, hours or delivery option stated, so every conversation starts with the same three questions."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Scam messages unfiltered",
    "body": "Overpayment and off-platform payment requests wasting time — or worse, catching a new team member."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Condition overstated",
    "body": "'Like new' items with undisclosed wear, producing disputes, bad ratings and wasted pickups."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Shipping promised loosely",
    "body": "Shipped listings offered before eligibility, packaging and returns costs were checked."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Duplicate, stale listings",
    "body": "Sold items still live and near-identical posts competing with each other in the same feed."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Dimensions missing",
    "body": "Furniture and appliances listed without measurements, so buyers cannot tell if it fits."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasonal stock mistimed",
    "body": "Garden, heating and moving-season lines posted after local demand has already peaked."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No view of what sells",
    "body": "Listings renewed on habit, with no record of which categories, prices or photos earn messages."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Facebook Marketplace Account Management",
    "body": "Eligibility, listing setup and the weekly rhythm for local and shipped selling.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, condition, attributes and photo sets written for local comparison."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Marketplace SEO & Discovery",
    "body": "Keyword and category choices for how nearby buyers actually search.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Boosts & Paid Promotion",
    "body": "Listing boosts and Meta ads where eligible, judged on messages and margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Local Campaigns",
    "body": "Moving season, garden, back-to-school and holiday demand planned locally."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Honest, bright photo sets that show condition and scale at a glance.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Enquiry Optimization",
    "body": "Pricing, pickup terms and reply templates that turn views into pickups.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Message-to-sale tracking, plus the route into Shops and other channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Local competitor listings and asking prices nearby",
      "Category and attribute requirements for your goods",
      "Restricted and prohibited items checked before listing"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with item, brand, size and condition up front",
      "Honest condition notes, flaws photographed not hidden",
      "Pickup area, delivery options and payment terms stated",
      "Copy written for neighbours, not catalogue shoppers"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Local one-offs separated from shipped repeatable stock",
      "Variants and bundles grouped the way buyers filter",
      "Photo order: hero, scale, detail, flaws, label",
      "Seasonal lines ready before local demand peaks"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Views-to-messages tracked by listing and category",
      "Price adjustments against nearby equivalents",
      "Stale listings refreshed, renewed or retired",
      "Sold items marked sold the same day"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account setup — profile, Page and Commerce eligibility checked",
    "Listing maintenance, renewals and sold-item cleanup included",
    "Pricing monitored against nearby comparable listings"
  ],
  [
    "Messenger response templates within agreed hours",
    "Pickup scheduling and no-show follow-up routine",
    "Shipped-order dispatch and tracking where eligible"
  ],
  [
    "Boost and promotion maintenance where used",
    "Reporting on messages, pickups, shipped sales and margin",
    "Weekly optimization queued by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from how local buyers describe items",
    "Titles with item, brand and key specification up front",
    "Correct category and attributes, which feed filtering"
  ],
  [
    "Location accuracy so you appear in the right local feed",
    "First-photo quality as the main click-through factor",
    "Seller ratings and response speed as standing signals"
  ],
  [
    "Price position against nearby equivalents",
    "Freshness — renewed and updated listings, not stale posts",
    "Seasonal titles refreshed ahead of local peaks"
  ]
];

const paidLists: string[][] = [
  [
    "Listing boosts tested on proven, well-priced items only",
    "Meta ads driving to Shops or store where that fits better",
    "Budget split between local reach and shipped listings"
  ],
  [
    "Campaign timing around moving, garden and holiday peaks",
    "Creative that looks like a real listing, not a stock ad",
    "Clearance support separated from evergreen lines"
  ],
  [
    "Boost spend judged on messages and completed sales",
    "No paid push behind listings with weak photos or pricing",
    "Promotion measured against margin after fees and delivery"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, response time and buyer feedback monitoring",
    "Listing status — removed, flagged or policy-risk posts",
    "Messenger backlog and unanswered-thread checks"
  ],
  [
    "Scam-pattern screening in incoming messages",
    "Shipped-order dispatch, tracking and returns where eligible",
    "Stock accuracy between Marketplace and other channels"
  ],
  [
    "Commerce policy and restricted-items awareness",
    "Pickup safety routine reviewed with your team",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A pale styled living room with curved white chairs and a sofa",
    "title": "Furniture listing presentation"
  },
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing electronics and cameras in a store",
    "title": "Electronics & tech listings"
  },
  {
    "img": "/images/usa-ind-home.webp",
    "alt": "A grey sofa beside floor-to-ceiling windows overlooking a city",
    "title": "Home goods in situ"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "Workers loading boxed furniture into a truck on a city street",
    "title": "Local delivery & pickup"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A phone, mouse, stylus and earbuds laid out on a desk",
    "title": "Small tech, shown clearly"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "title": "Kitchen & appliances"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a van",
    "title": "Shipped order handover"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing shoes into boxes among stacked parcels",
    "title": "Seller packing operation"
  }
];

const creativeLists: string[][] = [
  [
    "Bright first photo taken in real light, not stock imagery",
    "Scale and dimension shots for furniture and appliances",
    "Flaws and wear photographed honestly, close up",
    "Labels, model numbers and accessories included in frame"
  ],
  [
    "Consistent photo order across every listing",
    "Seasonal and clearance creative that still looks local",
    "Short walk-around clips for vehicles and large items",
    "Brand presentation kept credible for a classifieds feed"
  ]
];

const journeyLabels = [
  "Local feed",
  "Listing view",
  "Messenger chat",
  "Pickup or delivery"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against nearby equivalents, not national retail",
      "Local pickup versus shipped, chosen per item",
      "Clearance lines labelled honestly as clearance"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "First photo that earns the tap in a local grid",
      "Condition and dimensions stated before the chat",
      "Pickup area and delivery options up front"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and fast, polite Messenger replies",
      "Scam-aware payment and handover routine",
      "Sold items marked sold, no bait listings"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Repeat local buyers for seasonal lines",
      "Bundle offers on related household goods",
      "Fair dealing that earns the next enquiry"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Eligibility check",
  "Listings live",
  "Local peak",
  "Boost test",
  "Review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Local Demand Calendar",
    "items": [
      "Moving season, garden, heating and holiday peaks",
      "Listings ready before neighbours start searching",
      "Pickup capacity planned for busy weekends"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Asking prices set against nearby equivalents",
      "Planned reductions on ageing one-off stock",
      "Bundle pricing for related household items"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Boosts only behind proven listings",
      "Meta ads used where Shops or store fits better",
      "Fresh photo sets ahead of peak weekends"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Messages, pickups and shipped sales reviewed",
      "Margin after fees, delivery and time costed",
      "Learnings fed into the next local peak"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Eligibility, listings, photos, pricing, Messenger handling and safety routine. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local competitor and price research, plus a margin model for shipped listings with fees in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A plan separating local pickup, shipped listings and Shops, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix photos, titles, condition notes and pickup terms before spending on boosts."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal pushes and selective boosts timed to local demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, response times and sold-item hygiene weekly, then scaling into adjacent categories or channels."
  }
];

const fitRows = [
  {
    "goal": "Sell bulky or one-off stock locally",
    "fit": "Local listing management — photos, pricing, pickup terms and Messenger handling."
  },
  {
    "goal": "Add shipped sales",
    "fit": "Commerce eligibility check, catalogue setup and shipped-listing management where available."
  },
  {
    "goal": "Fix listings with no messages",
    "fit": "Listing optimization — first photo, title, price against neighbours and missing basics."
  },
  {
    "goal": "Separate Marketplace from Shops",
    "fit": "Channel plan that gives each surface its own copy, pricing and job."
  },
  {
    "goal": "Reduce scams and no-shows",
    "fit": "Reply templates, payment checks and a safe pickup routine for your team."
  },
  {
    "goal": "Clear seasonal or clearance lines",
    "fit": "Timed local campaigns with planned price reductions on ageing stock."
  },
  {
    "goal": "Protect seller ratings",
    "fit": "Response discipline, honest condition notes and same-day sold marking."
  },
  {
    "goal": "Expand beyond Marketplace",
    "fit": "Multi-channel strategy across Shops, eBay and your own store on one stock plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Local-First Thinking",
    "body": "Marketplace buyers compare nearby options on photo, price and distance; we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-shop",
    "title": "Clear on Shops vs Marketplace",
    "body": "We will not sell you a storefront plan for a classifieds feed, or the reverse."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Honest Photography",
    "body": "Condition shown plainly, because wasted pickups cost more than a slower sale."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Messenger Discipline",
    "body": "Templates and response routines that answer buyers while interest is warm."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Scam-Aware Operations",
    "body": "Payment and pickup checks built into every handover."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Views, messages and completed sales by listing drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Margin after fees, delivery and time — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Marketplace alongside Shops, eBay and your store, with stock kept in harmony."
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
    "name": "Maple Street Furniture Co.",
    "sub": "Facebook Marketplace — furniture, local pickup",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with a sofa, armchairs and artwork",
    "gallery": "Maple Street listing refresh",
    "challenge": "Good stock, poor presentation: dark photos, no dimensions and prices set without checking nearby listings.",
    "services": "Listings, photography and pricing.",
    "strategy": "Reshoot in daylight with scale shots, rewrite titles with dimensions, and reprice against local equivalents.",
    "result": "More messages per listing and fewer wasted pickups, with clearance lines moving faster.",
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
    "name": "Northgate Tech Resale",
    "sub": "Facebook Marketplace — electronics, local & shipped",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Headphones, a laptop, phone and smartwatch on a white desk",
    "gallery": "Northgate condition grading",
    "challenge": "Buyers distrusted condition claims, and shipped listings were promised before eligibility and returns costs were checked.",
    "services": "Eligibility, grading and Messenger templates.",
    "strategy": "Introduce a plain-English condition grade with flaw photos, and split local one-offs from shipped repeatable stock.",
    "result": "Steadier sales and fewer disputes on both routes.",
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
        "value": "Higher",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Brightpath Kitchen Co.",
    "sub": "Facebook Marketplace — kitchen & appliances",
    "img": "/images/uk-case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen with wooden shelves",
    "gallery": "Brightpath seasonal push",
    "challenge": "Seasonal lines posted after local demand peaked, and sold items left live to frustrate buyers.",
    "services": "Seasonal campaigns and listing hygiene.",
    "strategy": "Plan listings ahead of moving and holiday peaks, mark sold items same day, and bundle related kitchen goods.",
    "result": "Larger local baskets and a cleaner, more trusted seller profile.",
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
    <div className="fbm-card-head">
      <span className="fbm-tile fbm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="fbm-list-card">
      <div className="fbm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function FacebookMarketplaceSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero fbm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Facebook Marketplace Seller Management</Pill>
              <h1>Facebook Marketplace Seller Management for Local and Shipped Sales</h1>
              <p className="lead">Facebook Marketplace is where nearby buyers browse furniture, vehicles, electronics and everyday goods inside Facebook — a classifieds-style feed built around location, photos and Messenger conversations, not a traditional storefront. That is different from Facebook Shops, which is your branded storefront catalogue. We manage Marketplace listings on their own terms: local pickup where it fits, shipped Commerce listings where you are eligible, and honest pricing that survives comparison with the listing next to yours.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row fbm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Facebook Marketplace audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="fbm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-hero.webp"
                  alt="A bright living room with a grey sofa, shelving and garden views"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="fbm-hero-stats">
                {heroStats.map((s) => (
                  <div className="fbm-hero-stat" key={s.label}>
                    <span className="fbm-hero-stat-icon">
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
      <section className="section fbm-page">
        <div className="container">
          <div className="fbm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Facebook Marketplace seller challenges we solve</h2>
            <p className="lead">Marketplace rewards listings that look like a real neighbour selling a real item — clear photos, honest condition, fair local price and a fast reply. Most stalled sellers have a presentation or trust problem long before demand is the issue.</p>
          </div>
          <div className="fbm-prob-grid">
            {problems.map((pr) => (
              <article className="fbm-prob-card" key={pr.title}>
                <span className="fbm-tile fbm-tile-orange fbm-tile-lg">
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
      <section className="section section-soft fbm-page">
        <div className="container">
          <div className="fbm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Facebook Marketplace services</h2>
            <p className="lead">Eight services covering the whole local-selling operation. On Marketplace, eligibility, presentation and Messenger handling gate everything else, so that is where the work starts.</p>
          </div>
          <div className="fbm-services-grid">
            {services.map((sv) => (
              <article className="fbm-service-card" key={sv.num}>
                <p className="fbm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="fbm-closing">Running a storefront too? See <Link href="/facebook-shops-management/">Facebook Shops</Link>, <Link href="/ebay-store-management/">eBay</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft fbm-page">
        <div className="container">
          <div className="fbm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Classifieds account &amp; listing management</h2>
            <p className="lead">The daily operational work. Response speed and listing hygiene are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="fbm-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Facebook Marketplace.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section fbm-page">
        <div className="container">
          <div className="fbm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Listing work is unusually front-loaded, because local buyers judge the photo, condition and price before they ever send a message.</p>
          </div>
          <div className="fbm-ops-grid">
            {catalogCards.map((c) => (
              <article className="fbm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fbm-closing">On the last few sellers we took on, most furniture listings had no dimensions. Adding them is usually free enquiries and fewer wasted pickups.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft fbm-page">
        <div className="container">
          <div className="fbm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Facebook Marketplace search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes the local feed, search, category browsing and recommendations. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="fbm-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  fbm-page">
        <div className="container">
          <div className="fbm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Facebook Marketplace advertising &amp; paid growth</h2>
            <p className="lead">Paid levers are modest by design — listing boosts where eligible, and Meta ads where a Shops or store destination fits better. Timing them to local demand matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="fbm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft fbm-page">
        <div className="container">
          <div className="fbm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in a classifieds feed. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="fbm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="fbm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="fbm-bullets-card">
            <div className="fbm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="fbm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section fbm-page fbm-navy">
        <div className="container">
          <div className="fbm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control the feed, so optimization means everything upstream — and on Marketplace, photo, price and distance do much of the selling.</p>
          </div>
          <div className="fbm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="fbm-journey-item">
                <h4 className="fbm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right fbm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fbm-conv-grid">
            {conversionCards.map((c) => (
              <article className="fbm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list fbm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fbm-closing fbm-closing-navy">A seller who only moves stock on deep discounts trains neighbours to wait. Building fair-price visibility is often worth more than bigger cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  fbm-page">
        <div className="container">
          <div className="fbm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, response times and policy compliance affect buyer trust and listing visibility directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section fbm-page">
        <div className="container">
          <div className="fbm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Local demand concentrates around moving season, spring garden and home refresh, back-to-school and the holidays. Planning listings and pickup capacity around them decides a large share of the year.</p>
          </div>
          <div className="fbm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="fbm-timeline-item">
                <h4 className="fbm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right fbm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fbm-ops-grid">
            {campaignCards.map((c) => (
              <article className="fbm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fbm-closing">Peak weekends are won on listing and pickup preparation, not last-minute price cuts. Treating moving season as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft fbm-page">
        <div className="container">
          <div className="fbm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Facebook Marketplace growth process</h2>
            <p className="lead">Six steps. Eligibility and listing quality sit at the front, because nothing else can start until items are listable and presentable.</p>
          </div>
          <div className="fbm-steps-grid">
            {steps.map((st) => (
              <article className="fbm-step-card" key={st.num}>
                <p className="fbm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="fbm-closing">Boosting a weak listing harder is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section fbm-page">
        <div className="container">
          <div className="fbm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Facebook Marketplace services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="fbm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`fbm-compare-row${i % 2 === 1 ? " fbm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft fbm-page">
        <div className="container">
          <div className="fbm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Facebook Marketplace</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="fbm-why-grid">
            {whyUs.map((w) => (
              <article className="fbm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section fbm-page">
        <div className="container">
          <div className="fbm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Facebook Marketplace results &amp; case studies</h2>
            <p className="lead">Three sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="fbm-case-grid">
            {cases.map((c) => (
              <article className="fbm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="fbm-case-sub">{c.sub}</p>
                <Image className="fbm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="fbm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="fbm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="fbm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="fbm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="fbm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="fbm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="fbm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row fbm-case-btns">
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
      <section className="section fbm-page">
        <div className="container">
          <div className="fbm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Facebook Marketplace FAQs</h2>
            <p className="lead">Eight questions that come up in most Facebook Marketplace conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section fbm-page final-cta-blue fbm-cta">
        <div className="container">
          <h2>Find out what your stock could do on Facebook Marketplace</h2>
          <p className="lead">Book a Facebook Marketplace audit. We will review eligibility, listings, photos, pricing, Messenger handling and safety routine, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row fbm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Facebook Marketplace audit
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
