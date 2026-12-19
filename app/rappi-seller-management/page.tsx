import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Rappi Partner Management | LatAm Delivery Agency",
  description: "Rappi partner management across Latin America for restaurants, grocery and retail: per-country entity and language, menu and catalogue, radius, peak operations and ratings.",
  alternates: { canonical: "https://dazzlecommerce.com/rappi-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/rappi-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Rappi Partner Management | LatAm Delivery Agency",
    description: "Rappi partner management across Latin America for restaurants, grocery and retail: per-country entity and language, menu and catalogue, radius, peak operations and ratings.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rappi Partner Management | LatAm Delivery Agency",
    description: "Rappi partner management across Latin America for restaurants, grocery and retail: per-country entity and language, menu and catalogue, radius, peak operations and ratings.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can one Rappi account cover Latin America?",
    "a": "No in any useful sense. Partners operate through local entities, premises, currencies and licensing in each country and city. We plan market by market."
  },
  {
    "q": "Is Rappi only for restaurants?",
    "a": "No. Grocery, pharmacy, drinks, flowers, pet and local retail sit in the same superapp, but each vertical has its own approval, operations and regulated-goods rules."
  },
  {
    "q": "What do we need to become a partner?",
    "a": "Typically a local entity and tax registration, physical premises, sanitary or municipal licensing, local banking and Rappi approval for the city and vertical. We verify current terms first."
  },
  {
    "q": "How do fees generally work?",
    "a": "Commission and delivery or payment charges vary by country, vertical and agreement, plus promotions you fund. We model each market separately rather than quoting a regional average."
  },
  {
    "q": "Who delivers the order?",
    "a": "Usually Rappi's courier network, with partner arrangements where the agreement allows. Either way, your prep or picking time is the part you control."
  },
  {
    "q": "Spanish or Portuguese?",
    "a": "Whatever the city speaks — and local Spanish at that. Menus, ingredients, pack sizes and review replies must read native."
  },
  {
    "q": "Why do ratings matter more than ads?",
    "a": "Because the app rewards fast, accurate, well-rated partners with visibility. Sponsored placement on a slow kitchen buys disappointed customers faster."
  },
  {
    "q": "Can you manage several countries for us?",
    "a": "Yes, as a portfolio of local operations with shared standards and separate compliance, pricing and calendars — never as one blended account."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-mobile-screen",
    "value": "Superapp",
    "label": "Food to retail"
  },
  {
    "icon": "fa-solid fa-map-location-dot",
    "value": "City by city",
    "label": "No regional shortcut"
  },
  {
    "icon": "fa-solid fa-clock",
    "value": "Minutes",
    "label": "Prep and picking"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Ratings",
    "label": "Visibility earned daily"
  }
];

