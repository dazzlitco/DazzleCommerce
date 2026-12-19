import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Kohl's Marketplace Seller Management Agency | US Family Retail Growth",
  description: "Kohl's Marketplace seller management for US brands: curated application support, catalog content for family shoppers, value and promotion planning, seller fulfilment, peak seasons and compliance.",
  alternates: { canonical: "https://dazzlecommerce.com/kohls-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/kohls-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Kohl's Marketplace Seller Management Agency | US Family Retail Growth",
    description: "Kohl's Marketplace seller management for US brands: curated application support, catalog content for family shoppers, value and promotion planning, seller fulfilment, peak seasons and compliance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kohl's Marketplace Seller Management Agency | US Family Retail Growth",
    description: "Kohl's Marketplace seller management for US brands: curated application support, catalog content for family shoppers, value and promotion planning, seller fulfilment, peak seasons and compliance.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Kohl's Marketplace?",
    "a": "No. Kohl's Marketplace is curated: sellers apply, Kohl's reviews category fit, assortment, value and service capability, and only approved sellers trade on kohls.com. A category Kohl's already covers well in store can be closed even to a good seller. We can prepare a credible application, assortment and catalog, but acceptance, category approval and any launch date sit entirely with Kohl's and are never guaranteed."
  },
  {
    "q": "What is Kohl's Marketplace, exactly?",
    "a": "It is the third-party seller program inside kohls.com, extending the store assortment in home, apparel, kids, toys, electronics, outdoor and seasonal lines with approved sellers. Marketplace items appear in site search and categories, with seller fulfillment and terms shown to the shopper."
  },
  {
    "q": "Who fulfils Kohl's Marketplace orders?",
    "a": "You do, in the usual marketplace model: marketplace orders ship from the seller rather than a Kohl's store, store pickup and in-store returns should not be assumed, and delivery timing and returns need to be unmistakably clear on the listing."
  },
  {
    "q": "What do we need as a US seller?",
    "a": "Expect to evidence a US business, tax and banking arrangements, product safety and labeling compliance for your category, US delivery coverage, customer service and the stock depth to survive peak. Requirements are set by Kohl's and can change, so we check your position before you apply."
  },
  {
    "q": "How do Kohl's Marketplace fees work?",
    "a": "Plan around category-dependent commission under the terms Kohl's offers you, plus your own shipping and returns costs. Rates are not one flat published tariff for everyone, and promotional expectations in a value store belong in the model from day one. We model net margin per product on your actual offered terms before any assortment is committed, rather than quoting a generic rate card."
  },
  {
    "q": "Do coupons and Kohl's Cash apply to marketplace items?",
    "a": "That treatment is set by Kohl's, can differ from store assortment and can change by event and category. We confirm the current position for your lines and price the catalog so it works at the price shoppers actually pay, rather than assuming coupon support."
  },
  {
    "q": "Who owns the Kohl's Marketplace account and catalog?",
    "a": "You do, always. The seller account, catalog, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Kohl's alongside Walmart, Target Plus and Amazon?",
    "a": "Yes. One catalog and stock pool can serve several US channels, with assortment, pricing and promotions planned so channels do not undercut each other or break Kohl's requirements. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Approved sellers only"
  },
  {
    "icon": "fa-solid fa-people-roof",
    "value": "Family",
    "label": "Value-led audience"
  },
  {
    "icon": "fa-solid fa-house",
    "value": "General",
    "label": "Home, kids, apparel"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Seller-led",
    "label": "US fulfilment"
  }
];

