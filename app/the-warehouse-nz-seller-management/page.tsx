import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "The Warehouse NZ Marketplace Seller Management Agency | New Zealand",
  description: "The Warehouse NZ seller management for curated marketplace brands: NZ range fit, catalogue data, GST and consumer-law readiness, nationwide delivery and seasonal promotions.",
  alternates: { canonical: "https://dazzlecommerce.com/the-warehouse-nz-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/the-warehouse-nz-seller-management/",
    siteName: "Dazzle Commerce",
    title: "The Warehouse NZ Marketplace Seller Management Agency | New Zealand",
    description: "The Warehouse NZ seller management for curated marketplace brands: NZ range fit, catalogue data, GST and consumer-law readiness, nationwide delivery and seasonal promotions.",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Warehouse NZ Marketplace Seller Management Agency | New Zealand",
    description: "The Warehouse NZ seller management for curated marketplace brands: NZ range fit, catalogue data, GST and consumer-law readiness, nationwide delivery and seasonal promotions.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell through The Warehouse in New Zealand?",
    "a": "No. The Warehouse Group curates its online range to complement its own stores and categories. Brand, range, price, compliance and service are all assessed. We prepare the case properly, but acceptance, categories and timing are the Group's decision and never guaranteed."
  },
  {
    "q": "Is a New Zealand listing just an extension of Australia?",
    "a": "It should not be. Currency, GST, consumer law, freight, seasons in detail, sizing expectations and the competitive set all differ. Treat New Zealand as its own market with its own price and delivery model."
  },
  {
    "q": "What tax and legal groundwork matters?",
    "a": "GST treatment for your structure and goods, product safety and labelling, the Consumer Guarantees Act for faulty-goods remedies, and the Fair Trading Act for claims and pricing. Take local advice; we make sure the catalogue reflects it."
  },
  {
    "q": "Who delivers, and what about rural addresses?",
    "a": "Plan on the fulfilment model in your agreement and cost it honestly — both islands, rural delivery, peak carrier capacity and returns. Metro-only assumptions are how New Zealand margins disappear."
  },
  {
    "q": "How do fees work?",
    "a": "Expect commercial terms that generally include category-dependent commission, plus your freight, returns, warranty handling and any promotional investment. We model net margin in NZD after GST and delivery, rather than quoting a headline rate."
  },
  {
    "q": "What makes a value listing convert?",
    "a": "Pack size, dimensions, materials, age or size guidance, warranty, delivery cost and lead time up front. Value shoppers compare carefully; missing detail reads as a catch."
  },
  {
    "q": "Who owns the account and catalogue?",
    "a": "Your business does — the seller relationship, product data and history. We work with granted access and document everything for handover."
  },
  {
    "q": "Can you run this beside other NZ channels?",
    "a": "Yes, from one governed catalogue adapted for The Warehouse, Trade Me and your own store, with pricing that respects each channel's commitments."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Warehouse Group range"
  },
  {
    "icon": "fa-solid fa-people-roof",
    "value": "Families",
    "label": "Value-led Kiwi shoppers"
  },
  {
    "icon": "fa-solid fa-map-location-dot",
    "value": "NZ-wide",
    "label": "Both islands, rural too"
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "value": "NZ law",
    "label": "GST & consumer guarantees"
  }
];

