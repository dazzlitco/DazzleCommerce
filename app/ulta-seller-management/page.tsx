import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Ulta UB Marketplace Seller Management Agency | US Beauty Brand Growth",
  description: "Ulta UB Marketplace seller management for beauty brands: curated application support, shade and ingredient catalog content, Ultamate Rewards audience, US fulfilment, promotions and compliance.",
  alternates: { canonical: "https://dazzlecommerce.com/ulta-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ulta-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Ulta UB Marketplace Seller Management Agency | US Beauty Brand Growth",
    description: "Ulta UB Marketplace seller management for beauty brands: curated application support, shade and ingredient catalog content, Ultamate Rewards audience, US fulfilment, promotions and compliance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ulta UB Marketplace Seller Management Agency | US Beauty Brand Growth",
    description: "Ulta UB Marketplace seller management for beauty brands: curated application support, shade and ingredient catalog content, Ultamate Rewards audience, US fulfilment, promotions and compliance.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Ulta UB Marketplace?",
    "a": "No. UB Marketplace is curated: brands apply or are invited, Ulta reviews category fit, product safety and labeling, assortment and service capability, and only approved sellers trade on ulta.com. Categories Ulta already covers deeply can be closed even to good brands. We can prepare a credible application, assortment and catalog, but acceptance, category approval and any launch date sit entirely with Ulta and are never guaranteed."
  },
  {
    "q": "What is Ulta UB Marketplace, exactly?",
    "a": "It is Ulta Beauty's third-party marketplace inside ulta.com, extending the store assortment with approved brands across skincare, makeup, hair, fragrance, wellness and beauty tools. Products appear to Ulta's specialist online audience alongside its own range, with marketplace fulfillment and terms shown to the shopper."
  },
  {
    "q": "Who fulfils Ulta UB Marketplace orders?",
    "a": "You do, in the usual marketplace model: marketplace orders ship from the seller rather than an Ulta store, and delivery timing, returns and product condition are your responsibility. Sealed, in-date, authentic product and careful packaging are core expectations in beauty, not extras."
  },
  {
    "q": "What do we need as a US seller?",
    "a": "Expect to evidence a US business, tax and banking arrangements, brand authorization, authentic and in-date product, compliant ingredient and allergen labeling, defensible claims, US delivery coverage and responsive customer service. Requirements are set by Ulta and can change, so we check your position before you apply."
  },
  {
    "q": "How do Ulta UB Marketplace fees work?",
    "a": "Plan around category-dependent commission under the terms Ulta offers you, plus your own shipping, packaging, samples and returns costs. Rates are not one flat published tariff for everyone, and small basket shipping can decide whether a hero product works at all. We model net margin per product on your actual offered terms before any assortment is committed, rather than quoting a generic rate card."
  },
  {
    "q": "Do marketplace orders earn Ultamate Rewards points?",
    "a": "Loyalty treatment, event eligibility and promotional mechanics for marketplace items are set by Ulta and can differ from store assortment and change over time. We confirm the current position for your category before building a plan that depends on points or event inclusion."
  },
  {
    "q": "Who owns the Ulta UB Marketplace account and catalog?",
    "a": "You do, always. The seller account, catalog, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Ulta alongside Amazon Beauty, Walmart and your own store?",
    "a": "Yes. One catalog and stock pool can serve several US channels, with assortment, pricing and promotions planned so channels do not undercut each other or break Ulta requirements. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "value": "Curated",
    "label": "Approved beauty brands"
  },
  {
    "icon": "fa-solid fa-id-card",
    "value": "Ultamate",
    "label": "Rewards audience"
  },
  {
    "icon": "fa-solid fa-palette",
    "value": "Beauty",
    "label": "Skin, hair, makeup"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Seller-led",
    "label": "US fulfilment"
  }
];

