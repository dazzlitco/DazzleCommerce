import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "iFood Partner Management | Brazil Delivery Agency",
  description: "iFood partner management in Brazil for restaurants, grocery and retail: menu and catalogue in Portuguese, CNPJ and food-safety readiness, delivery radius, peak operations and ratings.",
  alternates: { canonical: "https://dazzlecommerce.com/ifood-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ifood-seller-management/",
    siteName: "Dazzle Commerce",
    title: "iFood Partner Management | Brazil Delivery Agency",
    description: "iFood partner management in Brazil for restaurants, grocery and retail: menu and catalogue in Portuguese, CNPJ and food-safety readiness, delivery radius, peak operations and ratings.",
  },
  twitter: {
    card: "summary_large_image",
    title: "iFood Partner Management | Brazil Delivery Agency",
    description: "iFood partner management in Brazil for restaurants, grocery and retail: menu and catalogue in Portuguese, CNPJ and food-safety readiness, delivery radius, peak operations and ratings.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is iFood a marketplace for shipping products nationally?",
    "a": "No. It is local delivery for restaurants, grocery, pharmacy and retail partners. If you have no kitchen or store and no radius, this is the wrong channel and we will say so."
  },
  {
    "q": "What do we need to become a partner?",
    "a": "Typically a Brazilian CNPJ, physical premises, municipal and sanitary licensing, banking and iFood approval for your segment and city. We verify current requirements first."
  },
  {
    "q": "How do fees generally work?",
    "a": "Commission and charges depend on the plan — marketplace, delivery and payment elements differ — plus any coupons or campaigns you fund. We model your actual plan against food or product cost."
  },
  {
    "q": "Who delivers, iFood or us?",
    "a": "That depends on the plan and city: iFood's courier network or your own delivery. The choice changes radius, fees, control and who the customer blames."
  },
  {
    "q": "Why does preparation time matter so much?",
    "a": "Because ranking, conversion and ratings all punish slow and inaccurate partners. Honest prep times and peak staffing out-earn coupons."
  },
  {
    "q": "Must everything be in Portuguese?",
    "a": "Yes. Menus, ingredients, portions, allergen notes and review replies in natural Brazilian Portuguese."
  },
  {
    "q": "Can grocery and retail partners sell too?",
    "a": "Yes, in the segments and cities iFood operates — markets, pharmacy, pet, drinks and local retail — with stock accuracy and picking speed as the discipline."
  },
  {
    "q": "What about food safety?",
    "a": "ANVISA and municipal sanitary rules, licensing, storage, temperature and allergen honesty are operating requirements, not paperwork. Local advisers confirm your city's rules."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-utensils",
    "value": "Delivery",
    "label": "Restaurants first"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Radius",
    "label": "Near beats famous"
  },
  {
    "icon": "fa-solid fa-clock",
    "value": "Minutes",
    "label": "Prep time is ranking"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Ratings",
    "label": "Memory of every order"
  }
];