const heroChecks = [
  "Honest model first: the Warehouse Group curates who sells and what sits beside its own ranges — fit, price and service decide, and acceptance is never guaranteed",
  "Catalogue written for New Zealand: NZD value, local sizing and seasons, GST-inclusive clarity and safety labelling, not an Australian feed with the flag changed",
  "Freight to the South Island and rural addresses, returns and Consumer Guarantees Act obligations modelled before a price is promised"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "An Australian feed, relabelled",
    "body": "AUD thinking, Australian seasons and spelling, and freight promises that collapse at Cook Strait."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "No curated-range case",
    "body": "A full catalogue sent in instead of the specific gap The Warehouse shopper needs filled."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Value without proof",
    "body": "A price claim with nothing on quality, pack size or warranty to justify it."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "GST and pricing muddle",
    "body": "Tax treatment and landed cost worked out after the range is priced, not before."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Consumer law surprises",
    "body": "Consumer Guarantees Act remedies and Fair Trading Act claims discovered only when a customer complains."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Sizing and age confusion",
    "body": "Apparel and toy listings with no local size guide, age range or safety note."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Rural delivery silence",
    "body": "Metro lead times shown to everyone, then rural and South Island orders disappoint."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Seasonality upside down",
    "body": "Northern-hemisphere ranges arriving for the wrong New Zealand season."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Thin family imagery",
    "body": "Packshots with no scale, room, child-age or in-use context."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Stockouts at Christmas",
    "body": "Peak demand planned on normal-week inventory and carrier capacity."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Returns with no process",
    "body": "Faulty-goods remedies handled case by case instead of to a documented standard."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Duplicates of the core range",
    "body": "Lines that merely copy what The Warehouse already sells well itself."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "The Warehouse NZ Account Management",
    "body": "Readiness, range planning and the weekly trading rhythm once you are approved and live in New Zealand.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, imagery and delivery information completed for homeware, apparel, toys, electronics, health and beauty, sports and seasonal living."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "The Warehouse SEO & Discovery",
    "body": "Research built on product, size, age range, room, season and value terms Kiwi shoppers actually type.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaigns and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Summer and Christmas, back to school, winter home, Easter and mid-year sale events planned with stock and capacity ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery that survives comparison in front of value-conscious Kiwi families.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Clarity, attachment and availability that complete the purchase.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across Trade Me, Amazon Australia where it serves New Zealand shoppers, other NZ retail and your own NZ store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from product, size, age range, room, season and value terms Kiwi shoppers actually type",
      "Competitor range and price analysis in your category",
      "Category, attribute and compliance mapping: New Zealand product safety and labelling, electrical standards where relevant, GST, the Consumer Guarantees Act and Fair Trading Act"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key size or specification clear for value-conscious Kiwi families",
      "Full dimensions, materials, compatibility and safety detail where relevant",
      "Delivery cost, island and rural lead times, and returns explained up front",
      "Copy written for this platform's shoppers, not copied from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, pack or finish",
      "Category placement matched to The Warehouse architecture",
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
    "Pricing and competitor monitoring across New Zealand"
  ],
  [
    "Customer service coordination within The Warehouse response standards",
    "Operational monitoring — nationwide delivery across both islands, rural addresses and clear returns with clear service levels",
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
    "Keyword research from product, size, age range, room, season and value terms Kiwi shoppers actually type",
    "Title optimization with product and size terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable ranges in New Zealand, delivery included",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and consumables"
  ],
  [
    "Campaign timing built around summer and Christmas, back to school, winter home, Easter and mid-year sale events",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against commission, tax, freight and returns",
    "Budget split across The Warehouse and adjacent channels",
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
    "Pricing monitoring across New Zealand competitors"
  ],
  [
    "Compliance maintenance: New Zealand product safety and labelling, electrical standards where relevant, GST, the Consumer Guarantees Act and Fair Trading Act",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aus-ind-home.webp",
    "alt": "Grey sofas and shelving in a bright living room with garden windows",
    "title": "Home & living settings"
  },
  {
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Rails of colourful clothing in a bright apparel store",
    "title": "Apparel & sizing"
  },
  {
    "img": "/images/aus-ind-sports.webp",
    "alt": "People training with weights and equipment in a gym",
    "title": "Sports & active living"
  },
  {
    "img": "/images/aus-ind-electronics.webp",
    "alt": "Headphones and small electronics on timber retail shelves",
    "title": "Tech & electronics"
  },
  {
    "img": "/images/aus-journey-discover.webp",
    "alt": "Hands holding a phone showing a shopping grid and a payment card",
    "title": "Mobile-first listings"
  },
  {
    "img": "/images/aus-journey-delivery.webp",
    "alt": "A courier handing a parcel to a customer at her front door",
    "title": "Nationwide delivery"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tubes and jars arranged on a light fabric background",
    "title": "Health & beauty"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "Headphones and accessories displayed on pale wall shelves",
    "title": "Accessories & attachment"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Dimension and size graphics that prevent returns",
    "What's-in-the-box and pack-count visuals",
    "Lifestyle context for homeware, apparel, toys, electronics, health and beauty, sports and seasonal living"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Christmas and back to school campaign creative",
    "Brand presentation maintained to The Warehouse standard",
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
      "Price against comparable ranges in New Zealand, delivery included",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Size, dimension and specification clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Delivery cost, island and rural lead times, and returns explained before purchase",
      "Returns process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges customers return for",
      "Batteries, refills, accessories, storage and the next seasonal need",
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
    "title": "New Zealand Retail Calendar",
    "items": [
      "Summer and Christmas, back to school, winter home, Easter and mid-year sale events planned ahead",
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
      "Net margin after commission, tax, freight and returns",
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
    "body": "Readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns in New Zealand. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword research, competitor range analysis, plus a margin model with commission, tax, freight and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around summer and Christmas, back to school, winter home, Easter and mid-year sale events, with named owners and target metrics."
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
    "fit": "Readiness case, catalogue and compliance file: New Zealand product safety and labelling, electrical standards where relevant, GST, the Consumer Guarantees Act and Fair Trading Act."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve site discovery",
    "fit": "The Warehouse SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for Christmas and back to school."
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
    "goal": "Expand across New Zealand",
    "fit": "Multi-channel strategy across The Warehouse, Trade Me, Amazon Australia where it serves New Zealand shoppers, other NZ retail and your own NZ store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Platform-Shopper Focus",
    "body": "The Warehouse customers arrive with a specific need; we build listings for value-conscious Kiwi families, not generic marketplace traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Approval, local structure and standards are real gates on The Warehouse NZ; we say so before you spend anything."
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
    "body": "Summer and Christmas, back to school, winter home, Easter and mid-year sale events planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, tax, fulfilment and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "The Warehouse alongside Trade Me, Amazon Australia where it serves New Zealand shoppers, other NZ retail and your own NZ store, with catalogue and pricing kept in harmony."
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
    "name": "Homeware value brand",
    "sub": "The Warehouse NZ — home",
    "img": "/images/aus-market-mobile.webp",
    "alt": "A phone resting in a miniature shopping trolley on a pink background",
    "gallery": "Range and value rebuild",
    "challenge": "Good products priced from an Australian model, with freight and GST quietly erasing the margin.",
    "services": "Readiness, pricing and catalogue.",
    "strategy": "A narrower gap-filling range, NZD landed-cost pricing and delivery terms by region.",
    "result": "A credible curated case and healthier margin on the lines that listed.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Value story"
      },
      {
        "value": "Healthier",
        "label": "Net margin"
      },
      {
        "value": "Fewer",
        "label": "Delivery complaints"
      }
    ]
  },
  {
    "name": "Family apparel seller",
    "sub": "The Warehouse NZ — apparel",
    "img": "/images/fsh-hero.webp",
    "alt": "Colourful clothing rails inside an industrial-style fashion store",
    "gallery": "Sizing and season reset",
    "challenge": "Returns driven by imported size labels and ranges timed to the wrong season.",
    "services": "Product data, imagery and calendar planning.",
    "strategy": "Local size guides, age and fit detail, and stock committed to New Zealand seasons.",
    "result": "Fewer fit returns and steadier sell-through.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Fit returns"
      },
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Earlier",
        "label": "Peak readiness"
      }
    ]
  },
  {
    "name": "Seasonal living range",
    "sub": "The Warehouse NZ — seasonal",
    "img": "/images/fur-hero.webp",
    "alt": "A calm living room with grey seating opening to a green garden",
    "gallery": "Christmas readiness",
    "challenge": "Peak stock and carrier capacity left until demand was already visible.",
    "services": "Seasonal planning, promotions and operations.",
    "strategy": "Range, content and inventory locked a season ahead, with honest rural cut-offs.",
    "result": "Fewer stockouts and promises the network could keep.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Stockouts"
      },
      {
        "value": "Clearer",
        "label": "Cut-off dates"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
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
    <div className="twn-card-head">
      <span className="twn-tile twn-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="twn-list-card">
      <div className="twn-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TheWarehouseNzSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero twn-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">The Warehouse NZ Seller Management</Pill>
              <h1>The Warehouse NZ Seller Management for Brands Kiwi Families Trust</h1>
              <p className="lead">The Warehouse is where New Zealand families go for value across home, apparel, toys, tech and seasonal living, and its wider online range is curated by the Warehouse Group rather than open to anyone with a feed. Earning a place means a range that fills a real gap at a credible price, product data that stands up under New Zealand consumer law, and delivery that works beyond Auckland. We build that case, then run the catalogue and calendar around how Kiwi households actually shop.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row twn-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Warehouse NZ audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="twn-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-hero.webp"
                  alt="A seller packing online orders into cartons among shelves of boxed stock"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="twn-hero-stats">
                {heroStats.map((s) => (
                  <div className="twn-hero-stat" key={s.label}>
                    <span className="twn-hero-stat-icon">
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
      <section className="section twn-page">
        <div className="container">
          <div className="twn-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>The Warehouse NZ seller challenges we solve</h2>
            <p className="lead">The Warehouse rewards brands that fit its customers and can meet its service standards in New Zealand. Most stalled sellers have a readiness, catalogue or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="twn-prob-grid">
            {problems.map((pr) => (
              <article className="twn-prob-card" key={pr.title}>
                <span className="twn-tile twn-tile-orange twn-tile-lg">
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
      <section className="section section-soft twn-page">
        <div className="container">
          <div className="twn-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our The Warehouse NZ services</h2>
            <p className="lead">Eight services covering the whole The Warehouse NZ operation. Readiness, catalogue depth and fulfilment capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="twn-services-grid">
            {services.map((sv) => (
              <article className="twn-service-card" key={sv.num}>
                <p className="twn-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="twn-closing">Selling elsewhere in New Zealand too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft twn-page">
        <div className="container">
          <div className="twn-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and dispatch and delivery reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="twn-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to The Warehouse NZ.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section twn-page">
        <div className="container">
          <div className="twn-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because The Warehouse standards and comparison with established ranges both judge the listing before the shopper does.</p>
          </div>
          <div className="twn-ops-grid">
            {catalogCards.map((c) => (
              <article className="twn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="twn-closing">On many ranges we review, most listings never explain delivery cost, island and rural lead times, and returns. Fixing that is usually free conversion and fewer complaints.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft twn-page">
        <div className="container">
          <div className="twn-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>The Warehouse search &amp; organic visibility</h2>
            <p className="lead">The Warehouse discovery mixes site search, category browsing, campaigns and seasonal moments. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="twn-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  twn-page">
        <div className="container">
          <div className="twn-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>The Warehouse advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on The Warehouse NZ centre on campaigns, seasonal events and sponsored visibility where eligible. Timing them to the New Zealand calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="twn-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft twn-page">
        <div className="container">
          <div className="twn-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside established The Warehouse ranges. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="twn-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="twn-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="twn-bullets-card">
            <div className="twn-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="twn-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section twn-page twn-navy">
        <div className="container">
          <div className="twn-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on The Warehouse, delivery clarity, price and trust do much of the selling.</p>
          </div>
          <div className="twn-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="twn-journey-item">
                <h4 className="twn-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right twn-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="twn-conv-grid">
            {conversionCards.map((c) => (
              <article className="twn-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list twn-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="twn-closing twn-closing-navy">A brand that only trades on campaigns quietly trains shoppers to wait. Building full-price visibility with value-conscious Kiwi families is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  twn-page">
        <div className="container">
          <div className="twn-head">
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
      <section className="section twn-page">
        <div className="container">
          <div className="twn-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar concentrates around summer and Christmas, back to school, winter home, Easter and mid-year sale events. Planning range, stock and carrier capacity around them decides a large share of the year.</p>
          </div>
          <div className="twn-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="twn-timeline-item">
                <h4 className="twn-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right twn-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="twn-ops-grid">
            {campaignCards.map((c) => (
              <article className="twn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="twn-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Christmas and back to school as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft twn-page">
        <div className="container">
          <div className="twn-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our The Warehouse NZ growth process</h2>
            <p className="lead">Six steps. Readiness, category fit and catalogue quality sit at the front, because nothing else can start until products are approved, compliant and shoppable.</p>
          </div>
          <div className="twn-steps-grid">
            {steps.map((st) => (
              <article className="twn-step-card" key={st.num}>
                <p className="twn-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="twn-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section twn-page">
        <div className="container">
          <div className="twn-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>The Warehouse NZ services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="twn-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`twn-compare-row${i % 2 === 1 ? " twn-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft twn-page">
        <div className="container">
          <div className="twn-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for The Warehouse NZ</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="twn-why-grid">
            {whyUs.map((w) => (
              <article className="twn-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section twn-page">
        <div className="container">
          <div className="twn-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>The Warehouse NZ results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for homeware, apparel, toys, electronics, health and beauty, sports and seasonal living in New Zealand — directional outcomes, not guaranteed results. Full write-ups on the case studies page.</p>
          </div>
          <div className="twn-case-grid">
            {cases.map((c) => (
              <article className="twn-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="twn-case-sub">{c.sub}</p>
                <Image className="twn-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="twn-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="twn-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="twn-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="twn-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="twn-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="twn-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="twn-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row twn-case-btns">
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
      <section className="section twn-page">
        <div className="container">
          <div className="twn-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>The Warehouse NZ FAQs</h2>
            <p className="lead">Eight questions that come up in most The Warehouse NZ conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section twn-page final-cta-blue twn-cta">
        <div className="container">
          <h2>Find out what your brand could do on The Warehouse NZ</h2>
          <p className="lead">Book a Warehouse NZ audit. We will review readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row twn-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Warehouse NZ audit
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
