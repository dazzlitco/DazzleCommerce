import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Rakuten Rakuma Seller Management Agency | ラクマ Flea Market Japan",
  description: "Rakuten Rakuma (ラクマ) seller management in Japan: local readiness, Japanese listings, condition honesty, Rakuten-points shoppers, anonymous delivery and C2C limits handled honestly.",
  alternates: { canonical: "https://dazzlecommerce.com/rakuma-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/rakuma-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Rakuten Rakuma Seller Management Agency | ラクマ Flea Market Japan",
    description: "Rakuten Rakuma (ラクマ) seller management in Japan: local readiness, Japanese listings, condition honesty, Rakuten-points shoppers, anonymous delivery and C2C limits handled honestly.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rakuten Rakuma Seller Management Agency | ラクマ Flea Market Japan",
    description: "Rakuten Rakuma (ラクマ) seller management in Japan: local readiness, Japanese listings, condition honesty, Rakuten-points shoppers, anonymous delivery and C2C limits handled honestly.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign business sell on Rakuma?",
    "a": "Not straightforwardly. Rakuma (ラクマ) is a domestic Japanese flea-market app built around Japanese residence, Japanese-language service and domestic delivery. We work with Japan-based sellers, and if you have no local foundation we will say so before any listing work."
  },
  {
    "q": "Is Rakuma suitable for a business at all?",
    "a": "Only within its rules. It is consumer-to-consumer at heart, with limits and expectations that differ from Rakuten Ichiba, and business or official-shop routes exist only where Rakuten offers them. We check what your seller type may actually do rather than treating it as a brand store."
  },
  {
    "q": "Do we need a secondhand dealer licence in Japan?",
    "a": "Possibly. Buying and reselling used goods as a business in Japan can require an antique and secondhand dealer licence (古物商許可), depending on what and how you trade. That is a legal question for your situation, flagged at audit stage, never waved away."
  },
  {
    "q": "How do Rakuma fees work?",
    "a": "Plan in general terms around a sales commission on completed sales, plus shipping — often through anonymous-delivery options — and any optional promotion. Rates and shipping tables change, so we model net proceeds per item on current terms, not on a blog post."
  },
  {
    "q": "Why do Rakuten Points matter?",
    "a": "Rakuma shoppers are inside the Rakuten ecosystem, and points, campaigns and Rakuten payment habits shape when and how they buy. Pricing and campaign timing that ignore that leave demand on the table."
  },
  {
    "q": "Do listings need to be in Japanese?",
    "a": "Yes — titles, condition notes, measurements and messages, in the polite register Japanese buyers expect. English listings on a domestic flea-market app simply do not get found or trusted."
  },
  {
    "q": "Who owns the Rakuma account and ratings?",
    "a": "You do, always. The account, listings and ratings sit with your Japan-based seller. We operate with the access you grant, and documentation stays with you."
  },
  {
    "q": "Can you run Rakuma alongside Mercari and Yahoo! Fleamarket?",
    "a": "Yes, with strict one-off inventory discipline so a unique item is never sold twice. See our platforms page for the wider Japan picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-rotate",
    "value": "Flea market",
    "label": "ラクマ C2C resale"
  },
  {
    "icon": "fa-solid fa-coins",
    "value": "Rakuten Points",
    "label": "Loyalty-minded shoppers"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Japan-based",
    "label": "Residence or entity"
  },
  {
    "icon": "fa-solid fa-box",
    "value": "Anonymous",
    "label": "Delivery without addresses"
  }
];