const heroChecks = [
  "Honest model first: UB Marketplace is curated and application-based — beauty category fit, compliance and service decide acceptance, and Ulta makes that call",
  "Catalog built around shade, finish, skin type and ingredients, because that is how beauty shoppers actually filter and choose",
  "Pricing modelled after category commission, seller shipping, samples and returns, with replenishment — not one-off trial — as the prize"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No application strategy",
    "body": "Applying with a general marketplace feed and no case for what the brand adds to Ulta's assortment."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance gaps",
    "body": "Ingredient, allergen, claims or authorization evidence missing when Ulta asks for it."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles shoppers cannot search",
    "body": "Product names without the concern, ingredient, shade and size terms beauty shoppers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Shade content that misleads",
    "body": "Swatches that do not match the product, and wrong-shade returns as the result."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Authenticity doubt",
    "body": "Thin packaging imagery and no seal or batch signals on a site shoppers trust for genuine product."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Trial only on deal events because full-price listings never earned reviews or confidence."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Season missed",
    "body": "Sun care, holiday sets and new-year routines arriving after the shopper already bought."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Expiry and batch risk",
    "body": "Slow shades aging in the warehouse with no markdown or rotation plan."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Shade, reaction and delivery questions answered late, damaging ratings."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Hero shades out of stock",
    "body": "Core shades unavailable in peak while fringe shades tie up cash."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No replenishment path",
    "body": "No routine, refill or subscribe-style thinking, so every sale must be won again."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Routines unattached",
    "body": "Cleanser, treatment and moisturizer never merchandised as the routine shoppers want."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Ulta UB Marketplace Account Management",
    "href": "/ecommerce-management/",
    "body": "Application case, assortment planning and the weekly trading rhythm once Ulta approves you and the storefront is live."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, shade, finish, size, ingredients and directions, imagery and delivery information completed to Ulta retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Ulta SEO & Discovery",
    "href": "/ecommerce-seo/",
    "body": "Keyword research for how US beauty shoppers search by concern, ingredient, shade and brand inside a specialist retailer."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "href": "/ecommerce-ppc/",
    "body": "Promotional events and sponsored visibility where eligible, always modelled against net margin."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "spring beauty events, summer skin and sun care, fall fragrance and holiday gifting planned with stock, content and shipping capacity ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Shade-true swatches, texture and routine imagery that survive a specialist comparison."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Delivery clarity, routines, refills and complementary shades and honest availability that complete baskets."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "href": "/ecommerce-marketing/",
    "body": "Sell-through by line and season, plus a route across Amazon Beauty, Walmart and your own store."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from how US beauty shoppers search by concern, ingredient, shade and brand inside a specialist retailer",
      "Competitor assortment and price analysis across Sephora, Amazon Beauty and brand direct sites",
      "Category, attribute and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and the deciding detail clear",
      "Full shade, finish, size, ingredients and directions on every listing",
      "Seller delivery, charges and returns explained up front",
      "Claims kept inside what the product and label can actually support"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog Structure",
    "items": [
      "Variants grouped the way shoppers filter — shade, size, scent and formula",
      "Category placement matched to Ulta merchandising architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal architecture, core lines versus promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns-reason analysis feeding listing fixes, especially wrong-shade and reaction returns",
      "End-of-season markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — application file, assortment and brand presentation",
    "Catalog maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across Sephora, Amazon Beauty and brand direct sites"
  ],
  [
    "Customer service coordination within Ulta response standards",
    "Operational monitoring — dispatch, tracking, delivery and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and event maintenance where eligible",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from how US beauty shoppers search by concern, ingredient, shade and brand inside a specialist retailer",
    "Title optimization with product and deciding terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against Sephora, Amazon Beauty and brand direct sites, delivery included",
    "Seasonal content refreshed ahead of beauty events and the holidays",
    "Competitor tracking across US marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches routines, refills and complementary shades"
  ],
  [
    "Campaign timing built around spring beauty events, summer skin and sun care, fall fragrance and holiday gifting",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against commission, delivery and returns",
    "Channel-level budget split across Ulta and other US channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch, tracking and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis, with wrong-shade and reaction returns watched closely",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across Sephora, Amazon Beauty and brand direct sites"
  ],
  [
    "Product compliance and data maintenance — ingredient and allergen labeling, claims discipline and product safety",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "title": "Skincare routines"
  },
  {
    "img": "/images/bty-acquisition.webp",
    "alt": "A beauty shopper holding an open compact",
    "title": "Makeup and shade"
  },
  {
    "img": "/images/bty-conversion.webp",
    "alt": "Three skincare products arranged on a white table",
    "title": "Hero product imagery"
  },
  {
    "img": "/images/bty-socialproof.webp",
    "alt": "A customer showing her skin after a skincare routine",
    "title": "Reviews and results"
  },
  {
    "img": "/images/bty-insight-seo.webp",
    "alt": "White and blue skincare bottles on a table",
    "title": "Ingredient-led search"
  },
  {
    "img": "/images/bty-insight-conversion.webp",
    "alt": "A shelf lined with bottles of beauty products",
    "title": "Assortment depth"
  },
  {
    "img": "/images/bty-insight-retention.webp",
    "alt": "Beauty products beside an open box on a white surface",
    "title": "Replenishment and sets"
  },
  {
    "img": "/images/hlt-hero.webp",
    "alt": "A row of supplement and vitamin bottles on a shelf",
    "title": "Wellness adjacency"
  }
];

