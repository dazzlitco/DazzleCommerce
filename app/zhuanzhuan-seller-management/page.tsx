import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Zhuanzhuan Seller Management Agency | 转转 Secondhand Marketplace China",
  description: "Zhuanzhuan (转转) seller management in China: local-entity readiness, Chinese listings, inspection and grading discipline, pricing, courier operations and compliance for secondhand sellers.",
  alternates: { canonical: "https://dazzlecommerce.com/zhuanzhuan-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/zhuanzhuan-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Zhuanzhuan Seller Management Agency | 转转 Secondhand Marketplace China",
    description: "Zhuanzhuan (转转) seller management in China: local-entity readiness, Chinese listings, inspection and grading discipline, pricing, courier operations and compliance for secondhand sellers.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zhuanzhuan Seller Management Agency | 转转 Secondhand Marketplace China",
    description: "Zhuanzhuan (转转) seller management in China: local-entity readiness, Chinese listings, inspection and grading discipline, pricing, courier operations and compliance for secondhand sellers.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can an overseas company sell on Zhuanzhuan directly?",
    "a": "Not in any practical, compliant way without a China presence. Zhuanzhuan (转转) is built for domestic trade: real-name verification, Chinese payments, domestic couriers and Chinese-language service. We work with China-based businesses or sellers with a legitimate local partner or entity, and we will tell you if that foundation is missing."
  },
  {
    "q": "What is Zhuanzhuan, exactly?",
    "a": "It is the secondhand marketplace that grew out of 58.com, focused on pre-owned phones and digital devices, luxury goods, books, home items and more. Its reputation rests on inspection and grading services in key categories, which is why condition evidence matters so much here."
  },
  {
    "q": "How does inspection and grading work?",
    "a": "In categories such as phones, devices can be routed through professional inspection (验机) that checks function and condition and produces a report buyers can read before committing. Exact routes and eligibility are set by the platform and change, so we confirm the current process for your category rather than promising a badge."
  },
  {
    "q": "What do we need as a seller in China?",
    "a": "Expect real-name verification, a local business or presence appropriate to your seller type, Chinese payment settlement, domestic courier arrangements and the licences your goods require. Secondhand, luxury and electronics each carry their own compliance questions, checked before launch."
  },
  {
    "q": "How do Zhuanzhuan fees work?",
    "a": "Plan in general terms around category- and seller-type-dependent service or commission charges, plus inspection where used, courier and returns. There is no single flat tariff we would quote safely here, so we model net margin per unit on the current terms that apply to your account."
  },
  {
    "q": "Do listings really need to be in Chinese?",
    "a": "Yes. Titles, condition notes, inspection explanations and buyer messages all happen in Chinese, including the shorthand shoppers use for model, memory and condition. Machine-translated listings read as a trust warning on a resale platform."
  },
  {
    "q": "Who owns the Zhuanzhuan account and ratings?",
    "a": "You do, always. The verified account, listings, inspection history and ratings sit with your China business. We operate with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Zhuanzhuan alongside Xianyu and Taobao?",
    "a": "Yes, where the same graded stock can serve several Chinese channels without double-selling a one-off unit. Inventory discipline for unique items is the hard part, and it is planned first. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-rotate",
    "value": "Secondhand",
    "label": "转转 resale marketplace"
  },
  {
    "icon": "fa-solid fa-clipboard-check",
    "value": "Inspection",
    "label": "Graded, checked devices"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "China-based",
    "label": "Local entity and presence"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Chinese",
    "label": "Listings and service"
  }
];