const heroChecks = [
  "Merchant and partner model per country: local entity, tax registration, premises and licensing in each market — not one regional shortcut",
  "Spanish or Portuguese as the city requires, menus and catalogues built for a phone, a radius and a customer deciding in minutes",
  "Operations-heavy by nature: prep and picking time, stock accuracy, peak staffing, cancellations and ratings decide visibility"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-earth-americas",
    "title": "One account for a continent",
    "body": "A regional plan drawn on a map, where entity, tax and language reset at every border."
  },
  {
    "icon": "fa-solid fa-door-closed",
    "title": "A web shop in a delivery app",
    "body": "National catalogue thinking where only a radius and minutes matter."
  },
  {
    "icon": "fa-solid fa-id-card",
    "title": "No local entity or premises",
    "body": "Marketing before a kitchen or store may legally operate in that city."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Spanish treated as one language",
    "body": "Colombian copy served to Mexico City, Portuguese forgotten in Brazil."
  },
  {
    "icon": "fa-solid fa-utensils",
    "title": "Menus nobody can decide from",
    "body": "Endless similar items, no combos, portions or best-seller logic."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Prep times that lie at peak",
    "body": "Friday-night promises written on a quiet Tuesday."
  },
  {
    "icon": "fa-solid fa-ban",
    "title": "Stock-outs and cancellations",
    "body": "Grocery shelves and app catalogue disagreeing in public."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Packaging that fails the motorbike",
    "body": "Food and retail orders arriving as evidence against you."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Coupons without country margin maths",
    "body": "Commission, currency, discount and delivery never modelled per market."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Ratings drifting city by city",
    "body": "One weak location quietly dragging the brand's visibility."
  },
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Radius wider than quality",
    "body": "Orders accepted where nothing arrives worth rating well."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Reviews unanswered in two languages",
    "body": "Complaints ignored in Spanish and Portuguese alike."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Rappi Partner & Eligibility Management",
    "body": "Eligibility first: a local entity and tax registration in each country, physical kitchen or store premises, municipal and sanitary licensing, local banking and Rappi partner approval by city and vertical, then the daily rhythm of hours, availability and standards.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Menu, Catalogue & Availability Management",
    "body": "Spanish or Portuguese menus and catalogues for restaurants and dark kitchens, grocery and markets, pharmacy, drinks, flowers, pet and local retail partners — items, portions, pack sizes, combos and availability a customer can decide from in minutes."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Rappi Search & App Discovery",
    "body": "Discovery built on local Spanish or Portuguese dish, product and neighbourhood terms — Colombian, Mexican and Peruvian usage are not interchangeable, and on the speed and ratings the app rewards.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Coupons, Campaigns & Paid Visibility",
    "body": "Sponsored placement, banners, coupons and campaign mechanics inside the app where offered — funded only where commission, cost and margin survive the discount.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak, Payday & Seasonal Operations",
    "body": "Staffing, stock and hours timed to weekend and payday peaks, football nights, Día de la Madre, Amor y Amistad and local equivalents, Black Friday moments and Navidad, not to a quiet-week rota."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Food & Product Photography",
    "body": "Photographs of what actually arrives, portion and packaging included — appetite and trust in one frame.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Basket, Prep-Time & Rating Conversion",
    "body": "Combos, minimums, honest prep or picking times and review recovery that turn views into repeat orders.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & City Choice",
    "body": "Orders, cancellations, ratings and margin by location and city, with an honest view of where a radius is worth opening at all.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Neighbourhood demand, competitors and price points across Bogotá, Mexico City, Lima, Santiago, Buenos Aires, São Paulo and the cities your premises actually serve",
      "Spanish or Portuguese dish and product terms customers actually search",
      "Rules mapping: local food-safety and sanitary licensing, allergen and ingredient honesty, and regulated-goods rules for pharmacy and alcohol in each country"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Menu & Catalogue Content",
    "items": [
      "Items in Spanish or Portuguese with ingredients, portions, pack sizes and allergen honesty",
      "Combos and best sellers where a hurried customer looks first",
      "Modifiers and options that help rather than stall the order",
      "Preparation or picking times the operation can truly hit"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Range Structure",
    "items": [
      "A menu or range short enough to execute at peak",
      "Core items protected; slow lines cut without sentiment",
      "Availability that matches the kitchen or the shelf",
      "Hours and radius set by quality, not ambition"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Views, orders, cancellations and ratings tracked by item and hour",
      "Stock-outs and late orders reviewed weekly, by cause",
      "Photos and prices tested on best sellers first",
      "Reviews in the local language fed back into operations"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Partner management — eligibility, licensing and standards in each Rappi country you enter",
    "Hours, availability, radius and holiday settings kept current",
    "Pricing in local currency (COP, MXN, PEN, CLP, ARS, BRL and others by country) with commission and cost in view"
  ],
  [
    "Prep or picking routines and peak staffing plans",
    "Stock-out, substitution and cancellation handling",
    "Packaging standards checked against what arrives"
  ],
  [
    "Coupon and campaign spend controlled by location",
    "Ratings and reviews answered in the local language",
    "Exceptions — late, cold, cancelled, flagged — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Spanish or Portuguese search terms, cuisines, products and neighbourhood words",
    "Best sellers and combos named the way customers look",
    "Category, filter and dietary or product attributes complete"
  ],
  [
    "First photograph that earns the tap honestly",
    "Speed, accuracy and ratings — the ranking you operate, not write",
    "Open and stocked at the hours demand exists"
  ],
  [
    "Competitors tracked radius by radius",
    "Seasonal items added before the peak, removed after",
    "No keyword stuffing, fake photos or borrowed menus"
  ]
];