const heroChecks = [
  "Merchant and partner model, not general eCommerce: a Brazilian CNPJ, a real kitchen or store, food-safety readiness and a delivery radius come before marketing",
  "Portuguese menus and catalogues built for a phone, a hungry customer and a two-minute decision — photos, portions, combos and honest preparation times",
  "Peak operations are the product: Friday night staffing, stock-outs, cancellations and ratings managed like revenue, because they are"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "A web shop pasted into a delivery app",
    "body": "National catalogue thinking where only a radius and a hungry customer exist."
  },
  {
    "icon": "fa-solid fa-id-card",
    "title": "No CNPJ, no licensed kitchen",
    "body": "Marketing planned before the business may legally cook or sell."
  },
  {
    "icon": "fa-solid fa-utensils",
    "title": "A menu written for the owner",
    "body": "Forty similar items, no combos, no portions, no reason to choose quickly."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photos that suppress appetite",
    "body": "Dark, old or stock images for food that must sell in seconds."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Preparation times that lie",
    "body": "Promised minutes the kitchen cannot hit on a Friday night."
  },
  {
    "icon": "fa-solid fa-ban",
    "title": "Stock-outs at peak",
    "body": "Best sellers unavailable exactly when the neighbourhood orders."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Packaging that arrives as soup",
    "body": "Containers chosen on unit cost, judged by the customer on arrival."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Coupons without margin maths",
    "body": "Commission, discount, delivery and food cost never in one model."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Ratings left to drift",
    "body": "Late, cold and cancelled orders unreviewed until ranking falls."
  },
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Radius wider than quality",
    "body": "Delivery accepted where food cannot arrive worth eating."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Closed at the moments that matter",
    "body": "Hours set for staffing convenience, not payday, football or rain."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Reviews unanswered",
    "body": "Complaints in Portuguese ignored in public."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "iFood Partner & Eligibility Management",
    "body": "Eligibility first: a Brazilian business with CNPJ, a physical kitchen or store, municipal and sanitary licensing, bank details and iFood partner approval for your city and segment, then the daily rhythm of hours, availability and standards.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Menu, Catalogue & Availability Management",
    "body": "Portuguese menus and catalogues for restaurants and dark kitchens, grocery and markets, pharmacy, pet, drinks and local retail partners — items, portions, pack sizes, combos and availability a customer can decide from in minutes."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "iFood Search & App Discovery",
    "body": "Discovery built on Brazilian Portuguese dish, cuisine, ingredient and neighbourhood terms, plus the filters hungry customers tap first, and on the speed and ratings the app rewards.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Coupons, Campaigns & Paid Visibility",
    "body": "Sponsored placement, coupons, free-delivery and campaign mechanics inside the app where offered — funded only where commission, cost and margin survive the discount.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak, Payday & Seasonal Operations",
    "body": "Staffing, stock and hours timed to weekend and payday peaks, football nights, Carnaval, Dia das Mães, Dia dos Namorados, Black Friday and Natal, not to a quiet-week rota."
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
      "Neighbourhood demand, competitors and price points across São Paulo, Rio de Janeiro, Belo Horizonte, Curitiba, Salvador and the cities your radius actually covers",
      "Portuguese dish and product terms customers actually search",
      "Rules mapping: ANVISA and municipal food-safety rules, sanitary licensing, allergen and ingredient honesty, and regulated-goods rules for pharmacy and alcohol"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Menu & Catalogue Content",
    "items": [
      "Items in Portuguese with ingredients, portions, pack sizes and allergen honesty",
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
    "Partner management — eligibility, licensing and standards in Brazil",
    "Hours, availability, radius and holiday settings kept current",
    "Pricing in Brazilian reais (BRL) with commission and cost in view"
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
    "Portuguese search terms, cuisines, products and neighbourhood words",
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
    "Campaigns around weekend and payday peaks, football nights, Carnaval, Dia das Mães, Dia dos Namorados, Black Friday and Natal",
    "Radius and hours chosen before budget",
    "Creative refreshed when the menu or season changes"
  ],
  [
    "Fees in the model: plan-dependent commission, payment and delivery charges, and promotional or coupon costs where you opt in",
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
    "Compliance: Brazilian tax regime for your CNPJ, nota fiscal issuance, and state and municipal obligations that vary by city",
    "Food safety and licensing: ANVISA and municipal food-safety rules, sanitary licensing, allergen and ingredient honesty, and regulated-goods rules for pharmacy and alcohol",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fdb-insight-cro.webp",
    "alt": "A table covered with fresh vegetables",
    "title": "Fresh ingredients"
  },
  {
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Shelves of jars and pouches of pantry foods in a shop",
    "title": "Market and pantry"
  },
  {
    "img": "/images/fdb-hero.webp",
    "alt": "Bags of roasted coffee lined up on a shelf",
    "title": "Coffee and drinks"
  },
  {
    "img": "/images/cs-verdano-hero.webp",
    "alt": "Packaged food products displayed on a retail shelf",
    "title": "Grocery shelves"
  },
  {
    "img": "/images/daraz-case-kitchenary.webp",
    "alt": "A frying pan photographed flat lay with tomatoes",
    "title": "From the kitchen"
  },
  {
    "img": "/images/fdb-freshness.webp",
    "alt": "A courier carrying a cardboard box of fresh vegetables",
    "title": "Fresh delivery"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "title": "Pharmacy and care"
  },
  {
    "img": "/images/fdb-insight-retention.webp",
    "alt": "A table of packaged food and drink products",
    "title": "Packaged range"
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
  "Hungry search",
  "Menu and photos",
  "Order and prep",
  "Courier and rating"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Prices in Brazilian reais (BRL) against the radius, fees included",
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
      "Weekend and payday peaks, football nights, Carnaval, Dia das Mães, Dia dos Namorados, Black Friday and Natal",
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
      "Visibility by radius across São Paulo, Rio de Janeiro, Belo Horizonte, Curitiba, Salvador and the cities your radius actually covers",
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
    "body": "Eligibility, premises, licensing, radius, fees and operations in Brazil. You keep the document either way."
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
    "body": "Portuguese menu or catalogue, photography and peak routines fixed before any coupon is funded."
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
    "fit": "Eligibility review first: a Brazilian business with CNPJ, a physical kitchen or store, municipal and sanitary licensing, bank details and iFood partner approval for your city and segment. IFood is a delivery platform for local merchants, not a national product marketplace — no radius, no kitchen or store, no channel, and partner approval is iFood's decision."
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
    "fit": "Evidence from São Paulo, Rio de Janeiro, Belo Horizonte, Curitiba, Salvador and the cities your radius actually covers, in Brazilian reais (BRL), fees included."
  },
  {
    "goal": "Win a peak",
    "fit": "Staffed and stocked for weekend and payday peaks, football nights, Carnaval, Dia das Mães, Dia dos Namorados, Black Friday and Natal."
  },
  {
    "goal": "Grow baskets, not just orders",
    "fit": "Combos, minimums and core-range availability that raise order value lawfully."
  },
  {
    "goal": "Stay licensed and safe",
    "fit": "ANVISA and municipal food-safety rules, sanitary licensing, allergen and ingredient honesty, and regulated-goods rules for pharmacy and alcohol, plus Brazilian tax regime for your CNPJ, nota fiscal issuance, and state and municipal obligations that vary by city."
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
    "body": "We run iFood as local delivery operations, not as a pretend web shop."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Model",
    "body": "IFood is a delivery platform for local merchants, not a national product marketplace — no radius, no kitchen or store, no channel, and partner approval is iFood's decision — we say so first."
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
    "name": "Neighbourhood restaurant",
    "sub": "iFood — São Paulo restaurant",
    "img": "/images/usa-case-kitchenary.webp",
    "alt": "A red enamel pot on a hob in a bright kitchen",
    "gallery": "A shorter, faster menu",
    "challenge": "A long menu, slow Fridays and ratings sliding for lateness.",
    "services": "Portuguese menu rebuild, combos, prep-time honesty and peak staffing plan.",
    "strategy": "Fewer items cooked well, best sellers protected, radius trimmed to quality.",
    "result": "Steadier ratings and repeat orders.",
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
    "name": "Local market",
    "sub": "iFood — grocery partner",
    "img": "/images/aus-ind-food.webp",
    "alt": "Rows of kraft coffee bags on a market table",
    "gallery": "Stock accuracy first",
    "challenge": "Grocery orders cancelled for items the shelf did not have.",
    "services": "Catalogue clean-up, picking routine and stock-out discipline.",
    "strategy": "Core basket always available, substitutions handled in Portuguese, peaks staffed.",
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
    "name": "Pharmacy and care store",
    "sub": "iFood — local retail",
    "img": "/images/can-ind-health.webp",
    "alt": "A row of supplement and vitamin bottles on a shelf",
    "gallery": "Regulated, then promoted",
    "challenge": "Promotions planned before regulated-goods rules were checked.",
    "services": "Compliance gate, catalogue structure and coupon margin model.",
    "strategy": "Lawful range, clear pack sizes and discounts only where margin survived.",
    "result": "A channel that stayed open.",
    "metrics": [
      {
        "value": "Lawful",
        "label": "Range"
      },
      {
        "value": "Clearer",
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
    <div className="ifd-card-head">
      <span className="ifd-tile ifd-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ifd-list-card">
      <div className="ifd-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function IFoodSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ifd-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">iFood Partner Management</Pill>
              <h1>iFood Partner Management for Brazilian Restaurants and Retail</h1>
              <p className="lead">iFood is not a product marketplace and we will not sell it as one. It is Brazil's food-delivery habit: a hungry customer, a delivery radius, a kitchen or store that must perform in minutes, and a rating that remembers every cold, late or cancelled order. Restaurants, grocery, pharmacy and retail partners win on menu clarity in Portuguese, preparation time, packaging, peak staffing and being open, stocked and accurate when demand arrives. We manage iFood as operations with a storefront attached — because that is what it is.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ifd-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a iFood audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ifd-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fdb-subscription.webp"
                  alt="A gourmet box packed with pastries, fruit and chocolate"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ifd-hero-stats">
                {heroStats.map((s) => (
                  <div className="ifd-hero-stat" key={s.label}>
                    <span className="ifd-hero-stat-icon">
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
      <section className="section ifd-page">
        <div className="container">
          <div className="ifd-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>iFood partner challenges we solve</h2>
            <p className="lead">Most struggling partners here have an operations problem dressed up as a marketing one. A customer deciding dinner or groceries on a phone will forgive a short menu; they will not forgive late, cold or cancelled.</p>
          </div>
          <div className="ifd-prob-grid">
            {problems.map((pr) => (
              <article className="ifd-prob-card" key={pr.title}>
                <span className="ifd-tile ifd-tile-orange ifd-tile-lg">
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
      <section className="section section-soft ifd-page">
        <div className="container">
          <div className="ifd-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our iFood services</h2>
            <p className="lead">Eight services in the order this channel judges you: eligibility and licensing, a menu or catalogue that can be executed, then discovery, selective promotion and ratings.</p>
          </div>
          <div className="ifd-services-grid">
            {services.map((sv) => (
              <article className="ifd-service-card" key={sv.num}>
                <p className="ifd-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ifd-closing">Selling through other marketplaces, delivery apps and your own store too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ifd-page">
        <div className="container">
          <div className="ifd-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Local delivery partner management</h2>
            <p className="lead">Daily operations inside iFood — hours, availability, prep or picking, packaging and no improvising when Friday night arrives.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ifd-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a delivery-operations gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ifd-page">
        <div className="container">
          <div className="ifd-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Menu, catalogue and availability optimization</h2>
            <p className="lead">Portions, ingredients, pack sizes, availability and honest times are the listing. In delivery, missing detail is not a conversion leak; it is the cancellation, scheduled.</p>
          </div>
          <div className="ifd-ops-grid">
            {catalogCards.map((c) => (
              <article className="ifd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ifd-closing">On many menus we review, the real prep time lives only in the kitchen's head. Putting the truth in the Portuguese menu is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ifd-page">
        <div className="container">
          <div className="ifd-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>iFood search and app visibility</h2>
            <p className="lead">Discovery is Portuguese search, categories, filters, distance, speed and ratings. Words help; operations rank.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ifd-closing">Delivery-app search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ifd-page">
        <div className="container">
          <div className="ifd-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>iFood coupons and paid visibility</h2>
            <p className="lead">Paid visibility here means coupons, campaigns and sponsored placement, not a media plan. Speed and ratings usually beat spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ifd-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, restraint is the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ifd-page">
        <div className="container">
          <div className="ifd-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Food, product and packaging photography</h2>
            <p className="lead">Photographs must show what actually arrives. Eight asset types below — illustrative pool photography, not platform screenshots or your kitchen — in the order they usually matter.</p>
          </div>
          <div className="ifd-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ifd-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ifd-bullets-card">
            <div className="ifd-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ifd-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ifd-page ifd-navy">
        <div className="container">
          <div className="ifd-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from tap to repeat order</h2>
            <p className="lead">You do not control the app, so conversion is upstream: the right radius, an honest menu, fast preparation and food or goods that arrive as promised.</p>
          </div>
          <div className="ifd-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ifd-journey-item">
                <h4 className="ifd-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ifd-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ifd-conv-grid">
            {conversionCards.map((c) => (
              <article className="ifd-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ifd-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ifd-closing ifd-closing-navy">A shorter menu executed brilliantly at peak is worth more than forty items and a 3-star Friday. Speed and accuracy quietly out-earn coupons.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  ifd-page">
        <div className="container">
          <div className="ifd-head">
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
      <section className="section ifd-page">
        <div className="container">
          <div className="ifd-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Peaks, paydays and local seasons</h2>
            <p className="lead">The calendar runs on weekend and payday peaks, football nights, Carnaval, Dia das Mães, Dia dos Namorados, Black Friday and Natal — planned with staffing, stock and packaging ready.</p>
          </div>
          <div className="ifd-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ifd-timeline-item">
                <h4 className="ifd-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ifd-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ifd-ops-grid">
            {campaignCards.map((c) => (
              <article className="ifd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ifd-closing">Delivery peaks are won on rotas and stock decided days earlier, not on coupons bought during the rush.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ifd-page">
        <div className="container">
          <div className="ifd-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our iFood growth process</h2>
            <p className="lead">Six steps, with eligibility and licensing deliberately first. Photographing a menu you may not legally serve is money spent in the wrong order.</p>
          </div>
          <div className="ifd-steps-grid">
            {steps.map((st) => (
              <article className="ifd-step-card" key={st.num}>
                <p className="ifd-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ifd-closing">Discounting a slow or unlicensed operation only disappoints customers faster. Eligibility and operations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ifd-page">
        <div className="container">
          <div className="ifd-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>iFood services by business goal</h2>
            <p className="lead">Start from the outcome: a lawful launch, repaired ratings, or a peak that does not break the kitchen.</p>
          </div>
          <div className="ifd-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ifd-compare-row${i % 2 === 1 ? " ifd-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ifd-page">
        <div className="container">
          <div className="ifd-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for iFood</h2>
            <p className="lead">Eight reasons you can check. Ask us which cities we would refuse to open on iFood, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="ifd-why-grid">
            {whyUs.map((w) => (
              <article className="ifd-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ifd-page">
        <div className="container">
          <div className="ifd-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>iFood results and case studies</h2>
            <p className="lead">Three illustrative engagement patterns for restaurants and dark kitchens, grocery and markets, pharmacy, pet, drinks and local retail partners — directional outcomes only, never guaranteed orders, ratings or approval. Full write-ups on the case studies page.</p>
          </div>
          <div className="ifd-case-grid">
            {cases.map((c) => (
              <article className="ifd-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ifd-case-sub">{c.sub}</p>
                <Image className="ifd-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ifd-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ifd-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ifd-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ifd-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ifd-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ifd-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ifd-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ifd-case-btns">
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
      <section className="section ifd-page">
        <div className="container">
          <div className="ifd-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>iFood FAQs</h2>
            <p className="lead">Eight questions that come up in most iFood conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ifd-page final-cta-blue ifd-cta">
        <div className="container">
          <h2>Win the radius you can actually serve</h2>
          <p className="lead">Book an iFood audit. We will review CNPJ and licensing readiness, segment and city fit, Portuguese menu or catalogue, prep times, packaging, radius, peak staffing, plan fees and ratings, and tell you plainly if iFood fits your business at all — whether or not you hire us.</p>
          <div className="btn-row ifd-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a iFood audit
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
