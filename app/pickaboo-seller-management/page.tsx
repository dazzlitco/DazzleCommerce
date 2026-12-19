import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Pickaboo Seller Management Agency | Bangladesh eCommerce Growth",
  description: "Pickaboo seller management in Bangladesh: curated onboarding support, electronics and lifestyle catalogue content, warranty and EMI-ready listings, campaign trading, delivery and returns discipline.",
  alternates: { canonical: "https://dazzlecommerce.com/pickaboo-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/pickaboo-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Pickaboo Seller Management Agency | Bangladesh eCommerce Growth",
    description: "Pickaboo seller management in Bangladesh: curated onboarding support, electronics and lifestyle catalogue content, warranty and EMI-ready listings, campaign trading, delivery and returns discipline.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pickaboo Seller Management Agency | Bangladesh eCommerce Growth",
    description: "Pickaboo seller management in Bangladesh: curated onboarding support, electronics and lifestyle catalogue content, warranty and EMI-ready listings, campaign trading, delivery and returns discipline.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Pickaboo?",
    "a": "No. Pickaboo trades as a curated retailer rather than an open marketplace, so brands and distributors are onboarded on assortment fit, stock authenticity and service capability. We prepare a credible case and catalogue, but acceptance, terms and any start date sit entirely with Pickaboo and are never guaranteed."
  },
  {
    "q": "What does Pickaboo sell, and to whom?",
    "a": "Phones, electronics, appliances, gadgets and lifestyle lines for Bangladeshi shoppers who will pay a fair price for genuine products, official warranty and dependable delivery — a different buyer from the pure discount hunt on open marketplaces."
  },
  {
    "q": "How do Pickaboo commercial terms work?",
    "a": "Expect category-dependent commission or trade-margin arrangements under the terms agreed with you, plus delivery, campaign and returns costs to plan around. There is no single published tariff we would quote on Pickaboo's behalf, so we model net margin per product on your actual terms before range is committed."
  },
  {
    "q": "What do we need as a Bangladesh seller?",
    "a": "Expect to evidence a valid trade licence, TIN and BIN or VAT arrangements where applicable, authorised sourcing for branded goods, warranty process and delivery coverage. Requirements are set by Pickaboo and can change, so we check your position against current onboarding criteria before you apply."
  },
  {
    "q": "Why do warranty and authenticity matter so much here?",
    "a": "Because they are the reason the shopper chose Pickaboo over a cheaper grey import. Official warranty terms, service-centre detail, IMEI registration for phones and sealed-pack honesty belong in the listing, not in a post-purchase argument."
  },
  {
    "q": "How do payments and delivery usually work?",
    "a": "Bangladeshi eCommerce runs on a mix of cash on delivery, mobile wallets such as bKash, cards and EMI where offered, with delivery fastest in Dhaka and slower to district towns. Refused COD parcels and address quality are real costs, and we price and confirm orders with that in mind."
  },
  {
    "q": "Who owns the account, catalogue and customer data?",
    "a": "Your business owns its brand, catalogue content and trading records; what customer data a retail platform shares is governed by your agreement with Pickaboo. We operate with the access you grant and keep documentation with you."
  },
  {
    "q": "Can Pickaboo run alongside Daraz Bangladesh?",
    "a": "Yes, with deliberate assortment and price architecture. Curated, warrantied lines and launches suit Pickaboo; long-tail and promotional volume may suit Daraz. One stock pool, two clearly different jobs."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Curated",
    "label": "Genuine stock focus"
  },
  {
    "icon": "fa-solid fa-mobile-screen",
    "value": "Electronics",
    "label": "Phones & appliances"
  },
  {
    "icon": "fa-solid fa-credit-card",
    "value": "EMI",
    "label": "Where available"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Bangladesh",
    "label": "Dhaka & nationwide"
  }
];

