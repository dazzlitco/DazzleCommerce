import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Kroger Marketplace Seller Management Agency | US Grocery Growth",
  description: "Kroger Marketplace seller management for grocery and household brands: curated onboarding readiness, US catalogue content, pricing, fulfilment, promotions and compliance.",
  alternates: { canonical: "https://dazzlecommerce.com/kroger-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/kroger-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Kroger Marketplace Seller Management Agency | US Grocery Growth",
    description: "Kroger Marketplace seller management for grocery and household brands: curated onboarding readiness, US catalogue content, pricing, fulfilment, promotions and compliance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kroger Marketplace Seller Management Agency | US Grocery Growth",
    description: "Kroger Marketplace seller management for grocery and household brands: curated onboarding readiness, US catalogue content, pricing, fulfilment, promotions and compliance.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Kroger Marketplace?",
    "a": "No. Kroger Marketplace is curated and invite-led, operated with a marketplace partner, and acceptance, category access and range fit sit with Kroger. We prepare the range case, catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Kroger Marketplace fees work?",
    "a": "Expect category-dependent referral or commission fees and possible programme costs under the terms offered to you; rates vary by category rather than following one flat tariff. We model net margin per product on the actual terms, including shipping and spoilage, before any range is committed."
  },
  {
    "q": "What do we need for the US specifically?",
    "a": "Plan for a US business entity and tax setup as applicable, US-based fulfilment that can meet delivery promises, FDA-compliant labelling for food and supplements — nutrition, ingredients and allergens — and state-level requirements where they apply. We map them for your range before applying."
  },
  {
    "q": "What categories fit Kroger Marketplace best?",
    "a": "Shelf-stable grocery, snacks and beverages, household essentials, health and beauty, baby and pet — lines that extend Kroger’s aisle rather than duplicate it. Fresh and frozen lines face much tighter fulfilment constraints; we will say so before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually pack and trust clarity: unclear size or unit price, missing ingredient or allergen detail, weak imagery, or delivery terms that lose against Kroger’s own range and established sellers. Grocery shoppers buy on habit, so uncertainty kills the first purchase."
  },
  {
    "q": "Who handles fulfilment and delivery?",
    "a": "Marketplace sellers typically fulfil and ship their own orders to Kroger’s standards, so US warehousing, ship speed and packaging quality are on you. We coordinate operations so the promise on the listing is the service delivered, including holiday cut-off honesty."
  },
  {
    "q": "Who owns the Kroger account and catalogue?",
    "a": "You do, always. The seller account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Kroger alongside Walmart Marketplace and Amazon?",
    "a": "Yes. One catalogue and stock pool can serve several US channels, with pricing and promotions planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Seller onboarding"
  },
  {
    "icon": "fa-solid fa-bolt",
    "value": "Grocery",
    "label": "Household focus"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "US",
    "label": "Entity & fulfilment"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Basket-led",
    "label": "Repeat buying"
  }
];

const heroChecks = [
  "Honest model first: Kroger Marketplace is an invite-led, curated third-party programme run with a marketplace partner — acceptance is not guaranteed and category fit decides who trades",
  "Catalogue built for US grocery shoppers comparing size, unit price, ingredients, dietary claims and delivery speed beside Kroger’s own range",
  "Pricing modelled after marketplace fees, shipping, spoilage and returns, so a busy holiday basket is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };
const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching a curated programme with a generic deck and no category-fit or fulfilment case."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance gaps",
    "body": "Missing FDA labelling, allergen detail or US entity setup stalling seller approval."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Brand jargon instead of the product, flavour and size terms US shoppers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below shelf bar",
    "body": "Thin image sets beside Kroger’s own range presentation, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only on deal weeks because full-price listings never earned basket presence."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Shipping promises broken",
    "body": "Dispatch and delivery times that do not match what the listing promised."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Holiday peak missed",
    "body": "Thanksgiving and Christmas arriving with no stock, content or shipping plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Spoilage eating margin",
    "body": "Short-dated stock, damage and returns unplanned in pricing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Order, ingredient and delivery questions answered late or not at all."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero lines out of stock in peak while slow flavours tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Seasonal lines never marked down or re-presented, cash stuck in dated stock."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Bundles unbuilt",
    "body": "Multipacks, refills and variety packs never merchandised for basket building."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };
