import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Kurly Seller Management Agency | Korea Premium Grocery & Cold Chain",
  description: "Kurly seller management for premium food and grocery brands in Korea: MD approval readiness, cold-chain operations, Korean product content, freshness and campaign trading.",
  alternates: { canonical: "https://dazzlecommerce.com/kurly-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/kurly-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Kurly Seller Management Agency | Korea Premium Grocery & Cold Chain",
    description: "Kurly seller management for premium food and grocery brands in Korea: MD approval readiness, cold-chain operations, Korean product content, freshness and campaign trading.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kurly Seller Management Agency | Korea Premium Grocery & Cold Chain",
    description: "Kurly seller management for premium food and grocery brands in Korea: MD approval readiness, cold-chain operations, Korean product content, freshness and campaign trading.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Kurly?",
    "a": "No. Kurly is curated: merchandisers review the product, quality, food-safety file and supply capability, and only approved lines are ranged. We prepare a credible MD case and samples, but acceptance, ranging and timing sit entirely with Kurly and are never guaranteed."
  },
  {
    "q": "What does Kurly look for in a product?",
    "a": "Quality a premium grocery shopper can taste, a clear reason to range it beside what Kurly already sells, reliable supply, shelf life that survives the chain, and packaging that arrives in perfect condition. Me-too lines at a lower price rarely earn the meeting."
  },
  {
    "q": "How does the cold chain work?",
    "a": "Chilled and frozen lines move through Kurly's temperature-controlled inbound, storage and dawn-delivery operation to its standards. Your job is compliant production, correct temperatures on arrival, shelf-life discipline and packaging that protects the product end to end."
  },
  {
    "q": "What do we need as a seller in Korea?",
    "a": "Expect Korean business and food-import or manufacturing compliance, labelling in Korean, allergen and nutrition detail, and supply reliability at Kurly's volumes. Imported food carries its own approvals, so we check the file before any MD approach."
  },
  {
    "q": "How do Kurly commercial terms work?",
    "a": "Plan around negotiated supply terms rather than a published flat commission, plus promotional funding, logistics and wastage. Terms vary by category and product, so we model net margin per unit on your actual terms before committing a range."
  },
  {
    "q": "Who owns the customer relationship?",
    "a": "Kurly owns the shopper and the delivery promise; you own the brand, product and quality reputation. Ratings and reviews on Kurly therefore matter enormously — one freshness failure is read by every future buyer."
  },
  {
    "q": "Who owns the Kurly account and catalogue?",
    "a": "Your business owns its supplier relationship, product data and brand assets. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Kurly alongside Coupang and SSG?",
    "a": "Yes, with ranges and pack sizes planned so premium Kurly lines are not undercut elsewhere. See our platforms page for the wider Korean grocery picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-clipboard-check",
    "value": "Curated",
    "label": "MD-approved ranges"
  },
  {
    "icon": "fa-solid fa-snowflake",
    "value": "Cold chain",
    "label": "Chilled & frozen"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Dawn delivery",
    "label": "Kurly's signature"
  },
  {
    "icon": "fa-solid fa-leaf",
    "value": "Premium",
    "label": "Fresh-led grocery"
  }
];