const heroChecks = [
  "Honest model first: Pickaboo is curated retail — onboarding, assortment and campaign access sit with Pickaboo, and genuine, warrantied stock is the entry ticket",
  "Listings that answer the Bangladeshi electronics buyer first: official warranty, IMEI and authenticity, EMI where available, and delivery time outside Dhaka",
  "Pricing modelled after commission or trade margin, delivery, cash-on-delivery refusals and returns, so an Eid spike is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching a curated retailer with a price list and no authenticity, warranty or service case."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Documentation gaps",
    "body": "Trade licence, TIN, BIN or brand authorisation missing when Pickaboo asks for it."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles shoppers cannot search",
    "body": "Model codes without the brand, capacity and variant terms buyers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Grey-import ambiguity",
    "body": "Listings silent on warranty and sourcing, priced like official stock and trusted like neither."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Delivery promises overclaimed",
    "body": "Dhaka timings promised to district towns, then refused parcels and angry reviews."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Campaign dependence",
    "body": "Sales only on Eid offers because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Eid peak missed",
    "body": "Eid-ul-Fitr arriving with no stock cover, campaign content or courier plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "COD refusals eating margin",
    "body": "Unconfirmed cash-on-delivery orders shipped hopefully and returned expensively."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Warranty handled slowly",
    "body": "Service questions answered late, damaging the trust the channel exists for."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Hero models out of stock",
    "body": "Launch colours and capacities gone in peak while slow variants tie up cash."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Ageing phone models never re-priced as successors land."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Accessories unattached",
    "body": "Cases, chargers, warranties and consumables never merchandised with the device."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Pickaboo Account Management",
    "body": "Onboarding case, assortment planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalogue Management",
    "body": "Titles, specifications, warranty detail and imagery completed to retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Pickaboo SEO & Discovery",
    "body": "Keyword research for how Bangladeshi shoppers search brands, models and capacities.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Campaigns & Paid Visibility",
    "body": "Eid and sale-event offers where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Eid-ul-Fitr, Eid-ul-Adha, Pohela Boishakh and winter planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Retail-grade imagery and Bangla-aware campaign content that proves genuine stock.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Warranty clarity, EMI presentation and accessory attachment that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by model and season, plus a route across Bangladesh channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Bangladeshi shopper search behaviour",
      "Competitor range and price analysis, official versus grey stock",
      "Category, attribute and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, model, capacity and colour clear",
      "Official warranty, service centres and authenticity stated up front",
      "Full specifications in plain language, not a spec-sheet dump",
      "Delivery timing inside and outside Dhaka kept honest"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — capacity, colour, size",
      "Category placement matched to Pickaboo's retail architecture",
      "Imagery standards for comparison beside authorised brands",
      "Launch lines, core range and clearance kept distinct"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by model, variant and price band",
      "Returns and refusal analysis feeding listing fixes",
      "Model-successor markdown cycle before stock ages",
      "Continuous updates on a documented cadence"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, assortment and brand presentation",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing monitoring across Bangladesh electronics retail"
  ],
  [
    "Order confirmation discipline for cash-on-delivery",
    "Dispatch, courier and delivery performance tracking",
    "Warranty and returns coordination with root-cause tracking"
  ],
  [
    "Campaign and offer maintenance",
    "Reporting on sell-through, refusals and net margin",
    "Weekly optimization queued by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from local shopper search terms",
    "Title optimization with brand and model up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Warranty and authenticity signals as trust inputs"
  ],
  [
    "Price position against authorised and grey alternatives",
    "Seasonal content refreshed ahead of Eid",
    "Competitor tracking across Bangladesh retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign offer construction by margin and stock position",
    "Sponsored or featured visibility where eligible",
    "Bundle pricing that attaches accessories and protection"
  ],
  [
    "Campaign timing built around Eid and Boishakh",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading"
  ],
  [
    "Discount depth modelled against commission, delivery and refusals",
    "Budget split across Pickaboo and other Bangladesh channels",
    "Promotion measured on net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected or non-compliant products",
    "Dispatch, delivery and refusal-rate tracking"
  ],
  [
    "Warranty claims and returns with cause analysis",
    "Stock and sell-through monitoring by model",
    "Pricing monitoring against grey-market drift"
  ],
  [
    "Trade licence, tax and authorisation documents kept current",
    "Festival and launch calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-hero.webp",
    "alt": "Headphones and round speakers displayed on light wooden shelving",
    "title": "Audio range presentation"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A smartphone, mouse and stylus arranged on a desk",
    "title": "Phones & accessories"
  },
  {
    "img": "/images/daraz-tile-main.webp",
    "alt": "Eyeglasses arranged on a lit circular display",
    "title": "Lifestyle & eyewear"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Blue and white skincare bottles and tubes on bathroom shelves",
    "title": "Beauty & personal care"
  },
  {
    "img": "/images/daraz-case-nutriblend.webp",
    "alt": "A plain supplement jar on a beige background",
    "title": "Health & wellness lines"
  },
  {
    "img": "/images/ind-case-kitchenary.webp",
    "alt": "A bright kitchen with red cookware on open shelves",
    "title": "Home appliances"
  },
  {
    "img": "/images/daraz-tile-banner.webp",
    "alt": "A designer working on campaign layouts on a desktop screen",
    "title": "Eid campaign creative"
  },
  {
    "img": "/images/ind-journey-deliver.webp",
    "alt": "A courier handing parcels to a customer at her door",
    "title": "Delivery clarity"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, sealed-pack and in-hand shots",
    "Specification and comparison graphics buyers can trust",
    "What's-in-the-box and warranty-card visuals",
    "Bangla-aware copy where it helps comprehension"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Eid and Boishakh campaign creative",
    "Brand presentation maintained to authorised-retail standard",
    "Short product clips for feature-led devices"
  ]
];