const heroChecks = [
  "Honest model first: Rakuma is C2C at heart — Japanese residence or entity, Japanese service and platform limits on business-like selling decide what is realistic",
  "Condition, flaws and measurements written into every Japanese listing, because Rakuma buyers read closely and rate honestly",
  "Pricing modelled after sales commission, anonymous-delivery shipping and returns, so points-driven demand still leaves margin"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-passport",
    "title": "No Japan foundation",
    "body": "No residence, entity, Japanese payments or domestic shipping behind the account."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "C2C limits ignored",
    "body": "Trading like a mall store on a flea-market app, then meeting platform limits."
  },
  {
    "icon": "fa-solid fa-file-shield",
    "title": "Licence question unasked",
    "body": "Business resale started without checking 古物商許可 secondhand dealer requirements."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "English or machine Japanese",
    "body": "Titles buyers cannot search and messages that read as careless."
  },
  {
    "icon": "fa-solid fa-shirt",
    "title": "Condition glossed over",
    "body": "Stains, pilling and odours undisclosed, in a market that reads every word."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "No measurements",
    "body": "Japanese sizing assumed, so questions and returns do the work listings should."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photos of a different item",
    "body": "Catalogue images instead of the actual garment, tags and flaws."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Points-blind pricing",
    "body": "Prices set without commission, shipping or Rakuten campaign timing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow or blunt replies",
    "body": "Polite, fast Japanese service is part of the product on Rakuma."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Shipping confusion",
    "body": "Anonymous delivery and size bands unexplained, margin lost on postage."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "One-off stock double-sold",
    "body": "The same unique item live on Rakuma and Mercari at once."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasonal clear-outs missed",
    "body": "Wardrobe changeover and year-end selling arriving with nothing listed."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Rakuten Rakuma Account Management",
    "body": "Local readiness, seller-type and range planning, then the weekly listing and service rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Condition Management",
    "body": "Japanese titles, grading, flaws, measurements and delivery detail completed item by item."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Rakuma Search & Discovery",
    "body": "Keyword research for brand names in Japanese and romaji, sizes, condition terms and hobby keywords.",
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
    "body": "New year clear-outs, spring wardrobe change, golden week, summer bonus season and year-end ōsōji selling, planned with stock graded and ready."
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
    "body": "Sell-through, recovery and stock age, plus a route across Mercari, Yahoo! Fleamarket and Rakuten Ichiba.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from brand names in Japanese and romaji, sizes, condition terms and hobby keywords",
      "Sold-comparable and price analysis by grade, not asking prices",
      "Category, condition and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Japanese titles with brand, model, size and condition clear",
      "Honest disclosure of stains, pilling, scratches, odours, completeness and original packaging",
      "Delivery method, charges and timing explained up front",
      "Copy written for Japanese flea-market shoppers, not translated catalogue text"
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
    "Pricing and sold-comparable monitoring across Japan resale"
  ],
  [
    "Japanese customer service within platform response expectations",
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
    "Keyword research from brand names in Japanese and romaji, sizes, condition terms and hobby keywords",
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
    "Competitor tracking across Mercari, Yahoo! Fleamarket and Rakuten Ichiba"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign and coupon-window timing by margin and stock position",
    "Optional promoted visibility where eligible, tested by category",
    "Bundle and multi-item offers where the rules allow them"
  ],
  [
    "Timing built around spring changeover and year-end",
    "Condition-first creative and copy for every campaign",
    "New-stock support separated from evergreen trading"
  ],
  [
    "Discount depth modelled against commission, shipping and returns",
    "Budget split across Rakuma and adjacent channels",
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
    "Resale price monitoring across Japan competitors"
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
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Apparel condition flat lays"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Sneakers beside a folded hoodie on a plain background",
    "title": "Sneakers and streetwear"
  },
  {
    "img": "/images/jwl-acquisition.webp",
    "alt": "A diamond necklace displayed on a mannequin bust",
    "title": "Jewellery and luxury detail"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A phone, tablet, mouse, stylus and earbuds case laid out on a desk",
    "title": "Electronics and gadgets"
  },
  {
    "img": "/images/etsy-tile-lifestyle.webp",
    "alt": "A handcrafted product shown in a warm lifestyle setting",
    "title": "Hobby and handmade finds"
  },
  {
    "img": "/images/ebay-tile-swatches.webp",
    "alt": "Coloured textile samples laid side by side for close condition checks",
    "title": "Fabric and flaw close-ups"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing packed into a box ready for delivery or return",
    "title": "Packing for anonymous delivery"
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
    "Japanese annotations where they genuinely help",
    "Short clips for function-led items where supported"
  ]
];

const journeyLabels = [
  "App search",
  "Condition check",
  "Message and compare",
  "Anonymous delivery"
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
      "Ratings built on condition honesty, ratings and polite, fast Japanese replies",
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
  "Grade and measure",
  "Listings ready",
  "Season launch",
  "Year-end peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Japanese Resale Calendar",
    "items": [
      "New year clear-outs, spring wardrobe change, golden week, summer bonus season and year-end ōsōji selling planned ahead",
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
    "body": "Local foundation, seller type, licences, grading, Japanese listings, pricing, photography and shipping. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Japanese keyword research, sold-comparable analysis, plus a margin model with commission, shipping and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around New Year clear-outs, spring wardrobe change, Golden Week, summer bonus season and year-end ōsōji selling, with named owners and target metrics."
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
    "body": "Ratings, delivery and disputes monitored weekly, then scaling — more categories, or Mercari and Yahoo! Fleamarket."
  }
];