const heroChecks = [
  "Honest model first: Zhuanzhuan is a domestic Chinese resale platform — real-name verification, a local presence and Chinese payment and courier arrangements come before any listing plan",
  "Condition, grading and inspection evidence written into every Chinese listing, so buyers are not left guessing about battery health, scratches or missing accessories",
  "Pricing modelled after category service fees, inspection, domestic courier and returns, so a fast-selling phone is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-passport",
    "title": "No local presence",
    "body": "Trying to trade domestically from abroad, with no verified entity, payments or couriers."
  },
  {
    "icon": "fa-solid fa-mobile-screen",
    "title": "Grading buyers do not believe",
    "body": "Every phone described as like-new, so the inspection report contradicts the listing."
  },
  {
    "icon": "fa-solid fa-battery-half",
    "title": "Battery health hidden",
    "body": "The first question every device buyer asks, missing from the listing entirely."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Translated Chinese copy",
    "body": "Titles without model, memory or condition shorthand that Chinese shoppers actually search."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photos that hide flaws",
    "body": "Stock images instead of the actual screen, edges, ports and accessories of that unit."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Priced against new goods",
    "body": "Pre-owned prices set from retail, not from graded resale comparables that week."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow chat replies",
    "body": "Resale buyers ask before they buy; unanswered messages become someone else's sale."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Courier and inspection delays",
    "body": "Dispatch and inspection routing unplanned, so delivery promises slip."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns on condition disputes",
    "body": "Undisclosed marks and missing accessories coming back at your cost."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "One-off stock double-sold",
    "body": "The same unique unit live on Zhuanzhuan and Xianyu with no inventory lock."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Ageing devices ignored",
    "body": "Phone values falling monthly while listings sit at last quarter's price."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Authenticity left unproven",
    "body": "Luxury and branded goods listed without the evidence Chinese buyers expect."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Zhuanzhuan Account Management",
    "body": "Local readiness, seller-type and range planning, then the weekly listing and service rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Condition Management",
    "body": "Chinese titles, grading, flaws, measurements and delivery detail completed item by item."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Zhuanzhuan Search & Discovery",
    "body": "Keyword research for model numbers, memory sizes, condition terms and Chinese secondhand shorthand.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing, Campaigns & Promotion",
    "body": "Resale comparables, campaign timing and optional promotion where eligible, modelled against net proceeds.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Peak Management",
    "body": "Chinese new year clear-outs, back-to-school device buying, 618, double 11 and new-phone launch trade-in waves, planned with stock graded and ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Condition Evidence",
    "body": "The actual item, its flaws and its completeness — the photography resale buyers trust.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Trust Optimization",
    "body": "Condition honesty, ratings and fast answers that turn views into completed sales.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through, recovery and stock age, plus a route across Xianyu, Taobao and JD.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from model numbers, memory sizes, condition terms and Chinese secondhand shorthand",
      "Sold-comparable and price analysis by grade, not asking prices",
      "Category, condition and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Chinese titles with brand, model, size and condition clear",
      "Honest disclosure of battery health, screen and body marks, repair history and included accessories",
      "Delivery method, charges and timing explained up front",
      "Copy written for Chinese resale shoppers, not translated catalogue text"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Unique units kept unique, with inventory locks across channels",
      "Grades and condition bands applied consistently, item after item",
      "Category placement matched to how buyers browse and filter",
      "Seasonal architecture, evergreen stock versus campaign pieces"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through and recovery tracking by category and grade",
      "Questions and returns reasons feeding listing fixes",
      "Repricing cadence as resale values move",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — local readiness, seller type and range presentation",
    "Listing, grading and seasonal refreshes included",
    "Pricing and sold-comparable monitoring across China resale"
  ],
  [
    "Chinese customer service within platform response expectations",
    "Operational monitoring — dispatch, tracking, delivery and ratings",
    "Returns and dispute handling with root-cause tracking"
  ],
  [
    "Campaign and seasonal listing maintenance",
    "Performance reporting on sell-through, recovery and net proceeds",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from model numbers, memory sizes, condition terms and Chinese secondhand shorthand",
    "Title optimization with brand, model and condition terms up front",
    "Attribute and category completeness, which feeds filtering"
  ],
  [
    "Grade consistency buyers learn to trust",
    "Actual-item photography as a click-through factor",
    "Ratings and completed-sale history as standing visibility inputs"
  ],
  [
    "Price position against sold comparables, delivery included",
    "Seasonal listings refreshed ahead of peak windows",
    "Competitor tracking across Xianyu, Taobao and JD"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign and coupon-window timing by margin and stock position",
    "Optional promoted visibility where eligible, tested by category",
    "Bundle and multi-item offers where the rules allow them"
  ],
  [
    "Timing built around Double 11 and launch trade-ins",
    "Condition-first creative and copy for every campaign",
    "New-stock support separated from evergreen trading"
  ],
  [
    "Discount depth modelled against commission, shipping and returns",
    "Budget split across Zhuanzhuan and adjacent channels",
    "Promotion measured against net recovery, not headline sales"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and message-response monitoring",
    "Listing status — flagged, restricted or non-compliant items",
    "Dispatch, tracking and delivery performance tracking"
  ],
  [
    "Returns and disputes with cause analysis by category",
    "Stock age and sell-through monitoring by grade",
    "Resale price monitoring across China competitors"
  ],
  [
    "Licence, category and platform-rule maintenance",
    "Seasonal and campaign calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-specification.webp",
    "alt": "A phone, tablet, mouse, stylus and earbuds case laid out on a desk",
    "title": "Device condition layouts"
  },
  {
    "img": "/images/can-ind-electronics.webp",
    "alt": "Headphones and speakers displayed on wooden shelves in an audio store",
    "title": "Audio and electronics"
  },
  {
    "img": "/images/jwl-acquisition.webp",
    "alt": "A diamond necklace displayed on a mannequin bust",
    "title": "Luxury authentication detail"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Sneakers beside a folded hoodie on a plain background",
    "title": "Sneakers and apparel"
  },
  {
    "img": "/images/dhg-case-vantail.webp",
    "alt": "A backpack, boots, cameras and folded clothing arranged on a wooden surface",
    "title": "Cameras and outdoor gear"
  },
  {
    "img": "/images/mic-tile-main.webp",
    "alt": "Several pairs of eyeglasses arranged on a lit circular display",
    "title": "Eyewear condition shots"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "title": "Packing and dispatch"
  },
  {
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a cardboard delivery box lined with tissue paper",
    "title": "Delivery and returns clarity"
  }
];