const paidLists: string[][] = [
  [
    "Coupons reserved for orders whose margin can carry them",
    "Free-delivery and campaign mechanics tested by location",
    "Sponsored placement only on an operation that can cope"
  ],
  [
    "Campaigns around weekend and payday peaks, football nights, Día de la Madre, Amor y Amistad and local equivalents, Black Friday moments and Navidad",
    "Radius and hours chosen before budget",
    "Creative refreshed when the menu or season changes"
  ],
  [
    "Fees in the model: vertical and country dependent commission, delivery and payment charges, and promotional or coupon costs where you opt in",
    "Budget split by city and location, never blended",
    "Measured on repeat orders and margin, not taps"
  ]
];

const healthLists: string[][] = [
  [
    "Late, cancelled and inaccurate orders monitored daily",
    "Ratings and review themes tracked by location",
    "Stock-outs and closed-at-peak incidents logged"
  ],
  [
    "Refunds and complaints by cause, with operational fixes",
    "Packaging and temperature checks before handover",
    "Courier handover routines that do not waste minutes"
  ],
  [
    "Compliance: each country's tax, invoicing and withholding rules — Colombian, Mexican, Peruvian, Chilean, Argentine or Brazilian as applicable",
    "Food safety and licensing: local food-safety and sanitary licensing, allergen and ingredient honesty, and regulated-goods rules for pharmacy and alcohol in each country",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fdb-subscription.webp",
    "alt": "A gourmet box packed with pastries, fruit and chocolate",
    "title": "Food and bakery"
  },
  {
    "img": "/images/fdb-insight-cro.webp",
    "alt": "A table covered with fresh vegetables",
    "title": "Fresh grocery"
  },
  {
    "img": "/images/cs-verdano-hero.webp",
    "alt": "Packaged food products displayed on a retail shelf",
    "title": "Market shelves"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Pharmacy and beauty"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "A case filled with cables and electronic accessories",
    "title": "Local retail"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Folded shirt, wallet, glasses and accessories arranged as a flat lay",
    "title": "Retail detail"
  },
  {
    "img": "/images/can-ind-health.webp",
    "alt": "A row of supplement and vitamin bottles on a shelf",
    "title": "Health and care"
  },
  {
    "img": "/images/fdb-hero.webp",
    "alt": "Bags of roasted coffee lined up on a shelf",
    "title": "Coffee and drinks"
  }
];

const creativeLists: string[][] = [
  [
    "The actual dish or product, portion honest",
    "Best sellers photographed first and best",
    "Packaging shown as it arrives",
    "Combos photographed as a meal, not a list"
  ],
  [
    "Colour and size kept truthful",
    "Grocery and retail pack sizes readable at phone size",
    "Seasonal items shot before the peak",
    "No stock food passed off as your kitchen's"
  ]
];