const creativeLists: string[][] = [
  [
    "Shade-true swatches on a range of skin tones",
    "Texture, finish and coverage close-ups",
    "Ingredient and routine-step graphics",
    "Before, during and after application imagery"
  ],
  [
    "Size and value comparison visuals",
    "Holiday gifting and set creative",
    "Creator-style application clips",
    "Packaging and seal imagery that signals authenticity"
  ]
];

const journeyLabels = [
  "Concern search",
  "Shade check",
  "Routine",
  "Replenishment"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against Sephora, Amazon Beauty and brand direct sites, delivery included",
      "Assortment architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Shade, finish, size, ingredients and directions clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Seller delivery explained before purchase",
      "Returns process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges beauty shoppers return for",
      "Routines, refills and complementary shades and replenishment",
      "Ultamate Rewards-context buying that becomes a habit"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Compliance",
  "Catalog ready",
  "Event launch",
  "Holiday peak",
  "Replenishment"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "US Beauty Calendar",
    "items": [
      "spring beauty events, summer skin and sun care, fall fragrance and holiday gifting planned well ahead",
      "Assortments built around concerns and seasons — sun care, holiday sets, new-year routines — with sets ready before the event",
      "Stock and carrier capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin, where events are open to sellers",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across US channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows where eligible",
      "Imagery and title refresh ahead of peak",
      "New-line support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after commission, delivery and returns",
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
    "body": "Application readiness, category fit, catalog quality, pricing, imagery, fulfilment and returns. If Ulta is the wrong channel for the assortment, we say so. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "US keyword research, competitor assortment analysis across Sephora, Amazon Beauty and brand direct sites, plus a margin model with commission, delivery and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around spring beauty events, summer skin and sun care, fall fragrance and holiday gifting, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalog, imagery and delivery information before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Events and visibility timed to peak, scaled into demand where seller eligibility allows."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories with Ulta approval, or adjacent US channels."
  }
];