const creativeLists: string[][] = [
  [
    "The actual item first, never a catalogue stand-in",
    "Flaw close-ups that prevent disputes",
    "Measurements, tags and completeness visuals",
    "Working-order and accessory evidence"
  ],
  [
    "Colour-accurate light across every category",
    "Seasonal and campaign listing creative",
    "Chinese annotations where they genuinely help",
    "Short clips for function-led items where supported"
  ]
];

const journeyLabels = [
  "Search by model",
  "Inspection check",
  "Chat and compare",
  "Courier delivery"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against sold comparables by grade, delivery included",
      "Evergreen stock beside seasonal and campaign pieces",
      "Repricing planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Actual-item photography that survives comparison",
      "Condition, measurement and completeness clarity",
      "Availability kept honest for one-off stock"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings built on inspection reports, grading honesty and seller ratings",
      "Delivery and charges explained before purchase",
      "Returns and dispute process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Followers and repeat buyers in your categories",
      "Fresh graded stock listed on a rhythm buyers learn",
      "Seasonal ranges shoppers return for"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Grade and inspect",
  "Listings ready",
  "Season launch",
  "Double 11 peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Chinese Recommerce Calendar",
    "items": [
      "Chinese new year clear-outs, back-to-school device buying, 618, double 11 and new-phone launch trade-in waves planned ahead",
      "Ranges built around seasonal resale demand",
      "Grading, packing and courier capacity planned against peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Campaign pricing with modelled net recovery",
      "Markdown cadence by stock age, not blanket cuts",
      "Sold-comparable monitoring during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for campaign windows",
      "Photography and title refresh ahead of peak",
      "Fresh stock supported inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net recovery after commission, shipping and returns",
      "Sell-through quality by category and grade",
      "Learnings fed into the next season plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Local foundation, seller type, licences, grading, Chinese listings, pricing, photography and shipping. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Chinese keyword research, sold-comparable analysis, plus a margin model with commission, shipping and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Chinese New Year clear-outs, back-to-school device buying, 618, Double 11 and new-phone launch trade-in waves, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix grading, listings, evidence and shipping before pushing campaigns."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaign windows and seasonal demand, scaled into graded, ready stock."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and disputes monitored weekly, then scaling — more categories, or Xianyu and Taobao."
  }
];