const heroChecks = [
  "Honest model first: Kurly is curated and MD-approved — product quality, food-safety documentation and cold-chain capability decide acceptance, and Kurly makes that call",
  "Product pages written for Korean grocery shoppers who read origin, ingredients, shelf life and storage before price",
  "Pricing modelled after supply terms, promotional funding, cold-chain logistics and wastage, so a busy Chuseok is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No MD case",
    "body": "Approaching Kurly with a price list instead of a category and quality argument."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Food-safety gaps",
    "body": "Import, labelling or allergen documentation missing when the MD asks."
  },
  {
    "icon": "fa-solid fa-snowflake",
    "title": "Cold-chain breaks",
    "body": "Product arriving out of temperature spec and rejected at inbound."
  },
  {
    "icon": "fa-solid fa-hourglass-half",
    "title": "Shelf life too short",
    "body": "Dates that cannot survive storage, delivery and a household fridge."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Appetite-free imagery",
    "body": "Grey packshots beside Kurly's polished food photography."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Labels shoppers cannot read",
    "body": "Origin, ingredients and storage left in another language or missing."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only on deal days because full-price pages never earned trust."
  },
  {
    "icon": "fa-solid fa-gift",
    "title": "Gift-set season missed",
    "body": "Seollal and Chuseok sets unplanned until the MD calendar has closed."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Packaging failures",
    "body": "Leaks, crush and thaw in transit, reviewed in public."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Wastage unmodelled",
    "body": "Short-dated stock written off because nobody forecast the week."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Freshness reviews ignored",
    "body": "Quality complaints unanswered while the rating slides."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No basket thinking",
    "body": "Single lines with no pairings, sets or weekly-shop role."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Kurly Account Management",
    "body": "MD approval readiness, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, imagery and delivery information completed to Kurly standard, in Korean."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Kurly SEO & Discovery",
    "body": "Keyword research for how Korean premium grocery shoppers actually search and browse inside Kurly.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Paid Visibility",
    "body": "Campaigns and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Seollal and Chuseok gift sets, kimjang season and year-end entertaining planned with stock, content and capacity ready well ahead."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that survives comparison in a Kurly grid.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Delivery clarity, attachment and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across Kurly, Coupang, SSG and Naver Smart Store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Korean premium grocery shoppers search behaviour, in Korean",
      "Competitor range and price analysis across fresh, chilled, frozen and premium packaged food",
      "Category, attribute and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Korean titles naming origin, cut, weight and storage the way grocery shoppers search",
      "Full ingredients, allergens, shelf life, storage and serving detail on every listing",
      "Chilled, frozen or ambient handling and dawn-delivery cut-offs explained clearly",
      "Copy written for Korean premium grocery shoppers, not translated catalogue text"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, pack or option",
      "Category placement matched to Kurly architecture",
      "Imagery and content standards for direct comparison",
      "Seasonal architecture, core lines versus promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns and enquiry analysis feeding listing fixes",
      "End-of-season markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — MD approval file, range and shop presentation",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across Korean premium grocery"
  ],
  [
    "Customer service coordination in Korean, within Kurly response standards",
    "Operational monitoring — cold-chain inbound, shelf-life and dawn-delivery standards",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and campaign maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Korean premium grocery shoppers search behaviour",
    "Title optimization with product and option terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings, reviews and repeat buyers as standing visibility inputs"
  ],
  [
    "Price position against comparable Korean premium grocery ranges, delivery included",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across Kurly, Coupang, SSG and Naver Smart Store"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches complementary lines"
  ],
  [
    "Campaign timing built around Seollal and Chuseok gift sets, kimjang season and year-end entertaining",
    "Creative and copy prepared for every event window",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against supply terms, promotional funding, cold-chain logistics and wastage",
    "Channel-level budget split across Kurly and adjacent channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch and delivery performance tracking — cold-chain inbound, shelf-life and dawn-delivery standards"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across Korean premium grocery competitors"
  ],
  [
    "Product compliance and data maintenance",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fdb-acquisition.webp",
    "alt": "Fresh salmon, peppers, lemon and greens laid out for food photography",
    "title": "Fresh range photography"
  },
  {
    "img": "/images/fdb-subscription.webp",
    "alt": "A gift box of croissants, strawberries and pastries",
    "title": "Gift-set presentation"
  },
  {
    "img": "/images/uk-ind-food.webp",
    "alt": "Printed food pouches with fruit illustrations in neat rows",
    "title": "Packaged food range"
  },
  {
    "img": "/images/aus-ind-food.webp",
    "alt": "Rows of kraft coffee bags on a market table",
    "title": "Coffee and pantry lines"
  },
  {
    "img": "/images/can-ind-food.webp",
    "alt": "Pastel and white pouches arranged in rows",
    "title": "Premium pantry presentation"
  },
  {
    "img": "/images/hlt-hero.webp",
    "alt": "Supplement and wellness bottles on a shelf",
    "title": "Wellness grocery lines"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tubes, jar and jade roller laid out flat",
    "title": "Beauty and living range"
  },
  {
    "img": "/images/fdb-hero.webp",
    "alt": "Shelves stocked with labelled food pouches",
    "title": "Curated shelf presentation"
  }
];