const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Kroger Account Management",
    "body": "Onboarding readiness, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "US titles, pack sizes, ingredients, allergens and imagery completed to retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Kroger SEO & Discovery",
    "body": "Keyword research for how US shoppers search grocery products and dietary needs.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Weekly deals and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Holiday Peak Management",
    "body": "Thanksgiving, Christmas, grilling season and back-to-school planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Shelf-grade imagery, nutrition and size graphics and content that survives comparison.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Pack clarity, multipack attachment and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across US grocery channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };
const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from US grocery search behaviour",
      "Competitor range and unit-price analysis in your category",
      "Category, labelling and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "US titles with brand, product, flavour and pack size clear",
      "Full ingredients, allergens, nutrition and dietary-claim detail",
      "Shipping, freshness and returns information stated plainly",
      "Copy written for shoppers building a weekly basket"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — flavour, size, count",
      "Category placement matched to Kroger’s aisle architecture",
      "Imagery and content standards for shelf comparison",
      "Seasonal architecture, core lines versus holiday heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns and damage-reason analysis feeding listing fixes",
      "Short-dated markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, range and brand presentation",
    "Catalogue maintenance, labelling and seasonal refreshes included",
    "Pricing and competitor monitoring across US grocery retail"
  ],
  [
    "Customer service coordination within retail response standards",
    "Operational monitoring — dispatch, delivery, cancellations and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and deal-week maintenance",
    "Performance reporting on sell-through, spoilage and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from US grocery search behaviour",
    "Title optimization with product and dietary terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Unit-price position against comparable grocery ranges",
    "Seasonal content refreshed ahead of holiday events",
    "Competitor tracking across US marketplaces and grocers"
  ]
];

const paidLists: string[][] = [
  [
    "Deal-week offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Multipack and bundle pricing that builds the basket"
  ],
  [
    "Campaign timing built around Thanksgiving, Christmas and grilling season",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against shipping and spoilage costs",
    "Channel-level budget split across Kroger and other US channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch, delivery and cancellation performance tracking"
  ],
  [
    "Returns, damage and spoilage tracking with cause analysis",
    "Stock, date-code and sell-through monitoring by season",
    "Pricing monitoring across US grocery competitors"
  ],
  [
    "FDA labelling and product-data maintenance",
    "Holiday and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };
const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fdb-hero.webp",
    "alt": "Rows of packaged pantry pouches on retail shelves",
    "title": "Pantry range presentation"
  },
  {
    "img": "/images/fdb-insight-cro.webp",
    "alt": "Fresh vegetables including cabbage, carrots and courgettes laid out flat",
    "title": "Fresh & produce imagery"
  },
  {
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Jars and pouches of pantry goods arranged on wooden shelves",
    "title": "Pantry staples styling"
  },
  {
    "img": "/images/uk-ind-beauty.webp",
    "alt": "Skincare bottles and jars arranged on white shelves",
    "title": "Health & beauty aisle"
  },
  {
    "img": "/images/portfolio-petzz.webp",
    "alt": "A plain cardboard pet subscription box with a paw print on a table",
    "title": "Pet range presentation"
  },
  {
    "img": "/images/uk-ind-health.webp",
    "alt": "Supplement bottles arranged in a row on a shelf",
    "title": "Wellness & supplements"
  },
  {
    "img": "/images/fdb-subscription.webp",
    "alt": "A gift box of croissants, strawberries and cheese on pink linen",
    "title": "Seasonal gift & bakery"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Home delivery promise"
  }
];

