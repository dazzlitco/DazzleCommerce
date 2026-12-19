import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Kmart Australia Marketplace Seller Management Agency | AU & NZ",
  description: "Kmart Australia marketplace seller management: curated value-range applications, catalogue data, GST and consumer-law compliance, local fulfilment and promotions.",
  alternates: { canonical: "https://dazzlecommerce.com/kmart-australia-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/kmart-australia-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Kmart Australia Marketplace Seller Management Agency | AU & NZ",
    description: "Kmart Australia marketplace seller management: curated value-range applications, catalogue data, GST and consumer-law compliance, local fulfilment and promotions.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kmart Australia Marketplace Seller Management Agency | AU & NZ",
    description: "Kmart Australia marketplace seller management: curated value-range applications, catalogue data, GST and consumer-law compliance, local fulfilment and promotions.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell on Kmart Australia's marketplace?",
    "a": "No. Ranges are curated to complement a disciplined value offer, and sellers are assessed on fit, price, quality, compliance and service. We prepare the case properly, but acceptance is Kmart's decision and never guaranteed."
  },
  {
    "q": "Is Kmart Australia the same as Kmart in the US?",
    "a": "No. Kmart Australia is a Wesfarmers business operating in Australia and New Zealand and is distinct from the US Kmart chain. Terms, range and shopper expectations should be planned for the Australian business only."
  },
  {
    "q": "Does an Australian listing automatically cover New Zealand?",
    "a": "Do not assume so. Currency, GST treatment, consumer law, freight and range decisions differ. We confirm exactly what your agreement covers before promising NZ delivery."
  },
  {
    "q": "What fees should we model?",
    "a": "Category-dependent commission under your commercial terms, plus GST handling, freight, returns, faulty-goods handling and any promotional investment. On low-priced lines freight often matters more than commission, so we model delivered net margin by zone."
  },
  {
    "q": "What compliance matters most?",
    "a": "Australian Consumer Law guarantees, accurate pricing and discount claims, product safety and mandatory standards, and category rules such as electrical, kids' products or button batteries where relevant. Evidence should exist before application."
  },
  {
    "q": "Who fulfils marketplace orders?",
    "a": "Plan on seller-led local fulfilment unless your terms say otherwise, with dispatch times and regional lead times you can actually keep in peak."
  },
  {
    "q": "How do we compete with Kmart's own range?",
    "a": "By filling a gap or proving better value on the page — pack size, material, capacity, warranty and delivered price — not by listing the same item dearer and hoping search hides it."
  },
  {
    "q": "Who owns the account and catalogue?",
    "a": "Your business does — seller relationship, product data and history. We operate with granted access and document everything for handover."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-tags",
    "value": "Value-first",
    "label": "Price must be obvious"
  },
  {
    "icon": "fa-solid fa-people-roof",
    "value": "Households",
    "label": "Family-led demand"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Curated",
    "label": "Selected sellers only"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Local",
    "label": "AU dispatch expected"
  }
];