const heroChecks = [
  "Honest model first: Kohl's Marketplace is curated and application-based — category fit, value proposition and service decide acceptance, and Kohl's makes that call",
  "Promotion economics faced squarely: coupon and Kohl's Cash treatment of marketplace items is Kohl's decision, so the plan must work at the price shoppers actually pay",
  "Pricing modelled after category commission, seller shipping and returns, so Black Friday volume is also profitable volume"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No application strategy",
    "body": "Applying with a general feed and no case for which family gap the assortment fills."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Value story missing",
    "body": "Prices that look high beside coupon-shaped store assortment, with no pack or quality justification."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles shoppers cannot search",
    "body": "Supplier jargon instead of product, size, age and occasion terms families type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below the retail bar",
    "body": "Thin packshots with no scale, contents or in-use context."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery confusion",
    "body": "Shoppers expecting store pickup or in-store returns because seller fulfillment was never explained."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only on events because everyday listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "Back to school and Black Friday arriving with no stock, content or shipping plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Bulky home and wrong-size returns unplanned in pricing and process."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Delivery and returns questions answered late in the weeks that matter most."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero lines out of stock in peak while slow variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Seasonal stock never marked down, cash stuck after the holidays."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Accessories unattached",
    "body": "Refills, covers, batteries and bundles never merchandised with the main product."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Kohl's Marketplace Account Management",
    "href": "/ecommerce-management/",
    "body": "Application case, assortment planning and the weekly trading rhythm once Kohl's approves you and the storefront is live."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, size, dimensions, materials, age range and care detail, imagery and delivery information completed to Kohl's retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Kohl's SEO & Discovery",
    "href": "/ecommerce-seo/",
    "body": "Keyword research for how US family shoppers search by product, size, age and occasion on a value department-store site."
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
    "body": "back to school, fall home refresh, Black Friday and the holidays planned with stock, content and shipping capacity ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Clear family-retail imagery — scale, contents and in-use shots that justify the price."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Delivery clarity, accessories, refills and family bundles and honest availability that complete baskets."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "href": "/ecommerce-marketing/",
    "body": "Sell-through by line and season, plus a route across Walmart, Target Plus and Amazon."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from how US family shoppers search by product, size, age and occasion on a value department-store site",
      "Competitor assortment and price analysis across Target, Walmart and Amazon",
      "Category, attribute and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and the deciding detail clear",
      "Full size, dimensions, materials, age range and care detail on every listing",
      "Seller delivery, charges and returns explained up front",
      "Value stated plainly — pack count, size and what is in the box, no coupon games in the copy"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, color, pack count and age",
      "Category placement matched to Kohl's merchandising architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal architecture, core lines versus promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns-reason analysis feeding listing fixes, especially size and not-as-expected returns",
      "End-of-season markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — application file, assortment and brand presentation",
    "Catalog maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across Target, Walmart and Amazon"
  ],
  [
    "Customer service coordination within Kohl's response standards",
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
    "Keyword research from how US family shoppers search by product, size, age and occasion on a value department-store site",
    "Title optimization with product and deciding terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against Target, Walmart and Amazon, delivery included",
    "Seasonal content refreshed ahead of back to school and Black Friday",
    "Competitor tracking across US marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories, refills and family bundles"
  ],
  [
    "Campaign timing built around back to school, fall home refresh, Black Friday and the holidays",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against commission, delivery and returns",
    "Channel-level budget split across Kohl's and other US channels",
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
    "Returns tracking with cause analysis, with size and not-as-expected returns watched closely",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across Target, Walmart and Amazon"
  ],
  [
    "Product compliance and data maintenance — product safety, labeling and category requirements",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/usa-ind-home.webp",
    "alt": "A modern living room furnished around a large window",
    "title": "Home and living"
  },
  {
    "img": "/images/usa-ind-fashion.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "title": "Family apparel"
  },
  {
    "img": "/images/usa-ind-electronics.webp",
    "alt": "Shelves of headphones and cameras in a dark electronics retail display",
    "title": "Electronics and audio"
  },
  {
    "img": "/images/usa-ind-sports.webp",
    "alt": "People exercising with resistance bands in a gym",
    "title": "Active and outdoor"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Furniture presentation"
  },
  {
    "img": "/images/usa-region-seasonality.webp",
    "alt": "A shopper carrying Black Friday shopping bags during the United States peak season",
    "title": "Black Friday peak"
  },
  {
    "img": "/images/usa-ind-health.webp",
    "alt": "A row of supplement and vitamin bottles on a shelf",
    "title": "Health and wellness"
  },
  {
    "img": "/images/usa-journey-deliver.webp",
    "alt": "A courier delivering an online order at a residential front door",
    "title": "Seller delivery clarity"
  }
];