const journeyLabels = [
  "App search",
  "Menu or catalogue",
  "Prep or picking",
  "Courier and rating"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Prices in local currency (COP, MXN, PEN, CLP, ARS, BRL and others by country) against the radius, fees included",
      "Combos and minimums that build a basket",
      "Discounts planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Photos that create appetite or confidence",
      "Portions, ingredients and pack sizes up front",
      "Availability and hours always true"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings earned by speed and accuracy",
      "Allergen and ingredient honesty",
      "Packaging that survives the journey"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Reviews answered in the local language",
      "Regulars recognised with sensible offers",
      "Weak locations fixed or closed, not hidden"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Eligibility & licensing",
  "Menu ready",
  "Peak launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Local Calendar",
    "items": [
      "Weekend and payday peaks, football nights, Día de la Madre, Amor y Amistad and local equivalents, Black Friday moments and Navidad",
      "Staffing, stock and packaging ready before demand",
      "Hours extended where the peak justifies it"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Combos and bundles with margin maths",
      "Coupons capped by location and hour",
      "No discounting a kitchen already at capacity"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Radius Traffic",
    "items": [
      "Visibility by radius across Bogotá, Mexico City, Lima, Santiago, Buenos Aires, São Paulo and the cities your premises actually serve",
      "Seasonal items and photos refreshed",
      "Sponsored placement only where operations cope"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Margin after commission, discount, packaging and waste",
      "Ratings and cancellations by location",
      "Learnings staffed into the next peak"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Eligibility, premises, licensing, radius, fees and operations in each Rappi country you enter. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Neighbourhood demand and competitor prices, plus a margin model with commission, packaging, waste, discounts and cancellations in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month local calendar, with city and location choice decided by what you can serve well."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Spanish or Portuguese menu or catalogue, photography and peak routines fixed before any coupon is funded."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal timing and selective in-app visibility, inside platform and licensing rules."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Speed, cancellations and ratings monitored weekly, then more locations or cities only where the model works."
  }
];

const fitRows = [
  {
    "goal": "Find out if you may operate here",
    "fit": "Eligibility review first: a local entity and tax registration in each country, physical kitchen or store premises, municipal and sanitary licensing, local banking and Rappi partner approval by city and vertical. Rappi is a local delivery superapp, not a cross-border product marketplace — without premises and a radius in a city there is nothing to manage, and partner approval is Rappi's decision in each country."
  },
  {
    "goal": "Open a location properly",
    "fit": "Licensing, menu or catalogue, radius, hours and peak routines set before launch."
  },
  {
    "goal": "Fix ratings and cancellations",
    "fit": "Prep or picking honesty, stock accuracy and packaging — the causes, not the symptoms."
  },
  {
    "goal": "Price for the radius",
    "fit": "Evidence from Bogotá, Mexico City, Lima, Santiago, Buenos Aires, São Paulo and the cities your premises actually serve, in local currency (COP, MXN, PEN, CLP, ARS, BRL and others by country), fees included."
  },
  {
    "goal": "Win a peak",
    "fit": "Staffed and stocked for weekend and payday peaks, football nights, Día de la Madre, Amor y Amistad and local equivalents, Black Friday moments and Navidad."
  },
  {
    "goal": "Grow baskets, not just orders",
    "fit": "Combos, minimums and core-range availability that raise order value lawfully."
  },
  {
    "goal": "Stay licensed and safe",
    "fit": "Local food-safety and sanitary licensing, allergen and ingredient honesty, and regulated-goods rules for pharmacy and alcohol in each country, plus each country's tax, invoicing and withholding rules — Colombian, Mexican, Peruvian, Chilean, Argentine or Brazilian as applicable."
  },
  {
    "goal": "Choose the right cities",
    "fit": "Radii opened where premises and demand meet, and refused where they do not."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Operations-First Thinking",
    "body": "We run Rappi as local delivery operations, not as a pretend web shop."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Model",
    "body": "Rappi is a local delivery superapp, not a cross-border product marketplace — without premises and a radius in a city there is nothing to manage, and partner approval is Rappi's decision in each country — we say so first."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Menu Discipline",
    "body": "Portions, availability and prep times treated as the product, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Late, cold, cancelled and flagged orders monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Paydays, football and holidays staffed while rotas can still change."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Orders, repeats and ratings drive decisions, not impressions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Margin after commission, discounts and waste — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Delivery apps, marketplaces and your own store, each used for what it is good at."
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
    "name": "Restaurant group",
    "sub": "Rappi — Bogotá and Medellín",
    "img": "/images/daraz-case-kitchenary.webp",
    "alt": "A frying pan photographed flat lay with tomatoes",
    "gallery": "Two cities, two operations",
    "challenge": "One menu and one prep promise copied across locations with different kitchens.",
    "services": "Per-location menus in Colombian Spanish, prep-time honesty and peak staffing.",
    "strategy": "Best sellers protected, radius set by quality, reviews answered daily.",
    "result": "Steadier ratings in both cities.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Prep"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      },
      {
        "value": "More",
        "label": "Repeats"
      }
    ]
  },
  {
    "name": "Grocery partner",
    "sub": "Rappi — market vertical",
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Shelves of jars and pouches of pantry foods in a shop",
    "gallery": "The shelf must match the app",
    "challenge": "Cancellations from stock the catalogue promised and the store lacked.",
    "services": "Catalogue clean-up, picking routine and core-basket discipline.",
    "strategy": "Accurate availability, sensible substitutions and payday peaks staffed.",
    "result": "Fewer cancellations and bigger baskets.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Cancellations"
      },
      {
        "value": "Bigger",
        "label": "Baskets"
      },
      {
        "value": "Calmer",
        "label": "Peaks"
      }
    ]
  },
  {
    "name": "Retail chain, second country",
    "sub": "Rappi — expansion market",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "gallery": "Expansion without shortcuts",
    "challenge": "A working home-market playbook assumed to transfer across a border.",
    "services": "Local entity and licensing gate, native-language catalogue and country margin model.",
    "strategy": "Standards shared, compliance and pricing rebuilt locally.",
    "result": "A launch that stayed lawful and rated well.",
    "metrics": [
      {
        "value": "Lawful",
        "label": "Launch"
      },
      {
        "value": "Native",
        "label": "Catalogue"
      },
      {
        "value": "Protected",
        "label": "Margin"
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
    <div className="rap-card-head">
      <span className="rap-tile rap-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="rap-list-card">
      <div className="rap-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function RappiSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero rap-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Rappi Partner Management</Pill>
              <h1>Rappi Partner Management for Latin America's Superapp</h1>
              <p className="lead">Rappi sells dinner, groceries, pharmacy, flowers and a phone charger in one app — but it does so city by city, country by country, through local partners who can actually prepare, pick and hand over an order in minutes. There is no single Latin American Rappi account that makes a Bogotá kitchen relevant in Mexico City. Entity, language, currency, licensing and operations reset at every border. We manage Rappi as a portfolio of local delivery businesses inside a superapp, and we start by asking which cities you can genuinely serve.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row rap-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Rappi audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="rap-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ind-journey-deliver.webp"
                  alt="A courier handing parcels to a customer at her front door"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="rap-hero-stats">
                {heroStats.map((s) => (
                  <div className="rap-hero-stat" key={s.label}>
                    <span className="rap-hero-stat-icon">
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
      <section className="section rap-page">
        <div className="container">
          <div className="rap-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Rappi partner challenges we solve</h2>
            <p className="lead">Most struggling partners here have an operations problem dressed up as a marketing one. A customer deciding dinner or groceries on a phone will forgive a short menu; they will not forgive late, cold or cancelled.</p>
          </div>
          <div className="rap-prob-grid">
            {problems.map((pr) => (
              <article className="rap-prob-card" key={pr.title}>
                <span className="rap-tile rap-tile-orange rap-tile-lg">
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
      <section className="section section-soft rap-page">
        <div className="container">
          <div className="rap-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Rappi services</h2>
            <p className="lead">Eight services in the order this channel judges you: eligibility and licensing, a menu or catalogue that can be executed, then discovery, selective promotion and ratings.</p>
          </div>
          <div className="rap-services-grid">
            {services.map((sv) => (
              <article className="rap-service-card" key={sv.num}>
                <p className="rap-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="rap-closing">Selling through other marketplaces, delivery apps and your own store too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft rap-page">
        <div className="container">
          <div className="rap-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Local delivery partner management</h2>
            <p className="lead">Daily operations inside Rappi — hours, availability, prep or picking, packaging and no improvising when Friday night arrives.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="rap-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a delivery-operations gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section rap-page">
        <div className="container">
          <div className="rap-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Menu, catalogue and availability optimization</h2>
            <p className="lead">Portions, ingredients, pack sizes, availability and honest times are the listing. In delivery, missing detail is not a conversion leak; it is the cancellation, scheduled.</p>
          </div>
          <div className="rap-ops-grid">
            {catalogCards.map((c) => (
              <article className="rap-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="rap-closing">On many menus we review, the real prep time lives only in the kitchen's head. Putting the truth in the Spanish or Portuguese menu is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft rap-page">
        <div className="container">
          <div className="rap-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Rappi search and app visibility</h2>
            <p className="lead">Discovery is Spanish or Portuguese search, categories, filters, distance, speed and ratings. Words help; operations rank.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="rap-closing">Delivery-app search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  rap-page">
        <div className="container">
          <div className="rap-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Rappi coupons and paid visibility</h2>
            <p className="lead">Paid visibility here means coupons, campaigns and sponsored placement, not a media plan. Speed and ratings usually beat spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="rap-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, restraint is the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft rap-page">
        <div className="container">
          <div className="rap-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Food, product and packaging photography</h2>
            <p className="lead">Photographs must show what actually arrives. Eight asset types below — illustrative pool photography, not platform screenshots or your kitchen — in the order they usually matter.</p>
          </div>
          <div className="rap-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="rap-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="rap-bullets-card">
            <div className="rap-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="rap-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section rap-page rap-navy">
        <div className="container">
          <div className="rap-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from tap to repeat order</h2>
            <p className="lead">You do not control the app, so conversion is upstream: the right radius, an honest menu, fast preparation and food or goods that arrive as promised.</p>
          </div>
          <div className="rap-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="rap-journey-item">
                <h4 className="rap-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right rap-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="rap-conv-grid">
            {conversionCards.map((c) => (
              <article className="rap-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list rap-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="rap-closing rap-closing-navy">A shorter menu executed brilliantly at peak is worth more than forty items and a 3-star Friday. Speed and accuracy quietly out-earn coupons.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  rap-page">
        <div className="container">
          <div className="rap-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Performance
            </Pill>
            <h2>Operations, ratings and partner performance</h2>
            <p className="lead">The monitoring layer. Cancellations, lateness and ratings affect visibility far more than impression counts.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section rap-page">
        <div className="container">
          <div className="rap-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Peaks, paydays and local seasons</h2>
            <p className="lead">The calendar runs on weekend and payday peaks, football nights, Día de la Madre, Amor y Amistad and local equivalents, Black Friday moments and Navidad — planned with staffing, stock and packaging ready.</p>
          </div>
          <div className="rap-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="rap-timeline-item">
                <h4 className="rap-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right rap-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="rap-ops-grid">
            {campaignCards.map((c) => (
              <article className="rap-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="rap-closing">Delivery peaks are won on rotas and stock decided days earlier, not on coupons bought during the rush.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft rap-page">
        <div className="container">
          <div className="rap-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Rappi growth process</h2>
            <p className="lead">Six steps, with eligibility and licensing deliberately first. Photographing a menu you may not legally serve is money spent in the wrong order.</p>
          </div>
          <div className="rap-steps-grid">
            {steps.map((st) => (
              <article className="rap-step-card" key={st.num}>
                <p className="rap-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="rap-closing">Discounting a slow or unlicensed operation only disappoints customers faster. Eligibility and operations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section rap-page">
        <div className="container">
          <div className="rap-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Rappi services by business goal</h2>
            <p className="lead">Start from the outcome: a lawful launch, repaired ratings, or a peak that does not break the kitchen.</p>
          </div>
          <div className="rap-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`rap-compare-row${i % 2 === 1 ? " rap-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft rap-page">
        <div className="container">
          <div className="rap-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Rappi</h2>
            <p className="lead">Eight reasons you can check. Ask us which cities we would refuse to open on Rappi, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="rap-why-grid">
            {whyUs.map((w) => (
              <article className="rap-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section rap-page">
        <div className="container">
          <div className="rap-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Rappi results and case studies</h2>
            <p className="lead">Three illustrative engagement patterns for restaurants and dark kitchens, grocery and markets, pharmacy, drinks, flowers, pet and local retail partners — directional outcomes only, never guaranteed orders, ratings or approval. Full write-ups on the case studies page.</p>
          </div>
          <div className="rap-case-grid">
            {cases.map((c) => (
              <article className="rap-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="rap-case-sub">{c.sub}</p>
                <Image className="rap-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="rap-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="rap-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="rap-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="rap-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="rap-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="rap-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="rap-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row rap-case-btns">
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
      <section className="section rap-page">
        <div className="container">
          <div className="rap-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Rappi FAQs</h2>
            <p className="lead">Eight questions that come up in most Rappi conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section rap-page final-cta-blue rap-cta">
        <div className="container">
          <h2>Win Rappi city by city, not on a map</h2>
          <p className="lead">Book a Rappi audit. We will review which countries and cities you can genuinely serve, local entity and licensing, language, menu or catalogue, prep and picking, radius, fees by market and ratings, and tell you where Rappi fits and where it does not — whether or not you hire us.</p>
          <div className="btn-row rap-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Rappi audit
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
