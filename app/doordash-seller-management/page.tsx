import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "DoorDash Seller Management Agency | Local Delivery Growth",
  description: "DoorDash seller management for restaurants and local retailers: merchant onboarding, menu and catalogue build, DashPass-ready offers, sponsored listings, ratings and Dasher fulfilment operations.",
  alternates: { canonical: "https://dazzlecommerce.com/doordash-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/doordash-seller-management/",
    siteName: "Dazzle Commerce",
    title: "DoorDash Seller Management Agency | Local Delivery Growth",
    description: "DoorDash seller management for restaurants and local retailers: merchant onboarding, menu and catalogue build, DashPass-ready offers, sponsored listings, ratings and Dasher fulfilment operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DoorDash Seller Management Agency | Local Delivery Growth",
    description: "DoorDash seller management for restaurants and local retailers: merchant onboarding, menu and catalogue build, DashPass-ready offers, sponsored listings, ratings and Dasher fulfilment operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Who can sell on DoorDash?",
    "a": "Restaurants are the core, and DoorDash also onboards local retailers — grocery, convenience, alcohol where permitted, pet, beauty and general retail — subject to its merchant requirements and local rules. We prepare the onboarding, catalogue and operating setup, but DoorDash decides acceptance, category access and launch timing."
  },
  {
    "q": "How do DoorDash commissions work?",
    "a": "Merchants generally choose among commission plans that trade a percentage of each order against marketplace visibility and delivery coverage, with marketing and promotion costs on top if you opt in. Rates and plan terms vary and change, so we model net margin per order — commission, promos, packaging and labour included — before you commit."
  },
  {
    "q": "Who delivers the orders?",
    "a": "On marketplace delivery orders, Dashers collect from your location and deliver to the customer; pickup orders are collected by the customer, and some merchants use their own drivers under different arrangements. Your job is accurate prep-time estimates and orders ready when the Dasher arrives."
  },
  {
    "q": "Why are we listed but barely ordering?",
    "a": "Usually the basics: thin photos, a menu copied from in-store with no bundles, prices that look inflated against neighbours, long prep times, or hours that miss peak demand. Local search rewards relevance, ratings, speed and value together."
  },
  {
    "q": "Should we join DashPass promotions?",
    "a": "Often, but not blindly. DashPass customers order frequently and promotions can lift volume, yet discounts stack with commission. We test offers by location and daypart and keep only the ones that grow contribution, not just order count."
  },
  {
    "q": "What about sponsored listings?",
    "a": "DoorDash offers paid placements that can put your store in front of nearby customers searching your category. They work best once photos, ratings and prep times are already strong; paying to send traffic to a weak storefront wastes the spend."
  },
  {
    "q": "Who owns the DoorDash store and customer relationship?",
    "a": "Your merchant account, menu, ratings and sales history sit with your business. DoorDash owns the marketplace relationship with its customers, so we also plan how delivery regulars become direct regulars where the rules allow."
  },
  {
    "q": "Can you run DoorDash alongside Uber Eats and Instacart?",
    "a": "Yes. Menus, pricing, promotions and prep capacity need one operating plan across delivery platforms so channels do not cannibalise each other or overwhelm the kitchen at peak. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-bag-shopping",
    "value": "+38%",
    "label": "Orders per location"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "4.7",
    "label": "Avg. store rating"
  },
  {
    "icon": "fa-solid fa-cart-shopping",
    "value": "+24%",
    "label": "Avg. basket size"
  },
  {
    "icon": "fa-solid fa-motorcycle",
    "value": "<35m",
    "label": "Avg. delivery time"
  }
];