const heroChecks = [
  "Honest model first: Kmart Australia curates its marketplace and protects a low-price promise — acceptance, category and timing are its decision, never guaranteed",
  "Value proved on the page: pack count, size, material and delivered price clear enough to compare against Kmart's own range in seconds",
  "GST, Australian Consumer Law, safety standards and regional freight modelled before a 'cheap' price is promised"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No value case",
    "body": "A catalogue priced like a specialty store, with no reason for a Kmart shopper to choose it."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Confusing Kmart AU with the US",
    "body": "Assumptions imported from the unrelated American chain about range, terms or brand."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Delivered price hidden",
    "body": "A low shelf price undone by freight the shopper only sees late."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Pack-count ambiguity",
    "body": "Single, twin and bulk packs titled so similarly that comparison is impossible."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Safety file missing",
    "body": "Kids, electrical or battery products without the standards evidence ready."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Sizes without context",
    "body": "Storage and homewares with no dimensions, capacity or room reference."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Regional freight losses",
    "body": "Metro delivery rates stretched across regional and remote Australia."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Seasonal stock late",
    "body": "Back-to-school or Christmas lines arriving after families have bought."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Returns treated as an afterthought",
    "body": "No simple process for faulty, damaged or wrong-size everyday goods."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Own-brand comparison ignored",
    "body": "Listings that never explain why they beat or complement the Kmart range."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Claims that overreach",
    "body": "Discount, durability or origin claims that cannot be substantiated."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "NZ assumed included",
    "body": "One Australian price, label and freight promise stretched across the Tasman."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Kmart Australia Marketplace Account Management",
    "body": "Readiness, range planning and the weekly trading rhythm once you are approved and live in Australia, with New Zealand treated separately where terms allow.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, imagery and delivery information completed for homewares, kitchen, storage, kids and baby, toys, pet, fitness, tech accessories and seasonal essentials."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Kmart SEO & Discovery",
    "body": "Keyword research around size, pack count, material, age range and 'under a budget' value terms families actually type.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaigns and sponsored visibility where eligible, modelled against kept-order net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Back to school, Easter, Mother's Day, winter home refresh, Click Frenzy-style sale moments, Black Friday and Christmas planned with stock and carrier capacity ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that survives comparison in front of value-conscious families and everyday households.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Delivery clarity, attachment and availability that complete the purchase.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across Amazon Australia, eBay Australia, Catch-style value channels and your own store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from size, pack count, material, age range and 'under a budget' value terms families actually type",
      "Competitor range and delivered-price analysis in your category",
      "Category, attribute and compliance mapping: Australian Consumer Law, GST, product safety and mandatory standards, electrical and button-battery rules where relevant, labelling and accurate country-of-origin and pricing claims"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and the key size, shade, edition or specification clear for value-conscious families and everyday households",
      "Full dimensions, materials, compatibility and safety detail where relevant",
      "Dispatch time, delivery cost and regional lead times explained up front",
      "Copy written for this platform's shoppers, not copied from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, pack, shade or edition",
      "Category placement matched to Kmart architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal architecture, core lines versus promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "End-of-season markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — readiness file, range and brand presentation",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across Australia, with New Zealand treated separately where terms allow"
  ],
  [
    "Customer service coordination within Kmart response standards",
    "Operational monitoring — seller-led local dispatch with clear metro and regional delivery promises",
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
    "Keyword research from size, pack count, material, age range and 'under a budget' value terms families actually type",
    "Title optimization with product and variant terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable ranges in Australia, with New Zealand treated separately where terms allow, delivery included",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and complements"
  ],
  [
    "Campaign timing built around back to school, Easter, Mother's Day, winter home refresh, Click Frenzy-style sale moments, Black Friday and Christmas",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against commission or margin, tax, freight and returns",
    "Budget split across Kmart and adjacent channels",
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
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across Australia, with New Zealand treated separately where terms allow competitors"
  ],
  [
    "Compliance maintenance: Australian Consumer Law, GST, product safety and mandatory standards, electrical and button-battery rules where relevant, labelling and accurate country-of-origin and pricing claims",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a stovetop in a bright kitchen",
    "title": "Kitchen value in use"
  },
  {
    "img": "/images/portfolio-petzz.webp",
    "alt": "Plain cardboard box with a paw print on a bench",
    "title": "Pet and everyday packs"
  },
  {
    "img": "/images/aus-ind-health.webp",
    "alt": "Row of coloured bottles on a shelf against a dark wall",
    "title": "Health and home basics"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded neutral clothing stacked in an open cardboard box",
    "title": "Apparel packs and sizing"
  },
  {
    "img": "/images/aus-market-mobile.webp",
    "alt": "Miniature shopping trolley with a phone on a pink background",
    "title": "Mobile value shopping"
  },
  {
    "img": "/images/sft-merchandising.webp",
    "alt": "Dumbbells, handles and an orange rope on timber",
    "title": "Fitness at home"
  },
  {
    "img": "/images/mel-delivery-experience.webp",
    "alt": "Cardboard parcel on a doorstep in front of a white door",
    "title": "Doorstep delivery clarity"
  },
  {
    "img": "/images/elc-insight-retention.webp",
    "alt": "Orange braided charging cables against a blue background",
    "title": "Tech accessories"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Size, shade, dimension or edition graphics that prevent returns",
    "What's-in-the-box and pack-count visuals",
    "Lifestyle context for homewares, kitchen, storage, kids and baby, toys, pet, fitness, tech accessories and seasonal essentials"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Back to school and Christmas campaign creative",
    "Brand presentation maintained to Kmart standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Intent",
  "Discovery",
  "Delivery check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ranges in Australia, with New Zealand treated separately where terms allow, delivery included",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Size, shade, edition and specification clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Dispatch time, delivery cost and regional lead times explained before purchase",
      "Returns process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges customers return for",
      "Refills, replacements, seasonal essentials and the next room refresh",
      "Habit built on availability, not only discounts"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Australia Retail Calendar",
    "items": [
      "Back to school, Easter, Mother's Day, winter home refresh, Click Frenzy-style sale moments, Black Friday and Christmas planned ahead",
      "Ranges built around seasonal demand",
      "Stock and carrier capacity planned against peak demand"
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
      "Net margin after commission or margin, tax, freight and returns",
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
    "body": "Readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns in Australia, with New Zealand treated separately where terms allow. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword research, competitor range analysis, plus a margin model with commission or wholesale margin, tax, freight and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around back to school, Easter, Mother's Day, winter home refresh, Click Frenzy-style sale moments, Black Friday and Christmas, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and delivery information before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Get ready and launch",
    "fit": "Readiness case, catalogue and compliance file: Australian Consumer Law, GST, product safety and mandatory standards, electrical and button-battery rules where relevant, labelling and accurate country-of-origin and pricing claims."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Kmart SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for back to school and Christmas."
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
    "goal": "Expand across Australia",
    "fit": "Multi-channel strategy across Kmart, Amazon Australia, eBay Australia, Catch-style value channels and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Platform-Shopper Focus",
    "body": "Kmart customers arrive with a specific need in mind; we build listings for value-conscious families and everyday households, not generic marketplace traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "This is a curated, value-led range decision — Kmart Australia is a Wesfarmers business, entirely distinct from the US Kmart chain, and it does not open its shelves to every catalogue; we say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Product data and delivery information treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Dispatch, tracking and returns monitored weekly, because service standards decide standing."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Back to school, Easter, Mother's Day, winter home refresh, Click Frenzy-style sale moments, Black Friday and Christmas planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission or margin, tax, fulfilment and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Kmart alongside Amazon Australia, eBay Australia, Catch-style value channels and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Home storage range",
    "sub": "Kmart Australia Marketplace — home",
    "img": "/images/fur-merchandising.webp",
    "alt": "Minimal living space with curved white seating",
    "gallery": "Dimensions and pack clarity",
    "challenge": "Useful organisers listed without internal dimensions, pack counts or a delivered-price story.",
    "services": "Catalogue, imagery and pricing.",
    "strategy": "Measurement graphics, honest pack architecture and freight included in the value comparison.",
    "result": "A clearer value case and fewer unsuitable purchases.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Value"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Steadier",
        "label": "Sell-through"
      }
    ]
  },
  {
    "name": "Kitchen essentials seller",
    "sub": "Kmart Australia Marketplace — kitchen",
    "img": "/images/portfolio-kitchenary.webp",
    "alt": "White kitchen with red cookware on shelves and bench",
    "gallery": "Seasonal readiness",
    "challenge": "Good basics stocked evenly all year, then missing when families shopped for Christmas and back to school.",
    "services": "Range, stock and promotion planning.",
    "strategy": "Calendar-led heroes, bundles and stock committed ahead of peak.",
    "result": "Peak demand met without blanket discounting.",
    "metrics": [
      {
        "value": "Earlier",
        "label": "Peak readiness"
      },
      {
        "value": "Higher",
        "label": "Basket size"
      },
      {
        "value": "Healthier",
        "label": "Margin"
      }
    ]
  },
  {
    "name": "Everyday tech accessories",
    "sub": "Kmart Australia Marketplace — accessories",
    "img": "/images/aus-journey-delivery.webp",
    "alt": "Courier handing a parcel to a woman at her front door",
    "gallery": "Freight economics",
    "challenge": "Low-priced accessories losing money on regional delivery and faulty-item handling.",
    "services": "Pricing, fulfilment and service.",
    "strategy": "Zone-aware delivered pricing, multi-packs and a simple faulty-goods process.",
    "result": "Regional orders that no longer erase metro profit.",
    "metrics": [
      {
        "value": "Healthier",
        "label": "Net margin"
      },
      {
        "value": "Clearer",
        "label": "Lead times"
      },
      {
        "value": "Fewer",
        "label": "Complaints"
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
    <div className="kma-card-head">
      <span className="kma-tile kma-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="kma-list-card">
      <div className="kma-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function KmartAustraliaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero kma-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Kmart Australia Marketplace Seller Management</Pill>
              <h1>Kmart Australia Marketplace Seller Management for Value Brands</h1>
              <p className="lead">Kmart Australia built its following on low prices for everyday living, so its online marketplace is judged by the same test: does this line give an Australian household obvious value without making delivery, quality or returns a gamble? This is the Australian Kmart — distinct from the unrelated US chain — and third-party ranges are curated to sit beside a very disciplined own-brand offer. We prepare the range case, catalogue and freight economics for that value shopper, rather than listing a premium catalogue and hoping.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row kma-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kmart audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="kma-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-ind-home.webp"
                  alt="Bright living room with a grey sofa, armchairs and large windows"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="kma-hero-stats">
                {heroStats.map((s) => (
                  <div className="kma-hero-stat" key={s.label}>
                    <span className="kma-hero-stat-icon">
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
      <section className="section kma-page">
        <div className="container">
          <div className="kma-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Kmart Australia Marketplace seller challenges we solve</h2>
            <p className="lead">Kmart rewards brands that fit its customers and can meet its service standards in Australia, with New Zealand treated separately where terms allow. Most stalled sellers have a readiness, catalogue or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="kma-prob-grid">
            {problems.map((pr) => (
              <article className="kma-prob-card" key={pr.title}>
                <span className="kma-tile kma-tile-orange kma-tile-lg">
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
      <section className="section section-soft kma-page">
        <div className="container">
          <div className="kma-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Kmart Australia Marketplace services</h2>
            <p className="lead">Eight services covering the whole Kmart Australia Marketplace operation. Readiness, catalogue depth and fulfilment capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="kma-services-grid">
            {services.map((sv) => (
              <article className="kma-service-card" key={sv.num}>
                <p className="kma-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="kma-closing">Selling elsewhere in Australia and New Zealand too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft kma-page">
        <div className="container">
          <div className="kma-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and dispatch and delivery reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="kma-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Kmart Australia Marketplace.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section kma-page">
        <div className="container">
          <div className="kma-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because Kmart standards and comparison with established ranges both judge the listing before the shopper does.</p>
          </div>
          <div className="kma-ops-grid">
            {catalogCards.map((c) => (
              <article className="kma-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kma-closing">On many ranges we review, most listings never explain dispatch time, delivery cost and regional lead times. Fixing that is usually free conversion and fewer complaints.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft kma-page">
        <div className="container">
          <div className="kma-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Kmart search &amp; organic visibility</h2>
            <p className="lead">Kmart discovery mixes site search, category browsing, campaigns and seasonal moments. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="kma-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  kma-page">
        <div className="container">
          <div className="kma-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Kmart advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Kmart Australia Marketplace centre on campaigns, seasonal events and sponsored visibility where eligible. Timing them to the Australia calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="kma-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft kma-page">
        <div className="container">
          <div className="kma-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside established Kmart ranges. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="kma-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="kma-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="kma-bullets-card">
            <div className="kma-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="kma-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section kma-page kma-navy">
        <div className="container">
          <div className="kma-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Kmart, delivery clarity, price and trust do much of the selling.</p>
          </div>
          <div className="kma-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="kma-journey-item">
                <h4 className="kma-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right kma-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kma-conv-grid">
            {conversionCards.map((c) => (
              <article className="kma-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list kma-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="kma-closing kma-closing-navy">A brand that only trades on campaigns quietly trains shoppers to wait. Building full-price visibility with value-conscious families and everyday households is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  kma-page">
        <div className="container">
          <div className="kma-head">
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
      <section className="section kma-page">
        <div className="container">
          <div className="kma-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar concentrates around back to school, Easter, Mother's Day, winter home refresh, Click Frenzy-style sale moments, Black Friday and Christmas. Planning range, stock and carrier capacity around them decides a large share of the year.</p>
          </div>
          <div className="kma-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="kma-timeline-item">
                <h4 className="kma-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right kma-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kma-ops-grid">
            {campaignCards.map((c) => (
              <article className="kma-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kma-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating back to school and Christmas as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft kma-page">
        <div className="container">
          <div className="kma-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Kmart Australia Marketplace growth process</h2>
            <p className="lead">Six steps. Readiness, category fit and catalogue quality sit at the front, because nothing else can start until products are approved, compliant and shoppable.</p>
          </div>
          <div className="kma-steps-grid">
            {steps.map((st) => (
              <article className="kma-step-card" key={st.num}>
                <p className="kma-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="kma-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section kma-page">
        <div className="container">
          <div className="kma-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Kmart Australia Marketplace services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="kma-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`kma-compare-row${i % 2 === 1 ? " kma-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft kma-page">
        <div className="container">
          <div className="kma-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Kmart Australia Marketplace</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="kma-why-grid">
            {whyUs.map((w) => (
              <article className="kma-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section kma-page">
        <div className="container">
          <div className="kma-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Kmart Australia Marketplace results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for homewares, kitchen, storage, kids and baby, toys, pet, fitness, tech accessories and seasonal essentials in Australia, with New Zealand treated separately where terms allow — directional outcomes, not claimed client results and not guarantees. Full write-ups on the case studies page.</p>
          </div>
          <div className="kma-case-grid">
            {cases.map((c) => (
              <article className="kma-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="kma-case-sub">{c.sub}</p>
                <Image className="kma-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="kma-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="kma-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="kma-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="kma-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="kma-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="kma-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="kma-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row kma-case-btns">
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
      <section className="section kma-page">
        <div className="container">
          <div className="kma-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Kmart Australia Marketplace FAQs</h2>
            <p className="lead">Eight questions that come up in most Kmart Australia Marketplace conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section kma-page final-cta-blue kma-cta">
        <div className="container">
          <h2>Find out what your brand could do on Kmart Australia Marketplace</h2>
          <p className="lead">Book a Kmart audit. We will review readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row kma-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kmart audit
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