const fitRows = [
  {
    "goal": "Launch compliantly",
    "fit": "Local readiness — a China-based business or verified local presence, real-name verification, a Chinese bank or payment arrangement and domestic courier coverage, licences checked first."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Chinese titles, grading honesty, evidence and delivery clarity."
  },
  {
    "goal": "Improve in-app discovery",
    "fit": "Zhuanzhuan search work plus category and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Condition evidence plus presentation plus campaign timing, in that order."
  },
  {
    "goal": "Win seasonal peaks",
    "fit": "Graded stock, content and pricing ready for Double 11 and launch trade-ins."
  },
  {
    "goal": "Protect ratings",
    "fit": "Fast Chinese answers, dispatch discipline and promises kept."
  },
  {
    "goal": "Clear ageing stock",
    "fit": "Repricing cadence, re-presentation and bundles for aged units."
  },
  {
    "goal": "Expand across China resale",
    "fit": "Multi-channel strategy across Xianyu, Taobao and JD, one locked inventory."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-rotate",
    "title": "Resale-First Thinking",
    "body": "Zhuanzhuan buyers judge condition and trust before brand; we build listings for that behaviour."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Model",
    "body": "Local presence, seller-type limits and licences are stated up front, before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Grading Discipline",
    "body": "Condition standards applied item after item, so buyers learn what your grades mean."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Dispatch, answers and disputes monitored weekly, because ratings are resale capital."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "China Calendar Discipline",
    "body": "Chinese new year clear-outs, back-to-school device buying, 618, double 11 and new-phone launch trade-in waves planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, recovery, questions and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net recovery after commission, shipping and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Zhuanzhuan alongside Xianyu, Taobao and JD, unique stock locked so nothing sells twice."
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
    "name": "Shenzhen Device Renewal",
    "sub": "Zhuanzhuan — inspected phones and laptops",
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "gallery": "Shenzhen grading and listing rebuild",
    "challenge": "Good devices, unbelievable listings: every unit called like-new, no battery health, and inspection reports that contradicted the copy.",
    "services": "Grading standards, Chinese listings and pricing.",
    "strategy": "A written grading rubric, per-unit photos, battery and repair disclosure, and weekly resale-price checks.",
    "result": "Fewer condition disputes and faster sell-through on inspected lines.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Faster",
        "label": "Sell-through"
      },
      {
        "value": "Higher",
        "label": "Buyer trust"
      }
    ]
  },
  {
    "name": "Hutong Luxury Resale",
    "sub": "Zhuanzhuan — pre-owned luxury",
    "img": "/images/jwl-hero.webp",
    "alt": "A jewellery display case filled with rings and necklaces",
    "gallery": "Hutong authentication presentation",
    "challenge": "Authentic pieces priced well but presented without provenance, close detail or flaw disclosure.",
    "services": "Creative, authenticity evidence and service.",
    "strategy": "Macro detail photography, honest flaw notes in Chinese, and same-day chat answers.",
    "result": "More qualified enquiries and steadier full-price sales.",
    "metrics": [
      {
        "value": "More",
        "label": "Qualified enquiries"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      }
    ]
  },
  {
    "name": "Yangtze Home Clearance",
    "sub": "Zhuanzhuan — home and books",
    "img": "/images/fur-hero.webp",
    "alt": "A modern living room furnished around a large window",
    "gallery": "Yangtze seasonal clear-out plan",
    "challenge": "Clear-out stock listed in bulk with thin titles, so seasonal demand passed it by.",
    "services": "Catalogue, campaigns and analytics.",
    "strategy": "Category-by-category titles, Chinese New Year and back-to-school timing, and markdown cadence for aged units.",
    "result": "Aged stock cleared faster with less courier waste.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Faster",
        "label": "Clearance"
      },
      {
        "value": "Higher",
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
    <div className="zhz-card-head">
      <span className="zhz-tile zhz-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="zhz-list-card">
      <div className="zhz-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ZhuanzhuanSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero zhz-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Zhuanzhuan Seller Management</Pill>
              <h1>Zhuanzhuan (转转) Seller Management for Secondhand Brands in China</h1>
              <p className="lead">Zhuanzhuan (转转), the secondhand marketplace that grew out of 58.com, is where Chinese shoppers buy pre-owned phones, laptops, cameras, luxury goods, books and home items — and where trust, not catalogue size, decides the sale. Inspection reports, honest grading and fast Chinese-language answers carry more weight than a polished brand store. We help China-based recommerce businesses list, grade, price and ship in a way that survives that scrutiny, and we say plainly when a foreign seller without a local presence should not start here.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row zhz-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Zhuanzhuan audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="zhz-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-acquisition-2.webp"
                  alt="Wireless headphones, a closed laptop, a phone and a smartwatch on a desk"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="zhz-hero-stats">
                {heroStats.map((s) => (
                  <div className="zhz-hero-stat" key={s.label}>
                    <span className="zhz-hero-stat-icon">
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
      <section className="section zhz-page">
        <div className="container">
          <div className="zhz-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Zhuanzhuan seller challenges we solve</h2>
            <p className="lead">Zhuanzhuan rewards sellers whose grading, evidence and service buyers can trust. Most stalled accounts have a local-foundation, condition or pricing problem long before traffic is the issue.</p>
          </div>
          <div className="zhz-prob-grid">
            {problems.map((pr) => (
              <article className="zhz-prob-card" key={pr.title}>
                <span className="zhz-tile zhz-tile-orange zhz-tile-lg">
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
      <section className="section section-soft zhz-page">
        <div className="container">
          <div className="zhz-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Zhuanzhuan services</h2>
            <p className="lead">Eight services covering the whole China resale operation. On Zhuanzhuan, local readiness, grading and Chinese listings gate everything else, so that is where the work starts.</p>
          </div>
          <div className="zhz-services-grid">
            {services.map((sv) => (
              <article className="zhz-service-card" key={sv.num}>
                <p className="zhz-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="zhz-closing">Selling elsewhere in China too? See <Link href="/platforms/">all platforms we support</Link> for the wider China picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft zhz-page">
        <div className="container">
          <div className="zhz-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Honest availability for one-off stock and dispatch reliability are the two things that most often hold a resale seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="zhz-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Zhuanzhuan.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section zhz-page">
        <div className="container">
          <div className="zhz-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is item-by-item here, because every unit has its own condition — battery health, screen and body marks, repair history and included accessories — and buyers judge the listing before the price.</p>
          </div>
          <div className="zhz-ops-grid">
            {catalogCards.map((c) => (
              <article className="zhz-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="zhz-closing">On the last few resale sellers we took on, most listings never stated the flaws buyers were going to ask about anyway. Fixing that is usually free conversion and fewer disputes.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft zhz-page">
        <div className="container">
          <div className="zhz-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Zhuanzhuan search &amp; organic visibility</h2>
            <p className="lead">Zhuanzhuan discovery mixes in-app search, category browsing, campaigns and seasonal demand across phones, laptops, cameras, luxury, books and home goods. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="zhz-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  zhz-page">
        <div className="container">
          <div className="zhz-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Zhuanzhuan campaigns &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on campaign windows, seasonal demand and optional visibility where eligible. Timing them to Double 11 and launch trade-ins matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="zhz-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft zhz-page">
        <div className="container">
          <div className="zhz-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when the item is one of one. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="zhz-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="zhz-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="zhz-bullets-card">
            <div className="zhz-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="zhz-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section zhz-page zhz-navy">
        <div className="container">
          <div className="zhz-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Zhuanzhuan, inspection reports, grading honesty and seller ratings do much of the selling.</p>
          </div>
          <div className="zhz-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="zhz-journey-item">
                <h4 className="zhz-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right zhz-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="zhz-conv-grid">
            {conversionCards.map((c) => (
              <article className="zhz-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list zhz-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="zhz-closing zhz-closing-navy">A seller who only trades on campaign discounts quietly trains buyers to wait. Building trusted, full-price demand is often worth more than deeper cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  zhz-page">
        <div className="container">
          <div className="zhz-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and dispute outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section zhz-page">
        <div className="container">
          <div className="zhz-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The China resale year concentrates around Chinese New Year clear-outs, back-to-school device buying, 618, Double 11 and new-phone launch trade-in waves. Planning grading, stock and courier capacity around them decides a large share of the year.</p>
          </div>
          <div className="zhz-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="zhz-timeline-item">
                <h4 className="zhz-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right zhz-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="zhz-ops-grid">
            {campaignCards.map((c) => (
              <article className="zhz-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="zhz-closing">Peak moments are won on grading and stock preparation, not last-minute price cuts. Treating Double 11 and launch trade-ins as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft zhz-page">
        <div className="container">
          <div className="zhz-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Zhuanzhuan growth process</h2>
            <p className="lead">Six steps. Local foundation, licences and grading sit at the front, because nothing else can start until the seller is compliant and stock is honestly described.</p>
          </div>
          <div className="zhz-steps-grid">
            {steps.map((st) => (
              <article className="zhz-step-card" key={st.num}>
                <p className="zhz-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="zhz-closing">Promoting thin, evidence-free listings harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section zhz-page">
        <div className="container">
          <div className="zhz-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Zhuanzhuan services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="zhz-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`zhz-compare-row${i % 2 === 1 ? " zhz-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft zhz-page">
        <div className="container">
          <div className="zhz-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Zhuanzhuan</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="zhz-why-grid">
            {whyUs.map((w) => (
              <article className="zhz-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section zhz-page">
        <div className="container">
          <div className="zhz-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Zhuanzhuan results &amp; case studies</h2>
            <p className="lead">Three resale sellers in China with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="zhz-case-grid">
            {cases.map((c) => (
              <article className="zhz-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="zhz-case-sub">{c.sub}</p>
                <Image className="zhz-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="zhz-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="zhz-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="zhz-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="zhz-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="zhz-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="zhz-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="zhz-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row zhz-case-btns">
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
      <section className="section zhz-page">
        <div className="container">
          <div className="zhz-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Zhuanzhuan FAQs</h2>
            <p className="lead">Eight questions that come up in most Zhuanzhuan conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section zhz-page final-cta-blue zhz-cta">
        <div className="container">
          <h2>Find out what your stock could do on Zhuanzhuan</h2>
          <p className="lead">Book a Zhuanzhuan audit. We will review your local foundation, seller type, licences, grading, Chinese listings, pricing, photography and shipping, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row zhz-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Zhuanzhuan audit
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