const creativeLists: string[][] = [
  [
    "Shelf-grade hero imagery, not just packshots",
    "Pack-size and unit-price graphics that prevent returns",
    "Nutrition, ingredient and allergen visuals",
    "In-kitchen lifestyle context for food lines"
  ],
  [
    "Colour-accurate imagery across every flavour and size",
    "Holiday and seasonal campaign creative",
    "Brand presentation maintained to retail standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search",
  "Pack check",
  "Delivery check",
  "Weekly repeat"
];

type ConversionCard = { title: string; items: string[] };
const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Unit price against comparable grocery ranges",
      "Range architecture, core lines beside holiday heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Pack size, flavour and dietary clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Shipping and freshness promises kept",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges shoppers return for",
      "Multipack and refill replenishment",
      "Quality that earns the weekly repeat"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Holiday peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "US Grocery Calendar",
    "items": [
      "Thanksgiving, Christmas, grilling season and back-to-school planned ahead",
      "Ranges built around seasonal basket demand",
      "Stock and shipping capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across US channels during events"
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
      "Net margin after fees, shipping and spoilage",
      "Sell-through quality from holiday buyers",
      "Learnings fed into the next peak plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };
const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, category fit, catalogue quality, pricing, fulfilment and compliance. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "US keyword research, competitor range analysis, plus a margin model with fees, shipping and spoilage in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the US grocery calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and labelling detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Deal weeks and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, shipping and returns monitored weekly, then scaling — more categories, or adjacent US channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — category-fit case, catalogue and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — pack sizes, ingredients, imagery and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Kroger SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win holiday peak",
    "fit": "Stock, content and deal planning for Thanksgiving and Christmas."
  },
  {
    "goal": "Protect ratings",
    "fit": "Customer care, shipping discipline and freshness promises kept."
  },
  {
    "goal": "Clear short-dated stock",
    "fit": "Markdown cadence, re-presentation and bundle offers for dated lines."
  },
  {
    "goal": "Expand across US grocery",
    "fit": "Multi-channel strategy across Kroger, Walmart and Amazon on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "US Grocery Focus",
    "body": "Kroger shoppers compare on pack size, unit price and trust, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Kroger; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Labelling Discipline",
    "body": "Ingredients, allergens and nutrition treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, shipping and returns monitored weekly, because trust gates basket buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Holiday Calendar Discipline",
    "body": "Thanksgiving and Christmas planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, spoilage and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, shipping and spoilage — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Kroger alongside Walmart and Amazon, with catalogue and pricing kept in harmony."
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
    "name": "Harvest Lane",
    "sub": "Kroger — pantry & snacks",
    "img": "/images/usa-ind-food.webp",
    "alt": "Coffee and pantry bags arranged on a wooden counter in a store",
    "gallery": "Harvest Lane catalogue rebuild",
    "challenge": "Strong product, thin content: no unit-price or allergen detail and imagery that lost every comparison.",
    "services": "Catalogue, imagery and holiday planning.",
    "strategy": "Rebuild listings with full pack, ingredient and nutrition detail and shelf-grade imagery, then plan Thanksgiving stock a quarter out.",
    "result": "Conversion and holiday sell-through up, with returns down on core lines.",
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
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Citrus Grove",
    "sub": "Kroger — beverages & mixes",
    "img": "/images/uk-ind-food.webp",
    "alt": "Rows of fruit-flavoured drink pouches with lemon illustrations",
    "gallery": "Citrus seasonal range edit",
    "challenge": "Slow flavours tying up cash and grilling-season moments missed because drops were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence, seasonal ranges planned ahead, and multipack offers on dated stock.",
    "result": "Dated stock cleared faster and margin per season improved on the same range.",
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
  },
  {
    "name": "Farmbox Fresh",
    "sub": "Kroger — produce & meal kits",
    "img": "/images/fdb-freshness.webp",
    "alt": "A man carrying a crate of onions and spring onions in a field",
    "gallery": "Farmbox deal-week creative",
    "challenge": "Sales only on deal weeks, with multipacks unbuilt and hero lines unavailable in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Multipack attachment, peak availability planning, and promotion timing matched to the grocery calendar.",
    "result": "Steadier full-price sales and larger baskets through peak.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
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
    <div className="krg-card-head">
      <span className="krg-tile krg-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="krg-list-card">
      <div className="krg-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function KrogerSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero krg-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Kroger Seller Management</Pill>
              <h1>Kroger Marketplace Seller Management for Grocery Brands in the US</h1>
              <p className="lead">Kroger is one of America’s largest grocery retailers, and Kroger Marketplace extends its online aisle with third-party sellers in grocery, household, health, beauty and pet. It is a curated, invite-led programme operated with a marketplace partner, not an open sign-up marketplace: category fit, US fulfilment capability and product compliance decide who gets in. We prepare brands for that bar and run the catalogue like a grocery concession, holiday peaks included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row krg-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kroger audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="krg-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fdb-acquisition.webp"
                  alt="A grocery flat-lay with salmon, peppers, lemon and leafy greens"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="krg-hero-stats">
                {heroStats.map((s) => (
                  <div className="krg-hero-stat" key={s.label}>
                    <span className="krg-hero-stat-icon">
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
      <section className="section krg-page">
        <div className="container">
          <div className="krg-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Kroger seller challenges we solve</h2>
            <p className="lead">Most stalled brands have an acceptance, compliance or fulfilment problem long before price is the issue. A range that cannot ship reliably across the US rarely survives Kroger’s standards.</p>
          </div>
          <div className="krg-prob-grid">
            {problems.map((pr) => (
              <article className="krg-prob-card" key={pr.title}>
                <span className="krg-tile krg-tile-orange krg-tile-lg">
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
      <section className="section section-soft krg-page">
        <div className="container">
          <div className="krg-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Kroger services</h2>
            <p className="lead">Eight services covering the whole US grocery operation. On Kroger Marketplace, acceptance, catalogue quality and fulfilment reliability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="krg-services-grid">
            {services.map((sv) => (
              <article className="krg-service-card" key={sv.num}>
                <p className="krg-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="krg-closing">Selling grocery in the US elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider US picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft krg-page">
        <div className="container">
          <div className="krg-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. In-stock rates, ship speed and customer care are the things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="krg-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Kroger.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section krg-page">
        <div className="container">
          <div className="krg-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is front-loaded, because curated acceptance and grocery comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="krg-ops-grid">
            {catalogCards.map((c) => (
              <article className="krg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="krg-closing">On the last few grocery ranges we reviewed, most listings had no unit-price, ingredient or allergen detail. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft krg-page">
        <div className="container">
          <div className="krg-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Kroger search &amp; organic visibility</h2>
            <p className="lead">Kroger discovery mixes site search, category browsing, weekly deals and seasonal collections. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="krg-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  krg-page">
        <div className="container">
          <div className="krg-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Kroger advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Kroger centre on weekly deals, seasonal events and sponsored visibility where eligible. Timing them to the US grocery calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="krg-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft krg-page">
        <div className="container">
          <div className="krg-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the shelf edge online. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="krg-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="krg-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="krg-bullets-card">
            <div className="krg-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="krg-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section krg-page krg-navy">
        <div className="container">
          <div className="krg-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Kroger, pack-size clarity, unit price and delivery confidence do much of the selling.</p>
          </div>
          <div className="krg-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="krg-journey-item">
                <h4 className="krg-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right krg-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="krg-conv-grid">
            {conversionCards.map((c) => (
              <article className="krg-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list krg-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="krg-closing krg-closing-navy">A brand that only trades on deal weeks quietly trains shoppers to wait. Building everyday basket presence is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  krg-page">
        <div className="container">
          <div className="krg-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, ship performance and cancellation outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section krg-page">
        <div className="container">
          <div className="krg-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The US grocery calendar concentrates around Thanksgiving, Christmas, grilling season, back-to-school and game-day events. Planning range, stock and shipping capacity around them decides a large share of the year.</p>
          </div>
          <div className="krg-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="krg-timeline-item">
                <h4 className="krg-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right krg-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="krg-ops-grid">
            {campaignCards.map((c) => (
              <article className="krg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="krg-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Thanksgiving week as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft krg-page">
        <div className="container">
          <div className="krg-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Kroger growth process</h2>
            <p className="lead">Six steps. Acceptance readiness, catalogue quality and compliance sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="krg-steps-grid">
            {steps.map((st) => (
              <article className="krg-step-card" key={st.num}>
                <p className="krg-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="krg-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section krg-page">
        <div className="container">
          <div className="krg-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Kroger services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="krg-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`krg-compare-row${i % 2 === 1 ? " krg-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft krg-page">
        <div className="container">
          <div className="krg-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Kroger</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="krg-why-grid">
            {whyUs.map((w) => (
              <article className="krg-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section krg-page">
        <div className="container">
          <div className="krg-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Kroger results &amp; case studies</h2>
            <p className="lead">Three grocery and household brands in the US with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="krg-case-grid">
            {cases.map((c) => (
              <article className="krg-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="krg-case-sub">{c.sub}</p>
                <Image className="krg-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="krg-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="krg-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="krg-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="krg-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="krg-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="krg-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="krg-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row krg-case-btns">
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
      <section className="section krg-page">
        <div className="container">
          <div className="krg-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Kroger FAQs</h2>
            <p className="lead">Eight questions that come up in most Kroger conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section krg-page final-cta-blue krg-cta">
        <div className="container">
          <h2>Find out what your brand could do on Kroger</h2>
          <p className="lead">Book a Kroger audit. We will review onboarding readiness, category fit, catalogue quality, pricing, fulfilment and compliance, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row krg-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kroger audit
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