const creativeLists: string[][] = [
  [
    "What's-in-the-box and pack-count visuals",
    "Dimension and size graphics that prevent returns",
    "In-use family and home context",
    "Age and sizing guidance for kids lines"
  ],
  [
    "Color-accurate imagery across variants",
    "Black Friday and holiday campaign creative",
    "Bundle and value-set presentation",
    "Short setup and use clips for home lines"
  ]
];

const journeyLabels = [
  "Seasonal list",
  "Value check",
  "Delivery",
  "Next season"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against Target, Walmart and Amazon, delivery included",
      "Assortment architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Size, dimensions, materials, age range and care detail clarity",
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
      "Seasonal ranges family shoppers return for",
      "Accessories, refills and family bundles and replenishment",
      "Kohl's Rewards-context buying that becomes a habit"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range and compliance",
  "Catalog ready",
  "Back to school",
  "Holiday peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "US Family Retail Calendar",
    "items": [
      "back to school, fall home refresh, Black Friday and the holidays planned well ahead",
      "Assortments built around school lists, home refresh and gift lists, with doorbuster-style heroes separated from core lines",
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
    "body": "Application readiness, category fit, catalog quality, pricing, imagery, fulfilment and returns. If Kohl's is the wrong channel for the assortment, we say so. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "US keyword research, competitor assortment analysis across Target, Walmart and Amazon, plus a margin model with commission, delivery and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around back to school, fall home refresh, Black Friday and the holidays, with named owners and target metrics."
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
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories with Kohl's approval, or adjacent US channels."
  }
];

