import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Talabat Partner Management Agency | MENA Food & Grocery Delivery",
  description: "Talabat partner management for restaurants, grocers and retail brands across MENA: onboarding readiness, menu and catalogue optimization, pricing and promotions, sponsored visibility where eligible, and delivery operations.",
  alternates: { canonical: "https://dazzlecommerce.com/talabat-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/talabat-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Talabat Partner Management Agency | MENA Food & Grocery Delivery",
    description: "Talabat partner management for restaurants, grocers and retail brands across MENA: onboarding readiness, menu and catalogue optimization, pricing and promotions, sponsored visibility where eligible, and delivery operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Talabat Partner Management Agency | MENA Food & Grocery Delivery",
    description: "Talabat partner management for restaurants, grocers and retail brands across MENA: onboarding readiness, menu and catalogue optimization, pricing and promotions, sponsored visibility where eligible, and delivery operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Talabat a marketplace like Amazon or noon?",
    "a": "No. Talabat is an on-demand delivery platform: restaurants, grocers, pharmacies and retail partners list menus or catalogues, customers order for delivery within a local radius, and Talabat typically handles the rider network. It is a local, time-sensitive channel, not a national parcel marketplace."
  },
  {
    "q": "How do Talabat partner fees work?",
    "a": "Partners generally pay a commission on orders placed through the platform, with the rate depending on country, category and the delivery and marketing services included; sponsored visibility and promotions can cost extra. We model commission, delivery economics, discounts and packaging per order with the current partner terms before pricing a menu."
  },
  {
    "q": "Who can sell on Talabat?",
    "a": "Restaurants, cloud kitchens, grocery and convenience stores, pharmacies and selected retail categories, subject to local licensing, food-safety and onboarding requirements in each country. Eligibility is checked market by market — the UAE, Saudi Arabia, Kuwait, Egypt and other MENA markets each have their own rules."
  },
  {
    "q": "Why is our outlet not getting orders?",
    "a": "Usually visibility and conversion basics: incomplete menu photos, prices above the same items elsewhere, long preparation times, a small delivery radius, or ratings dragged down by late and incorrect orders. On a delivery app, the first screen decides most of it."
  },
  {
    "q": "Who handles delivery and refunds?",
    "a": "Talabat riders typically handle delivery where that service is included in your agreement, while you are responsible for preparing the right order on time and packaging it to travel. Refunds and customer compensation follow platform policy, so order accuracy is money."
  },
  {
    "q": "Do we need Arabic menus and content?",
    "a": "In most MENA markets, bilingual Arabic and English menus materially help conversion and reduce order errors. Item names, descriptions and modifiers need to be accurate in both languages, not machine-translated."
  },
  {
    "q": "Who owns the Talabat partner account?",
    "a": "You do, always. The outlet, menu, ratings history and customer relationship sit with your business. We work as your operating partner with the access you grant, and everything stays documented and yours."
  },
  {
    "q": "Can you manage Talabat alongside noon and other channels?",
    "a": "Yes. Menus, prices and promotions need one plan across Talabat, other delivery apps and your own ordering channel so they do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-bag-shopping",
    "value": "+36%",
    "label": "Order conversion"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "4.6",
    "label": "Outlet rating held"
  },
  {
    "icon": "fa-solid fa-clock",
    "value": "-18%",
    "label": "Prep time"
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "value": "-27%",
    "label": "Refund rate"
  }
];