const creativeLists: string[][] = [
  [
    "Hero imagery that shows scale and material, not just a packshot",
    "Dimension and size graphics that prevent returns",
    "What's-in-the-box and option visuals",
    "Lifestyle context shoppers can picture at home"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Seasonal campaign creative prepared ahead of peak",
    "Shop presentation maintained to Kurly standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Weekly shop",
  "Freshness check",
  "Dawn delivery",
  "Repeat habit"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Korean premium grocery ranges, delivery included",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Size, material and specification clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Chilled, frozen or ambient handling and dawn-delivery cut-offs explained clearly",
      "Returns process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Weekly grocery habits that repeat without a discount",
      "Seasonal produce and gift sets households return for",
      "Trust in freshness that compounds order after order"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "MD & compliance",
  "Range ready",
  "Season launch",
  "Gift-set peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Korean Food Calendar",
    "items": [
      "Seollal and Chuseok gift sets, kimjang season and year-end entertaining planned well ahead, not the week before",
      "Ranges built around seasonal demand in this market",
      "Stock and delivery capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-line support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after supply terms, promotional funding, cold-chain logistics and wastage",
      "Sell-through quality from event buyers",
      "Learnings fed into the next peak plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "MD-approval readiness, product and food-safety file, cold-chain capability, shelf life, pricing and packaging. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Korean premium grocery keyword research, competitor range analysis, plus a margin model with supply terms, promotional funding, cold-chain logistics and wastage in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Seollal and Chuseok gift sets, kimjang season and year-end entertaining, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and delivery information before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to peak, scaled into real demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or Kurly, Coupang, SSG and Naver Smart Store."
  }
];

const fitRows = [
  {
    "goal": "Get MD approval and launch",
    "fit": "Approval readiness — category case, food-safety file, samples and cold-chain plan."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve in-platform discovery",
    "fit": "Kurly SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for Seollal and Chuseok gift sets, kimjang season and year-end entertaining."
  },
  {
    "goal": "Protect ratings",
    "fit": "Responsive customer care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear end-of-season stock",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged lines."
  },
  {
    "goal": "Expand beyond one channel",
    "fit": "Multi-channel strategy across Kurly, Coupang, SSG and Naver Smart Store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-clipboard-check",
    "title": "MD-Ready Preparation",
    "body": "Category case, samples and food-safety file built the way Kurly merchandisers actually decide."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Kurly; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-snowflake",
    "title": "Cold-Chain Discipline",
    "body": "Temperature, shelf life and packaging treated as conversion work, not logistics admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Freshness reviews monitored weekly, because Kurly shoppers read them before price."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Korean Food Calendar",
    "body": "Seollal, Chuseok, kimjang and year-end planned as supply schedules, not promotions."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, wastage and repeat rate drive range decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Margin after supply terms, promotions, logistics and wastage — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Kurly alongside Coupang, SSG and Naver, with pack sizes and pricing kept in harmony."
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
    "name": "Hanul Pantry",
    "sub": "Kurly — premium packaged food",
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Jars and pouches of pantry goods on wooden shelves",
    "gallery": "Hanul MD range presentation",
    "challenge": "Strong product, no category case: a price list, thin Korean labelling and imagery below the Kurly bar.",
    "services": "MD readiness, catalogue and creative.",
    "strategy": "Build the category argument, complete the food-safety and labelling file, and reshoot the range for premium grocery.",
    "result": "A ranged line with pages that earn full-price trust.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Seorak Coffee",
    "sub": "Kurly — coffee & pantry",
    "img": "/images/usa-ind-food.webp",
    "alt": "Coffee bags lined up on a wooden counter",
    "gallery": "Seorak weekly-shop range",
    "challenge": "Sales only on deal days, no sets, and short-dated stock written off each season.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Weekly-shop pack architecture, gift sets for Chuseok, and shelf-life forecasting by line.",
    "result": "Less wastage and a steadier weekly habit.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Wastage"
      },
      {
        "value": "Higher",
        "label": "Repeat rate"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      }
    ]
  },
  {
    "name": "Mirae Kitchen",
    "sub": "Kurly — chilled convenience",
    "img": "/images/fdb-acquisition-2.webp",
    "alt": "A plain white food pouch standing on a stone counter",
    "gallery": "Mirae packaging rebuild",
    "challenge": "Chilled lines leaking and crushing in transit, with freshness reviews sliding.",
    "services": "Packaging, cold chain and ratings.",
    "strategy": "Rebuild packaging to cold-chain standard, tighten inbound temperatures, and answer every freshness review.",
    "result": "Ratings recovered and peak availability held.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Ratings"
      },
      {
        "value": "Fewer",
        "label": "Damage claims"
      },
      {
        "value": "Higher",
        "label": "Peak availability"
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
    <div className="kur-card-head">
      <span className="kur-tile kur-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="kur-list-card">
      <div className="kur-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function KurlySellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero kur-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Kurly Seller Management</Pill>
              <h1>Kurly Seller Management for Premium Grocery Brands</h1>
              <p className="lead">Kurly built Korea's premium online grocery habit: curated fresh and packaged food, exacting quality standards and the dawn delivery that changed how Seoul households shop. It is not an open marketplace you simply join. Merchandisers choose what earns a place, products are tasted and checked, and cold-chain discipline decides whether you keep it. We prepare food brands for that bar — honestly, including telling you when Kurly is not your first Korean channel.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row kur-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kurly audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="kur-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fdb-freshness.webp"
                  alt="A grower holding a crate of freshly harvested onions and spring onions"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="kur-hero-stats">
                {heroStats.map((s) => (
                  <div className="kur-hero-stat" key={s.label}>
                    <span className="kur-hero-stat-icon">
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
      <section className="section kur-page">
        <div className="container">
          <div className="kur-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Kurly seller challenges we solve</h2>
            <p className="lead">Kurly rewards food brands that can match its quality and cold-chain standards. Most stalled suppliers have an approval, compliance or freshness problem long before price is the issue.</p>
          </div>
          <div className="kur-prob-grid">
            {problems.map((pr) => (
              <article className="kur-prob-card" key={pr.title}>
                <span className="kur-tile kur-tile-orange kur-tile-lg">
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
      <section className="section section-soft kur-page">
        <div className="container">
          <div className="kur-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Kurly services</h2>
            <p className="lead">Eight services covering the whole Kurly operation. MD approval, food safety and cold-chain capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="kur-services-grid">
            {services.map((sv) => (
              <article className="kur-service-card" key={sv.num}>
                <p className="kur-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="kur-closing">Selling elsewhere in Korea too? See <Link href="/platforms/">all platforms we support</Link> for the wider Korean grocery picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft kur-page">
        <div className="container">
          <div className="kur-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Shelf-life discipline and inbound reliability are the two things that most often hold a supplier back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="kur-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Kurly.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section kur-page">
        <div className="container">
          <div className="kur-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because the MD judges the product page before the shopper ever does.</p>
          </div>
          <div className="kur-ops-grid">
            {catalogCards.map((c) => (
              <article className="kur-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kur-closing">On the last few food brands we took on, most pages never stated shelf life, storage or origin clearly. Fixing that is usually free conversion and fewer freshness complaints.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft kur-page">
        <div className="container">
          <div className="kur-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Kurly search &amp; organic visibility</h2>
            <p className="lead">Kurly discovery mixes grocery search, curated collections, recipes and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="kur-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  kur-page">
        <div className="container">
          <div className="kur-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Kurly advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Kurly centre on curated events, gift-set seasons and sponsored visibility where eligible. Timing them to the food calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="kur-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft kur-page">
        <div className="container">
          <div className="kur-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the shelf when your line sits beside Kurly's best. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="kur-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="kur-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="kur-bullets-card">
            <div className="kur-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="kur-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section kur-page kur-navy">
        <div className="container">
          <div className="kur-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout or delivery, so optimization means everything upstream — and on Kurly, freshness trust does much of the selling.</p>
          </div>
          <div className="kur-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="kur-journey-item">
                <h4 className="kur-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right kur-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kur-conv-grid">
            {conversionCards.map((c) => (
              <article className="kur-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list kur-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="kur-closing kur-closing-navy">A brand that only trades on deal days quietly trains households to wait. Building a full-price weekly habit is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  kur-page">
        <div className="container">
          <div className="kur-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, freshness reviews and inbound performance affect buyer trust and supplier standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section kur-page">
        <div className="container">
          <div className="kur-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Korean food calendar concentrates around Seollal and Chuseok gift sets, kimjang and year-end entertaining. Planning supply around them decides a large share of the year.</p>
          </div>
          <div className="kur-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="kur-timeline-item">
                <h4 className="kur-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right kur-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kur-ops-grid">
            {campaignCards.map((c) => (
              <article className="kur-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kur-closing">Peak moments are won on supply and shelf-life preparation, not last-minute price cuts. Treating Chuseok as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft kur-page">
        <div className="container">
          <div className="kur-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Kurly growth process</h2>
            <p className="lead">Six steps. MD approval and cold-chain readiness sit at the front, because nothing else can start until Kurly ranges the product.</p>
          </div>
          <div className="kur-steps-grid">
            {steps.map((st) => (
              <article className="kur-step-card" key={st.num}>
                <p className="kur-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="kur-closing">Promoting a line that arrives out of spec is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section kur-page">
        <div className="container">
          <div className="kur-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Kurly services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most food brands need two of these, not eight.</p>
          </div>
          <div className="kur-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`kur-compare-row${i % 2 === 1 ? " kur-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft kur-page">
        <div className="container">
          <div className="kur-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Kurly</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="kur-why-grid">
            {whyUs.map((w) => (
              <article className="kur-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section kur-page">
        <div className="container">
          <div className="kur-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Kurly results &amp; case studies</h2>
            <p className="lead">Three food brands in Korea with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="kur-case-grid">
            {cases.map((c) => (
              <article className="kur-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="kur-case-sub">{c.sub}</p>
                <Image className="kur-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="kur-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="kur-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="kur-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="kur-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="kur-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="kur-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="kur-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row kur-case-btns">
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
      <section className="section kur-page">
        <div className="container">
          <div className="kur-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Kurly FAQs</h2>
            <p className="lead">Eight questions that come up in most Kurly conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section kur-page final-cta-blue kur-cta">
        <div className="container">
          <h2>Find out what your food brand could do on Kurly</h2>
          <p className="lead">Book a Kurly audit. We will review MD readiness, food-safety file, cold chain, shelf life, pricing and packaging, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row kur-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kurly audit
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