const journeyLabels = [
  "Model search",
  "Warranty check",
  "EMI / payment",
  "Delivery & service"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against authorised retail, not grey imports",
      "Assortment architecture, launches beside core lines",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Specification, capacity and variant clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Official warranty and service detail up front",
      "Confirmed COD orders and realistic delivery times",
      "Returns process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Accessory and consumable replenishment",
      "Upgrade cycles as new models land",
      "Service experience that earns the next device"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Onboarding & range",
  "Catalogue ready",
  "Campaign launch",
  "Eid peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Bangladesh Retail Calendar",
    "items": [
      "Eid-ul-Fitr, Eid-ul-Adha, Pohela Boishakh and winter planned ahead",
      "Ranges built around gifting, upgrades and household demand",
      "Stock and courier capacity planned against peak and weather"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Markdown cadence by model, not blanket cuts",
      "Price monitoring across channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for campaign windows",
      "Imagery and title refresh ahead of peak",
      "New-model support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after commission, delivery and refusals",
      "Sell-through quality from campaign buyers",
      "Learnings fed into the next Eid plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, assortment, catalogue quality, pricing, warranty process and delivery. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local keyword and competitor research, plus a margin model with commission, delivery and refusals in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Bangladesh's festival and launch calendar, with named owners."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, warranty detail and imagery before pushing campaigns."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to Eid and launches, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and warranty weekly, then scaling — more categories, or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Get onboarded and launch",
    "fit": "Authenticity, documentation and assortment case prepared properly."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Specifications, warranty clarity, variants and imagery."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Pickaboo SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Trust signals and presentation before deeper discounts."
  },
  {
    "goal": "Win Eid season",
    "fit": "Stock, content and courier planning for both Eids."
  },
  {
    "goal": "Reduce COD refusals",
    "fit": "Order confirmation, address quality and honest delivery times."
  },
  {
    "goal": "Clear ageing models",
    "fit": "Markdown cadence before successors make stock unsellable."
  },
  {
    "goal": "Expand across Bangladesh",
    "fit": "Pickaboo and Daraz on one stock plan with different jobs."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Genuine-Stock Focus",
    "body": "Pickaboo shoppers pay for authenticity and warranty; we build listings that prove both."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Pickaboo; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Specifications and warranty detail treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Delivery Realism",
    "body": "Dhaka and district promises kept separate and honest, because refusals start with overclaiming."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Festival Calendar Discipline",
    "body": "Both Eids and Boishakh planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, refusal reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, delivery and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Pickaboo alongside Daraz Bangladesh, with assortment and pricing kept in harmony."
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
    "name": "Dhaka Audio House",
    "sub": "Pickaboo — headphones & speakers",
    "img": "/images/ind-case-vac.webp",
    "alt": "Black over-ear headphones on a bright yellow background",
    "gallery": "Dhaka Audio catalogue rebuild",
    "challenge": "Authorised audio range listed like grey stock: no warranty detail, thin specifications, weak imagery.",
    "services": "Catalogue, imagery and campaign planning.",
    "strategy": "Warranty-led listings, comparison graphics and Eid stock planned a quarter out.",
    "result": "Conversion up at full price, with fewer authenticity questions.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Trust queries"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Chattogram Gadget Co.",
    "sub": "Pickaboo — phone accessories",
    "img": "/images/elc-lifecycle.webp",
    "alt": "Cables, chargers and accessories packed in an organiser case",
    "gallery": "Chattogram bundle programme",
    "challenge": "Accessories sold one by one, COD refusals high, delivery promises copied from Dhaka.",
    "services": "Merchandising, order confirmation and delivery discipline.",
    "strategy": "Device-matched bundles, confirmed COD orders and honest district timings.",
    "result": "Larger baskets and a lower refusal rate on the same range.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Lower",
        "label": "COD refusals"
      },
      {
        "value": "Higher",
        "label": "Net margin"
      }
    ]
  },
  {
    "name": "Ruposhi Personal Care",
    "sub": "Pickaboo — beauty & appliances",
    "img": "/images/daraz-tile-lifestyle.webp",
    "alt": "Pump bottles and toiletries styled on a wooden surface",
    "gallery": "Ruposhi seasonal range edit",
    "challenge": "Slow variants tying up cash and gifting moments missed because Eid sets were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence and gifting ranges planned ahead of both Eids.",
    "result": "Aged stock cleared faster and margin per season improved.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Higher",
        "label": "Margin/season"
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
    <div className="pkb-card-head">
      <span className="pkb-tile pkb-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="pkb-list-card">
      <div className="pkb-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function PickabooSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero pkb-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Pickaboo Seller Management</Pill>
              <h1>Pickaboo Seller Management for Bangladesh Brands</h1>
              <p className="lead">Pickaboo is a Bangladeshi online retailer built around genuine electronics, phones, appliances and lifestyle products, with a reputation shoppers associate with authorised stock, warranty and instalment options rather than the cheapest grey import. That makes it a curated shelf, not an open bazaar: who you are, where your stock comes from and how you service it matter as much as price. We help brands and authorised distributors earn and keep that shelf space, from Dhaka delivery promises to Eid campaign trading.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row pkb-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Pickaboo audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="pkb-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ind-ind-electronics.webp"
                  alt="Headphones and speakers displayed on shelves in an electronics store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="pkb-hero-stats">
                {heroStats.map((s) => (
                  <div className="pkb-hero-stat" key={s.label}>
                    <span className="pkb-hero-stat-icon">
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
      <section className="section pkb-page">
        <div className="container">
          <div className="pkb-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Pickaboo seller challenges we solve</h2>
            <p className="lead">Pickaboo rewards genuine stock, complete content and service you can prove. Most stalled sellers have an onboarding, trust or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="pkb-prob-grid">
            {problems.map((pr) => (
              <article className="pkb-prob-card" key={pr.title}>
                <span className="pkb-tile pkb-tile-orange pkb-tile-lg">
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
      <section className="section section-soft pkb-page">
        <div className="container">
          <div className="pkb-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Pickaboo services</h2>
            <p className="lead">Eight services covering the whole curated-retail operation. Authenticity, catalogue depth and delivery capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="pkb-services-grid">
            {services.map((sv) => (
              <article className="pkb-service-card" key={sv.num}>
                <p className="pkb-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="pkb-closing">Selling elsewhere in Bangladesh too? See <Link href="/daraz-seller-management/">Daraz</Link>, <Link href="/bikroy-seller-management/">Bikroy</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft pkb-page">
        <div className="container">
          <div className="pkb-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Retail account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and delivery and warranty reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="pkb-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Pickaboo.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section pkb-page">
        <div className="container">
          <div className="pkb-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated onboarding and comparison with authorised brands both judge the listing before the shopper does.</p>
          </div>
          <div className="pkb-ops-grid">
            {catalogCards.map((c) => (
              <article className="pkb-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="pkb-closing">On the last few electronics brands we took on, most listings never stated the official warranty. Fixing that is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft pkb-page">
        <div className="container">
          <div className="pkb-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Pickaboo search &amp; organic visibility</h2>
            <p className="lead">Pickaboo discovery mixes site search, category browsing, campaigns and brand pages. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="pkb-closing">Platform search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  pkb-page">
        <div className="container">
          <div className="pkb-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Pickaboo advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on sale campaigns, festival events and featured visibility where eligible. Timing them to Eid matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="pkb-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft pkb-page">
        <div className="container">
          <div className="pkb-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; retail creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside authorised brands. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="pkb-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="pkb-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="pkb-bullets-card">
            <div className="pkb-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="pkb-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section pkb-page pkb-navy">
        <div className="container">
          <div className="pkb-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; retail performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Pickaboo, warranty trust, price and delivery honesty do much of the selling.</p>
          </div>
          <div className="pkb-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="pkb-journey-item">
                <h4 className="pkb-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right pkb-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="pkb-conv-grid">
            {conversionCards.map((c) => (
              <article className="pkb-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list pkb-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="pkb-closing pkb-closing-navy">A brand that only trades on Eid offers quietly trains shoppers to wait. Building full-price trust is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  pkb-page">
        <div className="container">
          <div className="pkb-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Retail operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and warranty outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section pkb-page">
        <div className="container">
          <div className="pkb-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; festival peaks</h2>
            <p className="lead">Bangladesh's retail calendar concentrates around Eid-ul-Fitr, Eid-ul-Adha, Pohela Boishakh and winter. Planning range, stock and courier capacity around them decides a large share of the year.</p>
          </div>
          <div className="pkb-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="pkb-timeline-item">
                <h4 className="pkb-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right pkb-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="pkb-ops-grid">
            {campaignCards.map((c) => (
              <article className="pkb-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="pkb-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Eid as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft pkb-page">
        <div className="container">
          <div className="pkb-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Pickaboo growth process</h2>
            <p className="lead">Six steps. Onboarding, authenticity and catalogue quality sit at the front, because nothing else can start until Pickaboo accepts the range and products are shoppable.</p>
          </div>
          <div className="pkb-steps-grid">
            {steps.map((st) => (
              <article className="pkb-step-card" key={st.num}>
                <p className="pkb-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="pkb-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section pkb-page">
        <div className="container">
          <div className="pkb-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Pickaboo services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="pkb-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`pkb-compare-row${i % 2 === 1 ? " pkb-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft pkb-page">
        <div className="container">
          <div className="pkb-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Pickaboo</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="pkb-why-grid">
            {whyUs.map((w) => (
              <article className="pkb-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section pkb-page">
        <div className="container">
          <div className="pkb-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Pickaboo results &amp; case studies</h2>
            <p className="lead">Three Bangladesh brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="pkb-case-grid">
            {cases.map((c) => (
              <article className="pkb-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="pkb-case-sub">{c.sub}</p>
                <Image className="pkb-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="pkb-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="pkb-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="pkb-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="pkb-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="pkb-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="pkb-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="pkb-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row pkb-case-btns">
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
      <section className="section pkb-page">
        <div className="container">
          <div className="pkb-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Pickaboo FAQs</h2>
            <p className="lead">Eight questions that come up in most Pickaboo conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section pkb-page final-cta-blue pkb-cta">
        <div className="container">
          <h2>Find out what your brand could do on Pickaboo</h2>
          <p className="lead">Book a Pickaboo audit. We will review onboarding readiness, assortment, catalogue quality, pricing, warranty process and delivery, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row pkb-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Pickaboo audit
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