const fitRows = [
  {
    "goal": "Get approved and launch",
    "fit": "Application readiness — category-fit case, catalog and US compliance file. Kohl's decides; we make the case hard to ignore."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalog management — size, dimensions, materials, age range and care detail, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Kohl's SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalog optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for back to school and Black Friday."
  },
  {
    "goal": "Protect ratings",
    "fit": "Responsive customer care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear seasonal stock",
    "fit": "Markdown cadence, bundles and re-presentation for aged seasonal lines before they become warehouse rent."
  },
  {
    "goal": "Expand across the US",
    "fit": "Multi-channel strategy across Kohl's, Walmart, Target Plus and Amazon on one catalog plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-people-roof",
    "title": "Family-Value Focus",
    "body": "Kohl's families plan around school, seasons and sales events, and they compare the delivered price. We build listings and offers for that arithmetic, not for a full-price boutique."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Kohl's, and some categories are simply closed or full. We prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalog Discipline",
    "body": "Size, dimensions, materials, age range and care detail and delivery information treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Dispatch, tracking and returns monitored weekly, because Kohl's holds marketplace sellers to its own service reputation."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "US Calendar Discipline",
    "body": "back to school, fall home refresh, Black Friday and the holidays planned well ahead rather than reactively."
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
    "body": "Kohl's alongside Walmart, Target Plus and Amazon, with catalog and pricing kept in harmony."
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
    "name": "Hearth and Haven",
    "sub": "Kohl's Marketplace — home and living",
    "img": "/images/fur-hero.webp",
    "alt": "A calm living room with a light sofa, shelving and garden windows",
    "gallery": "Hearth and Haven catalog rebuild",
    "challenge": "Good home range, thin content: no dimensions, unclear seller delivery and prices with no value story.",
    "services": "Catalog, imagery and peak planning.",
    "strategy": "Full dimensions and contents, delivered-price positioning, and holiday stock planned a quarter out.",
    "result": "Conversion and peak sell-through up, with returns down on core lines.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Steadier",
        "label": "Everyday sales"
      }
    ]
  },
  {
    "name": "Kitchenary",
    "sub": "Kohl's Marketplace — kitchen",
    "img": "/images/usa-case-kitchenary.webp",
    "alt": "A red enamel pot on a hob in a bright kitchen",
    "gallery": "Kitchenary bundle program",
    "challenge": "Single items losing to store sets, and gifting moments missed every holiday.",
    "services": "Bundles, campaigns and analytics.",
    "strategy": "Gift-ready sets, accessory attachment and event offers modelled on net margin.",
    "result": "Larger baskets and a real fourth quarter on the same range.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Higher",
        "label": "Margin/season"
      },
      {
        "value": "More",
        "label": "Gift buyers"
      }
    ]
  },
  {
    "name": "Trailhead Family",
    "sub": "Kohl's Marketplace — apparel and outdoor",
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing packed into a box ready for delivery or return",
    "gallery": "Trailhead size-curve fix",
    "challenge": "Back-to-school demand met with broken size runs and late dispatch in peak.",
    "services": "Availability, operations and promotions.",
    "strategy": "Size curves and carrier capacity planned in summer, sizing guidance on every kids line.",
    "result": "Steadier peak availability and fewer wrong-size returns.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Peak availability"
      },
      {
        "value": "Fewer",
        "label": "Size returns"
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
    <div className="koh-card-head">
      <span className="koh-tile koh-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="koh-list-card">
      <div className="koh-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function KohlsSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero koh-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Kohl's Marketplace Seller Management</Pill>
              <h1>Kohl's Marketplace Seller Management for US Family Brands</h1>
              <p className="lead">Kohl's shoppers are family value shoppers: apparel, home, kids, toys and seasonal lines bought by people who watch coupons, Kohl's Cash and the holiday calendar closely. Its online marketplace extends kohls.com beyond the store assortment with approved third-party sellers — a large, habitual US audience, but a curated door and a promotion-shaped one. We prepare brands for application, then trade the catalog around how families actually buy: clear value, honest delivery, and peak seasons planned months out.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row koh-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kohl's audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="koh-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/usa-hero.webp"
                  alt="A warehouse team managing inventory in a United States fulfilment centre aisle"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="koh-hero-stats">
                {heroStats.map((s) => (
                  <div className="koh-hero-stat" key={s.label}>
                    <span className="koh-hero-stat-icon">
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
      <section className="section koh-page">
        <div className="container">
          <div className="koh-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Kohl's Marketplace seller challenges we solve</h2>
            <p className="lead">Kohl's rewards assortments that fill gaps in its family range at prices its shoppers recognize as value. Most stalled sellers have an application, promotion-economics or peak-stock problem long before traffic.</p>
          </div>
          <div className="koh-prob-grid">
            {problems.map((pr) => (
              <article className="koh-prob-card" key={pr.title}>
                <span className="koh-tile koh-tile-orange koh-tile-lg">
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
      <section className="section section-soft koh-page">
        <div className="container">
          <div className="koh-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Kohl's Marketplace services</h2>
            <p className="lead">Eight services covering the whole US marketplace operation. On Kohl's, approval, category fit and catalog depth gate everything else, so that is where the work starts.</p>
          </div>
          <div className="koh-services-grid">
            {services.map((sv) => (
              <article className="koh-service-card" key={sv.num}>
                <p className="koh-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="koh-closing">Selling elsewhere in the US too? See <Link href="/platforms/">all platforms we support</Link> for the wider US picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft koh-page">
        <div className="container">
          <div className="koh-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Peak availability and dispatch reliability are the two things that most often hold a family-retail seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="koh-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Kohl's Marketplace.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section koh-page">
        <div className="container">
          <div className="koh-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because curated approval and comparison with Kohl's own assortment both judge the listing before the shopper does.</p>
          </div>
          <div className="koh-ops-grid">
            {catalogCards.map((c) => (
              <article className="koh-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="koh-closing">On the last few general-merchandise brands we audited, most listings never said what was in the box or who it was sized for. Fixing that is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft koh-page">
        <div className="container">
          <div className="koh-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Kohl's search &amp; organic visibility</h2>
            <p className="lead">Kohl's discovery mixes site search, category browsing, loyalty and seasonal campaigns. Keywords alone address one of four — how US family shoppers search by product, size, age and occasion on a value department-store site is the behavior we build for.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="koh-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  koh-page">
        <div className="container">
          <div className="koh-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Kohl's advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Kohl's Marketplace center on seasonal events and sponsored visibility where eligible — coupon, Kohl's Cash and event treatment of marketplace items is set by Kohl's and should never be assumed. Timing to the family calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="koh-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft koh-page">
        <div className="container">
          <div className="koh-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside Kohl's own range. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="koh-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="koh-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="koh-bullets-card">
            <div className="koh-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="koh-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section koh-page koh-navy">
        <div className="container">
          <div className="koh-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream. On Kohl's, delivered price, clarity and delivery timing do much of the selling.</p>
          </div>
          <div className="koh-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="koh-journey-item">
                <h4 className="koh-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right koh-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="koh-conv-grid">
            {conversionCards.map((c) => (
              <article className="koh-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list koh-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="koh-closing koh-closing-navy">A brand that prices as if coupons do not exist quietly loses to the store assortment. Planning the real paid price is worth more than hoping shoppers do not compare.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  koh-page">
        <div className="container">
          <div className="koh-head">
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
      <section className="section koh-page">
        <div className="container">
          <div className="koh-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The US retail calendar here concentrates around back to school, fall home refresh, Black Friday and the holidays. Planning assortment, stock and carrier capacity around them decides a large share of the year.</p>
          </div>
          <div className="koh-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="koh-timeline-item">
                <h4 className="koh-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right koh-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="koh-ops-grid">
            {campaignCards.map((c) => (
              <article className="koh-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="koh-closing">Black Friday is won on stock, catalog and shipping capacity prepared in summer, not a November price cut.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft koh-page">
        <div className="container">
          <div className="koh-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Kohl's Marketplace growth process</h2>
            <p className="lead">Six steps. Approval, category fit and catalog quality sit at the front, because nothing else can start until Kohl's accepts the brand and products are shoppable.</p>
          </div>
          <div className="koh-steps-grid">
            {steps.map((st) => (
              <article className="koh-step-card" key={st.num}>
                <p className="koh-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="koh-closing">Promoting a thin catalog harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section koh-page">
        <div className="container">
          <div className="koh-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Kohl's Marketplace services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="koh-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`koh-compare-row${i % 2 === 1 ? " koh-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft koh-page">
        <div className="container">
          <div className="koh-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Kohl's Marketplace</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="koh-why-grid">
            {whyUs.map((w) => (
              <article className="koh-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section koh-page">
        <div className="container">
          <div className="koh-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Kohl's Marketplace results &amp; case studies</h2>
            <p className="lead">Three home, kitchen and apparel brands in the US with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="koh-case-grid">
            {cases.map((c) => (
              <article className="koh-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="koh-case-sub">{c.sub}</p>
                <Image className="koh-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="koh-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="koh-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="koh-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="koh-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="koh-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="koh-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="koh-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row koh-case-btns">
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
      <section className="section koh-page">
        <div className="container">
          <div className="koh-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Kohl's Marketplace FAQs</h2>
            <p className="lead">Eight questions that come up in most Kohl's Marketplace conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section koh-page final-cta-blue koh-cta">
        <div className="container">
          <h2>Find out what your brand could do on Kohl's Marketplace</h2>
          <p className="lead">Book a Kohl's audit. We will review application readiness, category fit, catalog quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row koh-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kohl's audit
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