const fitRows = [
  {
    "goal": "Launch compliantly",
    "fit": "Local readiness — Japanese residence or a Japanese entity appropriate to your seller type, Japanese payment settlement and domestic shipping, licences checked first."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Japanese titles, grading honesty, evidence and delivery clarity."
  },
  {
    "goal": "Improve in-app discovery",
    "fit": "Rakuma search work plus category and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Condition evidence plus presentation plus campaign timing, in that order."
  },
  {
    "goal": "Win seasonal peaks",
    "fit": "Graded stock, content and pricing ready for spring changeover and year-end."
  },
  {
    "goal": "Protect ratings",
    "fit": "Fast Japanese answers, dispatch discipline and promises kept."
  },
  {
    "goal": "Clear ageing stock",
    "fit": "Repricing cadence, re-presentation and bundles for aged units."
  },
  {
    "goal": "Expand across Japan resale",
    "fit": "Multi-channel strategy across Mercari, Yahoo! Fleamarket and Rakuten Ichiba, one locked inventory."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-rotate",
    "title": "Resale-First Thinking",
    "body": "Rakuma buyers judge condition and trust before brand; we build listings for that behaviour."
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
    "title": "Japan Calendar Discipline",
    "body": "New year clear-outs, spring wardrobe change, golden week, summer bonus season and year-end ōsōji selling planned well ahead rather than reactively."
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
    "body": "Rakuma alongside Mercari, Yahoo! Fleamarket and Rakuten Ichiba, unique stock locked so nothing sells twice."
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
    "name": "Kamakura Wardrobe Resale",
    "sub": "Rakuten Rakuma — pre-owned fashion",
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "gallery": "Kamakura condition-first listings",
    "challenge": "Good garments, thin Japanese listings: no measurements, flaws unmentioned and questions doing all the selling.",
    "services": "Japanese listings, photography and service.",
    "strategy": "Measurement templates, flaw close-ups, polite message playbooks and shipping-band discipline.",
    "result": "Fewer questions per sale and steadier ratings.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Faster",
        "label": "Sell-through"
      },
      {
        "value": "Higher",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Akihabara Hobby Shelf",
    "sub": "Rakuten Rakuma — hobbies and media",
    "img": "/images/dhg-case-vantail.webp",
    "alt": "A backpack, boots, cameras and folded clothing arranged on a wooden surface",
    "gallery": "Akihabara hobby catalogue edit",
    "challenge": "Collectable stock titled in English shorthand Japanese hobbyists never search.",
    "services": "Search, catalogue and pricing.",
    "strategy": "Japanese and romaji brand terms, completeness notes and campaign-timed pricing.",
    "result": "More qualified views and less aged stock.",
    "metrics": [
      {
        "value": "More",
        "label": "Qualified views"
      },
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Setagaya Family Goods",
    "sub": "Rakuten Rakuma — baby and home",
    "img": "/images/fur-hero.webp",
    "alt": "A modern living room furnished around a large window",
    "gallery": "Setagaya seasonal clear-out",
    "challenge": "Family goods listed after each season instead of before it.",
    "services": "Seasonal planning and operations.",
    "strategy": "Spring and year-end listing calendars, bundle offers and one-off inventory locks across apps.",
    "result": "Seasonal stock cleared in season, not after it.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Clearance"
      },
      {
        "value": "Higher",
        "label": "Net recovery"
      },
      {
        "value": "Fewer",
        "label": "Double-sales"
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
    <div className="rkm-card-head">
      <span className="rkm-tile rkm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="rkm-list-card">
      <div className="rkm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function RakumaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero rkm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Rakuten Rakuma Seller Management</Pill>
              <h1>Rakuten Rakuma (ラクマ) Seller Management for Japan Resale</h1>
              <p className="lead">Rakuten Rakuma (ラクマ) is Rakuten's flea-market app, where Japanese shoppers buy pre-owned fashion, hobbies, media, electronics and everyday goods — often with Rakuten Points in mind. It is a consumer-to-consumer marketplace at heart, not a brand mall: condition honesty, polite Japanese service and anonymous delivery matter more than storefront theatre. We help Japan-based resale sellers work within those C2C limits properly, and we will say plainly when Rakuten Ichiba or another channel fits a business better.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row rkm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Rakuma audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="rkm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ebay-hero.webp"
                  alt="Rails of assorted clothing in a resale store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="rkm-hero-stats">
                {heroStats.map((s) => (
                  <div className="rkm-hero-stat" key={s.label}>
                    <span className="rkm-hero-stat-icon">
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
      <section className="section rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Rakuten Rakuma seller challenges we solve</h2>
            <p className="lead">Rakuma rewards sellers whose grading, evidence and service buyers can trust. Most stalled accounts have a local-foundation, condition or pricing problem long before traffic is the issue.</p>
          </div>
          <div className="rkm-prob-grid">
            {problems.map((pr) => (
              <article className="rkm-prob-card" key={pr.title}>
                <span className="rkm-tile rkm-tile-orange rkm-tile-lg">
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
      <section className="section section-soft rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Rakuten Rakuma services</h2>
            <p className="lead">Eight services covering the whole Japan resale operation. On Rakuma, local readiness, grading and Japanese listings gate everything else, so that is where the work starts.</p>
          </div>
          <div className="rkm-services-grid">
            {services.map((sv) => (
              <article className="rkm-service-card" key={sv.num}>
                <p className="rkm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="rkm-closing">Selling elsewhere in Japan too? See <Link href="/platforms/">all platforms we support</Link> for the wider Japan picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Honest availability for one-off stock and dispatch reliability are the two things that most often hold a resale seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="rkm-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Rakuten Rakuma.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is item-by-item here, because every unit has its own condition — stains, pilling, scratches, odours, completeness and original packaging — and buyers judge the listing before the price.</p>
          </div>
          <div className="rkm-ops-grid">
            {catalogCards.map((c) => (
              <article className="rkm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="rkm-closing">On the last few resale sellers we took on, most listings never stated the flaws buyers were going to ask about anyway. Fixing that is usually free conversion and fewer disputes.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Rakuma search &amp; organic visibility</h2>
            <p className="lead">Rakuma discovery mixes in-app search, category browsing, campaigns and seasonal demand across fashion, hobbies, media, electronics, baby and everyday goods. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="rkm-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Rakuma campaigns &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on campaign windows, seasonal demand and optional visibility where eligible. Timing them to spring changeover and year-end matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="rkm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when the item is one of one. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="rkm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="rkm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="rkm-bullets-card">
            <div className="rkm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="rkm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section rkm-page rkm-navy">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Rakuma, condition honesty, ratings and polite, fast Japanese replies do much of the selling.</p>
          </div>
          <div className="rkm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="rkm-journey-item">
                <h4 className="rkm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right rkm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="rkm-conv-grid">
            {conversionCards.map((c) => (
              <article className="rkm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list rkm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="rkm-closing rkm-closing-navy">A seller who only trades on campaign discounts quietly trains buyers to wait. Building trusted, full-price demand is often worth more than deeper cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  rkm-page">
        <div className="container">
          <div className="rkm-head">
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
      <section className="section rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Japan resale year concentrates around New Year clear-outs, spring wardrobe change, Golden Week, summer bonus season and year-end ōsōji selling. Planning grading, stock and courier capacity around them decides a large share of the year.</p>
          </div>
          <div className="rkm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="rkm-timeline-item">
                <h4 className="rkm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right rkm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="rkm-ops-grid">
            {campaignCards.map((c) => (
              <article className="rkm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="rkm-closing">Peak moments are won on grading and stock preparation, not last-minute price cuts. Treating spring changeover and year-end as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Rakuten Rakuma growth process</h2>
            <p className="lead">Six steps. Local foundation, licences and grading sit at the front, because nothing else can start until the seller is compliant and stock is honestly described.</p>
          </div>
          <div className="rkm-steps-grid">
            {steps.map((st) => (
              <article className="rkm-step-card" key={st.num}>
                <p className="rkm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="rkm-closing">Promoting thin, evidence-free listings harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Rakuten Rakuma services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="rkm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`rkm-compare-row${i % 2 === 1 ? " rkm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Rakuten Rakuma</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="rkm-why-grid">
            {whyUs.map((w) => (
              <article className="rkm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Rakuten Rakuma results &amp; case studies</h2>
            <p className="lead">Three resale sellers in Japan with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="rkm-case-grid">
            {cases.map((c) => (
              <article className="rkm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="rkm-case-sub">{c.sub}</p>
                <Image className="rkm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="rkm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="rkm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="rkm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="rkm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="rkm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="rkm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="rkm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row rkm-case-btns">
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
      <section className="section rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Rakuten Rakuma FAQs</h2>
            <p className="lead">Eight questions that come up in most Rakuten Rakuma conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section rkm-page final-cta-blue rkm-cta">
        <div className="container">
          <h2>Find out what your stock could do on Rakuten Rakuma</h2>
          <p className="lead">Book a Rakuma audit. We will review your local foundation, seller type, licences, grading, Japanese listings, pricing, photography and shipping, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row rkm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Rakuma audit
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