const heroChecks = [
  "Honest model first: DoorDash is local delivery, not a national web store — we build the merchant presence around your delivery zones, hours and kitchen or shelf capacity",
  "Menu and catalogue engineered for a phone screen: clear photos, bundles and modifiers that raise basket size without slowing fulfilment",
  "Commission plans modelled before launch, so delivery, pickup and DashPass orders each earn their margin"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "Storefront that looks closed",
    "body": "Dark photos, missing hours and no cover image, so nearby customers scroll past to a competitor."
  },
  {
    "icon": "fa-solid fa-utensils",
    "title": "Menu copied from in-store",
    "body": "No bundles, no modifiers, no bestseller structure — a price list, not a delivery menu."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Prices that deter ordering",
    "body": "Delivery prices set without checking what neighbours charge for the same basket."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Prep times too optimistic",
    "body": "Orders promised in fifteen minutes that take forty, ratings and Dasher waits suffering together."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Ratings drifting down",
    "body": "Missing items, cold food and packaging failures reviewed publicly with no recovery process."
  },
  {
    "icon": "fa-solid fa-percent",
    "title": "Promotions eating margin",
    "body": "Discounts stacked on commission with no per-order contribution view behind them."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible in local search",
    "body": "Item names and categories that do not match how nearby customers actually search."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Packaging not delivery-proof",
    "body": "Leaks, soggy fries and spilled drinks undoing good food by the time it arrives."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak hours missed",
    "body": "Closed or understaffed at lunch, dinner and weekend peaks when demand concentrates."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Catalogue out of stock",
    "body": "Retail listings still live for items the shelf no longer holds, cancellations following."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Reviews unanswered",
    "body": "Complaints left hanging while the next customer reads them before ordering."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No location-level view",
    "body": "Multi-site operators unable to see which locations, items and dayparts actually make money."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "DoorDash Store Management",
    "body": "Merchant onboarding, store setup, hours, delivery zones and the weekly operating rhythm per location.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Menu & Catalog Management",
    "body": "Menus and retail catalogues rebuilt for delivery: bundles, modifiers, attributes and availability."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "DoorDash SEO & Local Discovery",
    "body": "Item naming and category work for how nearby customers search dishes, groceries and essentials.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Sponsored Listings & Offers",
    "body": "Paid placements, DashPass offers and promotions modelled against contribution per order.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak & Event Management",
    "body": "Game days, holidays and seasonal peaks planned with staffing, stock and offers ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Food and product photography, cover images and storefront creative that earn the tap.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Bundles, add-ons and price architecture that lift basket size without hurting ratings.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Location Strategy",
    "body": "Orders, ratings and margin by location and daypart, plus multi-platform delivery planning.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Local competitor menu and price mapping",
      "Customer search terms by category and cuisine",
      "Commission plan and margin modelling"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Menu & Listing Content",
    "items": [
      "Item names customers actually search",
      "Descriptions that sell without overpromising",
      "Modifiers, sizes and add-ons structured cleanly",
      "Allergen and attribute information completed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Store Structure",
    "items": [
      "Bestsellers and bundles up front",
      "Categories ordered by demand, not kitchen logic",
      "Cover photo and item photo standards",
      "Retail availability synced to the shelf"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Item-level sales and margin tracking",
      "Dead items repriced or retired",
      "Prep-time accuracy reviewed weekly",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Store management — hours, zones, menus and availability",
    "Order flow and prep-time discipline per location",
    "Pricing and competitor monitoring in each delivery area"
  ],
  [
    "Ratings and review management with recovery process",
    "Operational monitoring — cancellations, errors and refunds",
    "Staffing and stock coordination for peak dayparts"
  ],
  [
    "Promotion and sponsored listing maintenance",
    "Performance reporting on orders, basket and contribution",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from local customer search behaviour",
    "Item naming with dish and category terms up front",
    "Category placement feeding browse and search filters"
  ],
  [
    "Ratings volume and recency as a ranking input",
    "Photo coverage across the full menu",
    "Opening-hours coverage of peak demand windows"
  ],
  [
    "Price position against nearby competitors",
    "Prep and delivery time as visibility factors",
    "Competitor store tracking by delivery zone"
  ]
];

const paidLists: string[][] = [
  [
    "Sponsored listing structure by category and zone",
    "DashPass and first-order offer design",
    "Promotion depth modelled against commission plan"
  ],
  [
    "Daypart targeting around lunch and dinner peaks",
    "New-location launch support separated from evergreen spend",
    "Creative refresh for paid placements"
  ],
  [
    "Discount offers tested by location, not chain-wide by default",
    "Budget split across DoorDash, Uber Eats and Instacart",
    "Paid measured on contribution per order, not gross sales"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer complaint monitoring",
    "Menu status — unavailable, miscategorised or non-compliant items",
    "Prep-time accuracy and Dasher wait performance"
  ],
  [
    "Cancellation, error and refund tracking with cause analysis",
    "Item availability and out-of-stock monitoring",
    "Pricing monitoring across nearby competitors"
  ],
  [
    "Food safety, labelling and policy compliance maintenance",
    "Peak calendar and local event awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/daraz-case-kitchenary.webp",
    "alt": "A frying pan photographed flat lay with tomatoes and herbs",
    "title": "Dish photography"
  },
  {
    "img": "/images/usa-ind-food.webp",
    "alt": "Coffee bags lined up on a wooden counter",
    "title": "Retail shelf range"
  },
  {
    "img": "/images/lazada-case-kitchenary.webp",
    "alt": "Kitchen shelves with cookware and stored ingredients",
    "title": "Kitchen-ready prep"
  },
  {
    "img": "/images/can-ind-food.webp",
    "alt": "Rows of packaged pouches arranged for a product shoot",
    "title": "Packaged goods line-up"
  },
  {
    "img": "/images/uk-ind-food.webp",
    "alt": "Printed food pouches with fruit illustrations on display",
    "title": "Branded pack shots"
  },
  {
    "img": "/images/dub-ind-food.webp",
    "alt": "Plain kraft food bags arranged in rows on a green backdrop",
    "title": "Takeaway packaging"
  },
  {
    "img": "/images/shopee-case-kitchenary.webp",
    "alt": "A home kitchen counter with pans, utensils and plants",
    "title": "Fresh prep setting"
  },
  {
    "img": "/images/aus-ind-food.webp",
    "alt": "Kraft coffee bags stacked beside roasting equipment",
    "title": "Local roaster range"
  }
];

const creativeLists: string[][] = [
  [
    "Item photos that read clearly at phone size",
    "Cover images that show the best of the menu",
    "Bundle and family-meal presentation",
    "Packaging that survives the ride and photographs well"
  ],
  [
    "Consistent lighting and colour across the menu",
    "Seasonal and limited-time item creative",
    "Storefront banners maintained per location",
    "Short clips for social support where eligible"
  ]
];

const journeyLabels = [
  "Local search",
  "Storefront",
  "Order & delivery",
  "Repeat regular"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Prices against nearby competitors",
      "Bestsellers and bundles up front",
      "Delivery and pickup value framing"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Photos on every hero item",
      "Modifiers that build the basket",
      "Clear portions, sizes and allergens"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings answered and recovered",
      "Accurate prep-time promises",
      "Packaging that arrives intact"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "DashPass offers that reward frequency",
      "New-item drops for regulars",
      "Consistency across every location"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Menu ready",
  "Staff & stock",
  "Offers live",
  "Peak / event",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar",
    "items": [
      "Game days, holidays and local events planned ahead",
      "Daypart offers built around demand curves",
      "Staffing and stock planning against peak volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "DashPass and bundle offer construction",
      "Sponsored placement timing for peak windows",
      "Price monitoring across delivery platforms during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Offer intensity scaled for peak dayparts",
      "Cover and item photo refresh",
      "New-item support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Contribution after commission and discounts",
      "Repeat rate from peak-acquired customers",
      "Learnings fed into the next peak cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, menu quality, pricing, prep times, ratings and margin by location. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local search and competitor analysis, plus a contribution model with commission and promotions in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the peak and seasonal calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix menu, photos and prep discipline before pushing offers."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Sponsored listings and DashPass offers timed to dayparts, scaled into peaks."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, errors and contribution monitored weekly, then scaling — more locations, more categories, or adjacent delivery platforms."
  }
];

const fitRows = [
  {
    "goal": "Launch on DoorDash",
    "fit": "Merchant onboarding — category readiness, menu build and operating setup per location."
  },
  {
    "goal": "Fix a store that does not order",
    "fit": "Store management — photos, menu structure, pricing and prep-time discipline."
  },
  {
    "goal": "Improve local discovery",
    "fit": "DoorDash SEO plus ratings, hours coverage and category placement."
  },
  {
    "goal": "Increase basket size",
    "fit": "Bundles, modifiers and add-on architecture, in that order."
  },
  {
    "goal": "Grow repeat orders",
    "fit": "DashPass offers, new-item drops and rating recovery."
  },
  {
    "goal": "Protect ratings",
    "fit": "Packaging, accuracy checks and review management."
  },
  {
    "goal": "Make promotions profitable",
    "fit": "Offer modelling against commission, tested by location and daypart."
  },
  {
    "goal": "Expand across delivery platforms",
    "fit": "Multi-platform strategy across DoorDash, Uber Eats and Instacart on one operating plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-motorcycle",
    "title": "Local-Delivery Focus",
    "body": "DoorDash customers decide in minutes within a few miles, and we build stores that win that moment."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Onboarding",
    "body": "Merchant acceptance and plan terms sit with DoorDash; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-utensils",
    "title": "Menu as the Engine",
    "body": "Menu structure and bundles treated as conversion work, not data entry."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Reviews, errors and prep times monitored weekly, because ratings gate local visibility."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Game days and holidays planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Orders, basket, error rate and stock availability drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Contribution after commission and promotions — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "DoorDash alongside Uber Eats and Instacart, with menus and capacity kept in harmony."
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
    "name": "Ember & Oak Kitchen",
    "sub": "DoorDash — restaurant group",
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Jars and packaged goods arranged on wooden retail shelves",
    "gallery": "Ember & Oak menu photography",
    "challenge": "Listed in three neighbourhoods but ordering like one: copied in-store menus, no photos on half the items and prep times nobody believed.",
    "services": "Store management, menu rebuild and photography.",
    "strategy": "Rebuild menus around bestsellers and bundles, photograph every hero item, and reset prep times to honest numbers.",
    "result": "Orders and ratings up across all three locations, with cancellations down.",
    "metrics": [
      {
        "value": "+38%",
        "label": "Orders/location"
      },
      {
        "value": "4.7",
        "label": "Avg. rating"
      },
      {
        "value": "-31%",
        "label": "Cancellations"
      }
    ]
  },
  {
    "name": "Northgate Pantry",
    "sub": "DoorDash — grocery & convenience",
    "img": "/images/ind-ind-food.webp",
    "alt": "Kraft food bags lined up on a wooden shelf",
    "gallery": "Northgate retail range edit",
    "challenge": "Retail catalogue live but riddled with out-of-stock lines, so cancellations and refunds were training customers not to order.",
    "services": "Catalogue operations, availability and offers.",
    "strategy": "Sync availability to the shelf, prune dead lines, and build basket bundles around weekly essentials.",
    "result": "Basket size up and refund rate down on the same range.",
    "metrics": [
      {
        "value": "+24%",
        "label": "Basket size"
      },
      {
        "value": "-42%",
        "label": "Refunds"
      },
      {
        "value": "+29%",
        "label": "Repeat orders"
      }
    ]
  },
  {
    "name": "Solstice Coffee Co.",
    "sub": "DoorDash — cafe & roastery",
    "img": "/images/fdb-hero.webp",
    "alt": "Bags of roasted coffee lined up on a shelf",
    "gallery": "Solstice new-drop creative",
    "challenge": "Strong morning trade in-store, near-invisible on delivery because hours, categories and item names missed how customers search.",
    "services": "Local discovery, creative and promotions.",
    "strategy": "Rename items to search terms, extend delivery hours into the morning peak, and time DashPass offers to weekdays.",
    "result": "Weekday delivery orders built into a second morning rush.",
    "metrics": [
      {
        "value": "+44%",
        "label": "Weekday orders"
      },
      {
        "value": "61%",
        "label": "Orders in peaks"
      },
      {
        "value": "+27%",
        "label": "Repeat customers"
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
    <div className="ddr-card-head">
      <span className="ddr-tile ddr-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ddr-list-card">
      <div className="ddr-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function DoorDashSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ddr-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">DoorDash Seller Management</Pill>
              <h1>DoorDash Seller Management for Local Delivery</h1>
              <p className="lead">DoorDash is a local delivery marketplace, not a national web store: restaurants and neighbourhood retailers win orders from customers a few miles away who decide in minutes. Visibility comes from ratings, photos, prep speed and value as much as from search. We run delivery like a business, with that local engine worked deliberately.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ddr-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a DoorDash audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ddr-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/cs-verdano-hero.webp"
                  alt="Packaged food products displayed on a retail shelf"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ddr-hero-stats">
                {heroStats.map((s) => (
                  <div className="ddr-hero-stat" key={s.label}>
                    <span className="ddr-hero-stat-icon">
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
      <section className="section ddr-page">
        <div className="container">
          <div className="ddr-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>DoorDash seller challenges we solve</h2>
            <p className="lead">DoorDash rewards accurate, well-photographed stores that hand orders to Dashers on time. Most stalled merchants have a menu or operations problem long before demand is the issue.</p>
          </div>
          <div className="ddr-prob-grid">
            {problems.map((pr) => (
              <article className="ddr-prob-card" key={pr.title}>
                <span className="ddr-tile ddr-tile-orange ddr-tile-lg">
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
      <section className="section section-soft ddr-page">
        <div className="container">
          <div className="ddr-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our DoorDash services</h2>
            <p className="lead">Eight services covering the whole delivery operation. On DoorDash, menu quality and prep discipline gate everything else, so that is where the work starts.</p>
          </div>
          <div className="ddr-services-grid">
            {services.map((sv) => (
              <article className="ddr-service-card" key={sv.num}>
                <p className="ddr-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ddr-closing">Delivering on other platforms too? See <Link href="/instacart-seller-management/">Instacart</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ddr-page">
        <div className="container">
          <div className="ddr-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Prep-time accuracy and item availability are the two things that most often hold a merchant back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ddr-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to DoorDash.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ddr-page">
        <div className="container">
          <div className="ddr-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Menu work is unusually front-loaded, because a delivery item sells on its photo, name and price before anyone tastes anything.</p>
          </div>
          <div className="ddr-ops-grid">
            {catalogCards.map((c) => (
              <article className="ddr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ddr-closing">On the last few merchants we took on, half the menu had no photo. Photographing the bestsellers is usually free conversion and fewer refunds.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ddr-page">
        <div className="container">
          <div className="ddr-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>DoorDash search &amp; organic visibility</h2>
            <p className="lead">DoorDash discovery mixes local search, category browse, ratings and delivery time. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ddr-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ddr-page">
        <div className="container">
          <div className="ddr-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>DoorDash advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on DoorDash are sponsored placements and offers rather than classic ads. Timing them to dayparts and peaks matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ddr-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ddr-page">
        <div className="container">
          <div className="ddr-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">The menu is the storefront on DoorDash. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="ddr-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ddr-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ddr-bullets-card">
            <div className="ddr-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ddr-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ddr-page ddr-navy">
        <div className="container">
          <div className="ddr-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on DoorDash, speed and trust do much of the selling.</p>
          </div>
          <div className="ddr-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ddr-journey-item">
                <h4 className="ddr-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ddr-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ddr-conv-grid">
            {conversionCards.map((c) => (
              <article className="ddr-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ddr-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ddr-closing ddr-closing-navy">A merchant closed at peak quietly caps their own orders no matter how good the food is. Fixing hours and staffing is often worth more than new menu items.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ddr-page">
        <div className="container">
          <div className="ddr-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, prep accuracy and error rates affect customer trust and store visibility directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ddr-page">
        <div className="container">
          <div className="ddr-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The delivery calendar concentrates around lunch and dinner dayparts, game days, holidays and bad-weather surges. Planning staffing, stock and offers around them decides a large share of the year.</p>
          </div>
          <div className="ddr-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ddr-timeline-item">
                <h4 className="ddr-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ddr-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ddr-ops-grid">
            {campaignCards.map((c) => (
              <article className="ddr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ddr-closing">Peak moments are won on menu and staffing preparation, not last-minute discounts. Treating game day as a normal day is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ddr-page">
        <div className="container">
          <div className="ddr-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our DoorDash growth process</h2>
            <p className="lead">Six steps. Menu and operations sit at the front, because nothing else can start until items are orderable and prep is reliable.</p>
          </div>
          <div className="ddr-steps-grid">
            {steps.map((st) => (
              <article className="ddr-step-card" key={st.num}>
                <p className="ddr-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ddr-closing">Promoting a weak storefront harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ddr-page">
        <div className="container">
          <div className="ddr-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>DoorDash services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most merchants need two of these, not eight.</p>
          </div>
          <div className="ddr-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ddr-compare-row${i % 2 === 1 ? " ddr-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ddr-page">
        <div className="container">
          <div className="ddr-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for DoorDash</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="ddr-why-grid">
            {whyUs.map((w) => (
              <article className="ddr-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ddr-page">
        <div className="container">
          <div className="ddr-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>DoorDash results &amp; case studies</h2>
            <p className="lead">Three local merchants with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="ddr-case-grid">
            {cases.map((c) => (
              <article className="ddr-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ddr-case-sub">{c.sub}</p>
                <Image className="ddr-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ddr-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ddr-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ddr-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ddr-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ddr-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ddr-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ddr-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ddr-case-btns">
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
      <section className="section ddr-page">
        <div className="container">
          <div className="ddr-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>DoorDash FAQs</h2>
            <p className="lead">Eight questions that come up in most DoorDash conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ddr-page final-cta-blue ddr-cta">
        <div className="container">
          <h2>Find out what your DoorDash locations are actually capable of</h2>
          <p className="lead">Book a DoorDash audit. We will review onboarding readiness, menu quality, pricing, prep times, ratings and margin by location, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ddr-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a DoorDash audit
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