const heroChecks = [
  "Honest model first: Talabat is local on-demand delivery — commission per order, a delivery radius, and preparation time deciding whether you get seen",
  "Menu and catalogue treated as the storefront: photos, bilingual names, modifiers and prices complete before any promotion spend",
  "Operations managed as one system: prep time, order accuracy, packaging and ratings across every outlet and market"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-camera",
    "title": "Menu photos missing or dark",
    "body": "Items listed with no image, or photos that make good food look unappetising at app-thumbnail size."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Arabic menu machine-translated",
    "body": "Item names and modifiers that confuse customers and cause wrong orders."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Prices above other apps",
    "body": "The same dish cheaper on a competing delivery app or your own channel."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Preparation time too long",
    "body": "Slow kitchen times pushing your outlet down the list and stretching delivery promises."
  },
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Delivery radius too small",
    "body": "A tight radius or closed zones quietly capping the customers who can order."
  },
  {
    "icon": "fa-solid fa-bag-shopping",
    "title": "Order accuracy problems",
    "body": "Missing items and wrong modifiers turning into refunds and one-star ratings."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Packaging that does not travel",
    "body": "Food arriving cold, spilled or soggy, however good it left the kitchen."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Ratings slipping unanswered",
    "body": "Negative reviews with no response and no operational fix behind them."
  },
  {
    "icon": "fa-solid fa-percent",
    "title": "Discounts with no margin model",
    "body": "Permanent promotions funding growth that loses money on every order."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No per-order profit view",
    "body": "Commission, discounts and packaging blended so busy outlets look profitable when they are not."
  },
  {
    "icon": "fa-solid fa-moon",
    "title": "Ramadan and peaks unplanned",
    "body": "Iftar demand, Eid and weekend peaks met with normal staffing and stock."
  },
  {
    "icon": "fa-solid fa-clock-rotate-left",
    "title": "Managed in spare moments",
    "body": "Menu updates, prices and availability squeezed around service until errors creep in."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Talabat Partner Management",
    "href": "/ecommerce-management/",
    "body": "Outlet operations, onboarding readiness, menu discipline and the weekly trading rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Menu & Catalog Management",
    "body": "Items, modifiers, bundles, grocery SKUs and availability kept accurate in Arabic and English."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Talabat SEO & Listing Optimization",
    "href": "/ecommerce-seo/",
    "body": "Category, keyword and menu-structure work for how customers search inside the app."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Sponsored Visibility",
    "href": "/ecommerce-ppc/",
    "body": "Offers and sponsored placements where eligible, measured against per-order margin."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Peak Management",
    "body": "Ramadan, Eid, weekends and payday peaks planned with staffing and stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Food and product photography, banners and bundle creative that sell at thumbnail size."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Rate Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Price, photos, prep time and ratings worked as one conversion system."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & MENA Expansion Strategy",
    "href": "/ecommerce-marketing/",
    "body": "Per-order margin by outlet and market, plus expansion planning across MENA."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Search behaviour inside the app by category",
      "Competitor menu and price benchmarking locally",
      "Category and modifier requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Menu Content",
    "items": [
      "Item names clear in Arabic and English",
      "Descriptions with ingredients and portion detail",
      "Modifiers and add-ons structured correctly",
      "Allergen and dietary information where required"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog Structure",
    "items": [
      "Categories ordered the way customers browse",
      "Bundles and meal deals built deliberately",
      "Grocery variants by size and pack completed",
      "Availability and sold-out discipline maintained"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Conversion tracked by item and outlet",
      "Underperforming items repriced or retired",
      "Review themes fed back into menu and operations",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Partner account and outlet management by market",
    "Menu, price and availability synchronisation",
    "Opening hours, radius and zone settings maintained"
  ],
  [
    "Preparation-time and order-accuracy monitoring",
    "Packaging standards checked against delivery reality",
    "Ratings, refunds and customer-issue tracking"
  ],
  [
    "Licensing and food-safety documentation kept current",
    "Performance reporting by outlet, category and item",
    "Ongoing optimization queued weekly by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Category and keyword structure inside the app",
    "Item names matched to how customers search",
    "Menu completeness as a visibility input"
  ],
  [
    "Ratings and review volume as ranking factors",
    "Preparation time and delivery promise effects",
    "Photo coverage across the whole menu"
  ],
  [
    "Price position against nearby competitors",
    "Availability during peak demand windows",
    "Seasonal and Ramadan search demand planned in"
  ]
];

const paidLists: string[][] = [
  [
    "Sponsored placements where your outlet is eligible",
    "Discount and free-delivery mechanics with modelled margin",
    "New-outlet launch support separated from evergreen trading"
  ],
  [
    "Budget split by outlet and market, not one blended pot",
    "Order and conversion data reviewed weekly",
    "Ramadan and Eid bidding planned before the peak"
  ],
  [
    "Promotions measured against per-order profit, not order count",
    "Discount guardrails so offers do not fund a loss",
    "Spend coordinated across delivery apps and your own channel"
  ]
];

const healthLists: string[][] = [
  [
    "Outlet rating, reviews and customer complaints",
    "Menu status — unavailable, flagged or non-compliant items",
    "Preparation time and rider-wait performance"
  ],
  [
    "Refund and missing-item rates with cause analysis",
    "Availability accuracy during peak windows",
    "Price monitoring across competing apps"
  ],
  [
    "Licence, food-safety and labelling compliance by market",
    "Campaign and policy-change awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aus-ind-food.webp",
    "alt": "Rows of kraft coffee bags on a market table",
    "title": "Grocery range"
  },
  {
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Pantry shelves with jars and packaged goods",
    "title": "Pantry catalogue"
  },
  {
    "img": "/images/noon-tile-ramadan.webp",
    "alt": "Ornate lanterns among flowers and greenery",
    "title": "Ramadan creative"
  },
  {
    "img": "/images/noon-tile-arabic.webp",
    "alt": "Wall of glowing ornate lanterns at night",
    "title": "Arabic-first content"
  },
  {
    "img": "/images/dub-journey-delivery.webp",
    "alt": "Courier in red handing a parcel to a customer at her door",
    "title": "Doorstep delivery"
  },
  {
    "img": "/images/dub-commerce-delivery.webp",
    "alt": "White delivery van parked on a residential street",
    "title": "Delivery fleet"
  },
  {
    "img": "/images/cs-verdano-hero.webp",
    "alt": "Shelves stocked with jars and packaged grocery products",
    "title": "Store shelves"
  },
  {
    "img": "/images/can-ind-food.webp",
    "alt": "Pastel pouches arranged in neat rows",
    "title": "Packaged goods"
  }
];

const creativeLists: string[][] = [
  [
    "Food photography that reads clearly at app-thumbnail size",
    "Consistent styling and backgrounds across the menu",
    "Bundle and meal-deal creative",
    "Bilingual Arabic and English text on banners"
  ],
  [
    "Grocery pack shots with size and variant clear",
    "Ramadan and Eid seasonal creative",
    "New-item and limited-time-offer graphics",
    "Short video for hero dishes where the format allows"
  ]
];

const journeyLabels = [
  "App discovery",
  "Menu page",
  "Order & prep",
  "Repeat order"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against nearby competitors on the app",
      "Menu structure aligned to customer intent",
      "Bundles that lift basket without killing margin"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Photo coverage and thumbnail legibility",
      "Bilingual names, descriptions and modifiers",
      "Delivery time and fee framing"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Outlet rating and review quality",
      "Order accuracy and packaging standards",
      "Honest preparation-time promises"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Repeat-order offers that protect margin",
      "New-item communication to past customers",
      "Consistency that earns the next order"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Menu & staffing",
  "Outlet live",
  "Visibility push",
  "Peak demand",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "MENA Trading Calendar",
    "items": [
      "Ramadan, Eid, weekends and payday peaks planned ahead",
      "Iftar and late-night demand patterns mapped",
      "Staffing and stock planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Discount and free-delivery construction with modelled margin",
      "Price monitoring across delivery apps during events",
      "Bundle offers built for family and group orders"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Sponsored visibility scaled for peak windows",
      "Banner and category placement readiness",
      "New-item support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Per-order profit after commission and discounts",
      "Refund-rate quality from campaign orders",
      "Learnings fed into the next peak cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Outlet visibility, menu quality, pricing, prep time, ratings and refunds. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local competitor benchmarking, app search behaviour, plus a per-order margin model with commission, discounts and packaging in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Ramadan, Eid and weekend demand, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix menu, photos, modifiers and packaging before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Offers and sponsored visibility timed to demand, scaled into peaks."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, prep time and refunds monitored weekly, then scaling — more outlets, categories, or the next MENA market."
  }
];

const fitRows = [
  {
    "goal": "Launch on Talabat",
    "fit": "Partner onboarding readiness, menu build and first-outlet trading setup."
  },
  {
    "goal": "Fix a menu that does not convert",
    "fit": "Menu management — photos, bilingual copy, modifiers and pricing."
  },
  {
    "goal": "Improve app visibility",
    "fit": "Category, keyword and rating work inside the app."
  },
  {
    "goal": "Increase orders",
    "fit": "Menu optimization plus prep time plus promotions, in that order."
  },
  {
    "goal": "Grow grocery or retail sales",
    "fit": "Catalogue structure, availability discipline and basket-building bundles."
  },
  {
    "goal": "Protect the outlet rating",
    "fit": "Order accuracy, packaging standards and refund-cause fixes."
  },
  {
    "goal": "Prepare for Ramadan",
    "fit": "Staffing, stock, menu and promotions planned ahead of the peak."
  },
  {
    "goal": "Expand across MENA",
    "fit": "Market-by-market rollout reusing menu, pricing and operations."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-motorcycle",
    "title": "Delivery-Native Focus",
    "body": "Prep time, radius and packaging decide visibility, and we manage them as trading inputs."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Model",
    "body": "Commission per order and local radius economics explained before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Bilingual Menus",
    "body": "Arabic and English content written properly, not machine-translated."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Refunds, accuracy and reviews monitored weekly, because ratings gate orders."
  },
  {
    "icon": "fa-solid fa-moon",
    "title": "Ramadan Calendar Discipline",
    "body": "Iftar, Eid and weekend peaks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Per-order profit by outlet drives decisions, not order count alone."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Margin after commission, discounts and packaging — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Talabat alongside other delivery apps and your own ordering, with price in harmony."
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
    "name": "Sahara Kitchen Group",
    "sub": "Talabat — restaurant group, UAE",
    "img": "/images/dub-ind-food.webp",
    "alt": "Rows of kraft pouches with colourful labels on a green surface",
    "gallery": "Sahara menu photography",
    "challenge": "Good food, weak app presence: half the menu without photos, Arabic names machine-translated, and prep times pushing outlets down the list.",
    "services": "Partner management, menu rebuild and promotions.",
    "strategy": "Reshoot the menu, rewrite bilingual content, and reset prep-time promises the kitchens could keep.",
    "result": "Order conversion and rating up across outlets, with refunds down.",
    "metrics": [
      {
        "value": "+36%",
        "label": "Order conversion"
      },
      {
        "value": "4.6",
        "label": "Outlet rating"
      },
      {
        "value": "-27%",
        "label": "Refund rate"
      }
    ]
  },
  {
    "name": "Verdano Pantry",
    "sub": "Talabat — grocery & pantry",
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Pantry shelves with jars and packaged goods",
    "gallery": "Verdano catalogue content",
    "challenge": "Grocery catalogue with missing variants and poor availability, so baskets were abandoned mid-shop.",
    "services": "Catalog operations, availability discipline and analytics.",
    "strategy": "Rebuild categories the way customers browse, complete pack variants, and sync availability with store stock.",
    "result": "Basket size and repeat orders up on the same range.",
    "metrics": [
      {
        "value": "+23%",
        "label": "Basket size"
      },
      {
        "value": "+31%",
        "label": "Repeat orders"
      },
      {
        "value": "97%",
        "label": "Availability"
      }
    ]
  },
  {
    "name": "Layl Desserts",
    "sub": "Talabat — desserts & bakery",
    "img": "/images/noon-case-nutriblend.webp",
    "alt": "Glowing lantern and string lights against a dark background",
    "gallery": "Layl Ramadan creative",
    "challenge": "Ramadan demand met with normal staffing and no seasonal menu, so peak orders were lost or refunded.",
    "services": "Campaigns, menu and peak operations.",
    "strategy": "Ramadan menu and bundles planned a month out, staffing matched to Iftar demand, and visibility timed to the peak.",
    "result": "Peak-season orders up year on year with rating held.",
    "metrics": [
      {
        "value": "+44%",
        "label": "Ramadan orders"
      },
      {
        "value": "64%",
        "label": "Orders in peaks"
      },
      {
        "value": "-18%",
        "label": "Prep time"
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
    <div className="tlb-card-head">
      <span className="tlb-tile tlb-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="tlb-list-card">
      <div className="tlb-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TalabatSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero tlb-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Talabat Partner Management</Pill>
              <h1>Talabat Partner Management for Restaurants & Grocers</h1>
              <p className="lead">Talabat is MENA's on-demand delivery platform, not a conventional marketplace: restaurants, grocers and retail partners win orders inside a local radius, where menu quality, preparation time, ratings and price decide who gets chosen. We run Talabat outlets like a business, with those local economics worked deliberately.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row tlb-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Talabat audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="tlb-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/noon-hero.webp"
                  alt="Dubai skyline with the Burj Khalifa above a highway interchange"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="tlb-hero-stats">
                {heroStats.map((s) => (
                  <div className="tlb-hero-stat" key={s.label}>
                    <span className="tlb-hero-stat-icon">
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
      <section className="section tlb-page">
        <div className="container">
          <div className="tlb-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Talabat partner challenges we solve</h2>
            <p className="lead">Talabat rewards complete menus, fast preparation and accurate orders. Most underperforming outlets lose on photos, prep time and ratings long before the food is the problem.</p>
          </div>
          <div className="tlb-prob-grid">
            {problems.map((pr) => (
              <article className="tlb-prob-card" key={pr.title}>
                <span className="tlb-tile tlb-tile-orange tlb-tile-lg">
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
      <section className="section section-soft tlb-page">
        <div className="container">
          <div className="tlb-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Talabat services</h2>
            <p className="lead">Eight services covering the whole partner operation. On Talabat, menu quality and preparation time gate everything else, so that is where the work starts.</p>
          </div>
          <div className="tlb-services-grid">
            {services.map((sv) => (
              <article className="tlb-service-card" key={sv.num}>
                <p className="tlb-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="tlb-closing">Selling elsewhere in MENA too? See <Link href="/noon-seller-management/">noon</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft tlb-page">
        <div className="container">
          <div className="tlb-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Preparation time and order accuracy are the two things that most often hold a Talabat outlet back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="tlb-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Talabat.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section tlb-page">
        <div className="container">
          <div className="tlb-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Menu work is unusually front-loaded, because an item sells on its photo, bilingual name and modifiers at thumbnail size.</p>
          </div>
          <div className="tlb-ops-grid">
            {catalogCards.map((c) => (
              <article className="tlb-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tlb-closing">On the last few menus we audited, half the items had no photo and the Arabic names were machine-translated. Fixing both is usually free conversion and fewer refunds.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft tlb-page">
        <div className="container">
          <div className="tlb-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Talabat search & organic visibility</h2>
            <p className="lead">Talabat discovery mixes app search, category browsing, ratings and delivery promise. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="tlb-closing">In-app search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  tlb-page">
        <div className="container">
          <div className="tlb-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Talabat advertising & paid growth</h2>
            <p className="lead">Paid levers on Talabat are discounts, free-delivery offers and sponsored visibility where eligible. Timing them to demand peaks matters more than raw spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="tlb-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft tlb-page">
        <div className="container">
          <div className="tlb-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Photography is the menu customers actually read. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="tlb-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="tlb-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="tlb-bullets-card">
            <div className="tlb-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="tlb-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section tlb-page tlb-navy">
        <div className="container">
          <div className="tlb-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Talabat, prep time, accuracy and ratings do much of the selling.</p>
          </div>
          <div className="tlb-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="tlb-journey-item">
                <h4 className="tlb-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tlb-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tlb-conv-grid">
            {conversionCards.map((c) => (
              <article className="tlb-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list tlb-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="tlb-closing tlb-closing-navy">An outlet with slow prep times quietly caps its own visibility no matter how good the food is. Fixing operations is often worth more than discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  tlb-page">
        <div className="container">
          <div className="tlb-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, prep time and refund rates affect customer trust and app standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section tlb-page">
        <div className="container">
          <div className="tlb-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The MENA calendar concentrates around Ramadan, Eid, weekends and payday. Planning menu, staffing and offers around them decides a large share of the year.</p>
          </div>
          <div className="tlb-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="tlb-timeline-item">
                <h4 className="tlb-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tlb-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tlb-ops-grid">
            {campaignCards.map((c) => (
              <article className="tlb-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tlb-closing">Peak moments are won on menu and staffing preparation, not last-minute discounts. Treating Ramadan as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft tlb-page">
        <div className="container">
          <div className="tlb-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Talabat growth process</h2>
            <p className="lead">Six steps. Menu quality and outlet operations sit at the front, because nothing else can start until orders are accurate and on time.</p>
          </div>
          <div className="tlb-steps-grid">
            {steps.map((st) => (
              <article className="tlb-step-card" key={st.num}>
                <p className="tlb-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="tlb-closing">Discounting a broken menu is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section tlb-page">
        <div className="container">
          <div className="tlb-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Talabat services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most partners need two of these, not eight.</p>
          </div>
          <div className="tlb-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`tlb-compare-row${i % 2 === 1 ? " tlb-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft tlb-page">
        <div className="container">
          <div className="tlb-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Talabat</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="tlb-why-grid">
            {whyUs.map((w) => (
              <article className="tlb-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section tlb-page">
        <div className="container">
          <div className="tlb-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Talabat results & case studies</h2>
            <p className="lead">Three Talabat partners with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="tlb-case-grid">
            {cases.map((c) => (
              <article className="tlb-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="tlb-case-sub">{c.sub}</p>
                <Image className="tlb-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="tlb-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="tlb-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="tlb-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="tlb-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="tlb-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="tlb-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="tlb-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row tlb-case-btns">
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
      <section className="section tlb-page">
        <div className="container">
          <div className="tlb-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Talabat FAQs</h2>
            <p className="lead">Eight questions that come up in most Talabat conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section tlb-page final-cta-blue tlb-cta">
        <div className="container">
          <h2>Find out what your Talabat outlet is actually capable of</h2>
          <p className="lead">Book a Talabat audit. We will review outlet visibility, menu quality, pricing, preparation time, ratings and refunds, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row tlb-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Talabat audit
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