const fitRows = [
  {
    "goal": "Get approved and launch",
    "fit": "Application readiness — category-fit case, catalog and US compliance file. Ulta decides; we make the case hard to ignore."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalog management — shade, finish, size, ingredients and directions, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Ulta SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalog optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for beauty events and the holidays."
  },
  {
    "goal": "Protect ratings",
    "fit": "Responsive customer care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Build replenishment",
    "fit": "Routine bundles, refill paths and review depth so trial turns into repeat purchase."
  },
  {
    "goal": "Expand across the US",
    "fit": "Multi-channel strategy across Ulta, Amazon Beauty, Walmart and your own store on one catalog plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Beauty-Counter Focus",
    "body": "Ulta shoppers compare mass and prestige in one basket and read ingredients and reviews closely; we build listings for that scrutiny, not for a generic marketplace grid."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Ulta, and some categories are simply closed or full. We prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalog Discipline",
    "body": "Shade, finish, size, ingredients and directions and delivery information treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Dispatch, tracking and returns monitored weekly, because Ulta holds marketplace sellers to its own service reputation."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "US Calendar Discipline",
    "body": "spring beauty events, summer skin and sun care, fall fragrance and holiday gifting planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, fulfilment and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Ulta alongside Amazon Beauty, Walmart and your own store, with catalog and pricing kept in harmony."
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
    "name": "Fernwood Skin",
    "sub": "Ulta UB Marketplace — skincare",
    "img": "/images/bty-hero.webp",
    "alt": "Blue and white beauty tubes, pumps and dropper bottles on shelves",
    "gallery": "Fernwood routine rebuild",
    "challenge": "A loved serum with no routine around it, missing ingredient content and no replenishment path.",
    "services": "Catalog, routine merchandising and reviews.",
    "strategy": "Full ingredient and concern-led listings, routine bundles, and refill timing built into post-purchase content.",
    "result": "Larger baskets and steadier repeat purchase on the same range.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      },
      {
        "value": "Higher",
        "label": "Conversion"
      }
    ]
  },
  {
    "name": "Sabaa Beauty",
    "sub": "Ulta UB Marketplace — color cosmetics",
    "img": "/images/case-studies-sabaa-beauty.webp",
    "alt": "Beauty products presented in warm, soft light",
    "gallery": "Sabaa shade system",
    "challenge": "Shade names shoppers could not decode and swatches that generated wrong-shade returns.",
    "services": "Creative, catalog and shade architecture.",
    "strategy": "Shade-true swatches across skin tones, undertone guidance, and titles written around finish and coverage.",
    "result": "Fewer wrong-shade returns and stronger full-price conversion.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Shade returns"
      },
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
      }
    ]
  },
  {
    "name": "Northbound Grooming",
    "sub": "Ulta UB Marketplace — men's grooming",
    "img": "/images/etsy-case-grooming.webp",
    "alt": "A beard balm bottle in a bathroom setting",
    "gallery": "Northbound gifting sets",
    "challenge": "Steady direct sales, no presence where gift buyers and partners shop for grooming.",
    "services": "Assortment, gifting and campaigns.",
    "strategy": "Gift-ready sets, concern-led content for beard and skin, and holiday stock planned a quarter out.",
    "result": "A new gifting season and repeat replenishment after it.",
    "metrics": [
      {
        "value": "New",
        "label": "Gift demand"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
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
    <div className="ult-card-head">
      <span className="ult-tile ult-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ult-list-card">
      <div className="ult-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function UltaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ult-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Ulta UB Marketplace Seller Management</Pill>
              <h1>Ulta UB Marketplace Seller Management for Beauty Brands</h1>
              <p className="lead">Ulta Beauty is where a large share of US beauty shoppers already compare mass and prestige brands side by side, and its UB Marketplace extends ulta.com beyond the store assortment with approved third-party brands. That is a rare door into a specialist beauty audience — and a curated one. Category fit, product safety and labeling, shade and ingredient content and service standards decide who gets in and who keeps selling. We prepare beauty brands for that review and run the catalog like a beauty counter, not a general marketplace feed.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ult-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Ulta audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ult-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/usa-ind-beauty.webp"
                  alt="Shelves stocked with skincare and cosmetics products"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ult-hero-stats">
                {heroStats.map((s) => (
                  <div className="ult-hero-stat" key={s.label}>
                    <span className="ult-hero-stat-icon">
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
      <section className="section ult-page">
        <div className="container">
          <div className="ult-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Ulta UB Marketplace seller challenges we solve</h2>
            <p className="lead">Ulta rewards brands that add something its stores do not already carry and can document that their products are safe, labeled and authentic. Most stalled beauty brands have a compliance, shade-content or replenishment problem long before price.</p>
          </div>
          <div className="ult-prob-grid">
            {problems.map((pr) => (
              <article className="ult-prob-card" key={pr.title}>
                <span className="ult-tile ult-tile-orange ult-tile-lg">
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
      <section className="section section-soft ult-page">
        <div className="container">
          <div className="ult-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Ulta UB Marketplace services</h2>
            <p className="lead">Eight services covering the whole US marketplace operation. On Ulta, approval, category fit and catalog depth gate everything else, so that is where the work starts.</p>
          </div>
          <div className="ult-services-grid">
            {services.map((sv) => (
              <article className="ult-service-card" key={sv.num}>
                <p className="ult-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ult-closing">Selling elsewhere in the US too? See <Link href="/platforms/">all platforms we support</Link> for the wider US picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ult-page">
        <div className="container">
          <div className="ult-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Shade availability, expiry and batch discipline, and dispatch reliability are what most often hold a beauty seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ult-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Ulta UB Marketplace.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ult-page">
        <div className="container">
          <div className="ult-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because curated approval and comparison with Ulta's own assortment both judge the listing before the shopper does.</p>
          </div>
          <div className="ult-ops-grid">
            {catalogCards.map((c) => (
              <article className="ult-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ult-closing">On the last few beauty brands we audited, the ingredient list and shade guidance were missing from most listings. On a specialist site, that is the sale walking to a competitor.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ult-page">
        <div className="container">
          <div className="ult-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Ulta search &amp; organic visibility</h2>
            <p className="lead">Ulta discovery mixes site search, category browsing, loyalty and seasonal campaigns. Keywords alone address one of four — how US beauty shoppers search by concern, ingredient, shade and brand inside a specialist retailer is the behavior we build for.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ult-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ult-page">
        <div className="container">
          <div className="ult-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Ulta advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around UB Marketplace center on Ulta beauty events, seasonal campaigns and sponsored visibility where eligible — seller inclusion in the retailer's own events is never automatic. Timing to the beauty calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ult-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ult-page">
        <div className="container">
          <div className="ult-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside Ulta's own range. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="ult-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ult-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ult-bullets-card">
            <div className="ult-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ult-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ult-page ult-navy">
        <div className="container">
          <div className="ult-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream. On Ulta, shade confidence, ingredients, reviews and authenticity do much of the selling.</p>
          </div>
          <div className="ult-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ult-journey-item">
                <h4 className="ult-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ult-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ult-conv-grid">
            {conversionCards.map((c) => (
              <article className="ult-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ult-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ult-closing ult-closing-navy">A beauty brand bought once on promotion and never replenished has rented a customer. Building the routine and the refill path is usually worth more than a deeper discount.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ult-page">
        <div className="container">
          <div className="ult-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ult-page">
        <div className="container">
          <div className="ult-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The US retail calendar here concentrates around spring beauty events, summer skin and sun care, fall fragrance and holiday gifting. Planning assortment, stock and carrier capacity around them decides a large share of the year.</p>
          </div>
          <div className="ult-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ult-timeline-item">
                <h4 className="ult-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ult-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ult-ops-grid">
            {campaignCards.map((c) => (
              <article className="ult-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ult-closing">Beauty peaks are won on sets, shade availability and review depth prepared months out, not last-minute price cuts.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ult-page">
        <div className="container">
          <div className="ult-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Ulta UB Marketplace growth process</h2>
            <p className="lead">Six steps. Approval, category fit and catalog quality sit at the front, because nothing else can start until Ulta accepts the brand and products are shoppable.</p>
          </div>
          <div className="ult-steps-grid">
            {steps.map((st) => (
              <article className="ult-step-card" key={st.num}>
                <p className="ult-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ult-closing">Promoting a thin catalog harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ult-page">
        <div className="container">
          <div className="ult-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Ulta UB Marketplace services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="ult-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ult-compare-row${i % 2 === 1 ? " ult-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ult-page">
        <div className="container">
          <div className="ult-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Ulta UB Marketplace</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="ult-why-grid">
            {whyUs.map((w) => (
              <article className="ult-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ult-page">
        <div className="container">
          <div className="ult-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Ulta UB Marketplace results &amp; case studies</h2>
            <p className="lead">Three skincare, makeup and grooming brands in the US with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="ult-case-grid">
            {cases.map((c) => (
              <article className="ult-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ult-case-sub">{c.sub}</p>
                <Image className="ult-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ult-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ult-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ult-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ult-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ult-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ult-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ult-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ult-case-btns">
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
      <section className="section ult-page">
        <div className="container">
          <div className="ult-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Ulta UB Marketplace FAQs</h2>
            <p className="lead">Eight questions that come up in most Ulta UB Marketplace conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ult-page final-cta-blue ult-cta">
        <div className="container">
          <h2>Find out what your brand could do on Ulta UB Marketplace</h2>
          <p className="lead">Book a Ulta audit. We will review application readiness, category fit, catalog quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ult-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Ulta audit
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
