import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "iFood Seller Management Brazil | Restaurant Agency",
  description: "iFood merchant management in Brazil: CNPJ eligibility, Portuguese menus, delivery radius, couriers, coupons, ratings and iFood fees per order.",
  alternates: { canonical: "https://dazzlecommerce.com/ifood-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ifood-seller-management/",
    siteName: "Dazzle Commerce",
    title: "iFood Seller Management Brazil | Restaurant Agency",
    description: "iFood merchant management in Brazil: CNPJ eligibility, Portuguese menus, delivery radius, couriers, coupons, ratings and iFood fees per order.",
  },
  twitter: {
    card: "summary_large_image",
    title: "iFood Seller Management Brazil | Restaurant Agency",
    description: "iFood merchant management in Brazil: CNPJ eligibility, Portuguese menus, delivery radius, couriers, coupons, ratings and iFood fees per order.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on iFood?",
    "a": "You do not ship parcels into iFood; you open a merchant storefront tied to a real kitchen, market or pharmacy in Brazil, pass the platform's registration, build a Portuguese menu or catalogue, set a delivery radius and hours, and cook or pick to order. We manage that operation for Brazilian merchants — the premises and CNPJ have to be yours."
  },
  {
    "q": "Who is eligible to join iFood?",
    "a": "Restaurants, lanchonetes, markets, pharmacies, pet and beverage stores operating in served Brazilian cities, generally with a CNPJ, the licences your category and municipality require, and a bank account for repasses. A foreign eCommerce catalogue with no Brazilian premises is not eligible in any useful sense."
  },
  {
    "q": "What are iFood fees and costs?",
    "a": "Expect commission on orders, possible monthly or plan charges, payment costs, delivery economics that depend on whether iFood's couriers or your own entregadores carry the food, plus promotions and packaging. Plans differ, so we model your actual contract in reais per delivered order rather than quote a headline percentage."
  },
  {
    "q": "iFood delivery or my own couriers?",
    "a": "Platform couriers remove hiring and peak headaches but take control and margin; own entregadores suit dense neighbourhoods and brands that want the doorstep moment. Many merchants test by radius and daypart instead of choosing by faith."
  },
  {
    "q": "Why does radius matter more than reach?",
    "a": "Food dies in transit. A wide radius buys cold fries, late ratings and refunds; a tight one with fast prep often earns better placement and repeat orders. We set radius by dish, traffic and bairro, not ambition."
  },
  {
    "q": "iFood, Rappi or 99Food?",
    "a": "iFood is the Brazilian habit most hungry people open first; Rappi and newer rivals matter in particular cities and categories. Menus can travel, but prep capacity cannot be sold three times at Friday dinner."
  },
  {
    "q": "What taxes and documents are involved?",
    "a": "CNPJ, municipal and health licences for food, nota fiscal discipline and the tax regime your contador advises. Platform repasses are not a substitute for Brazilian bookkeeping."
  },
  {
    "q": "Can you run dark kitchens and multiple brands?",
    "a": "Yes, where the kitchen, licences and platform rules allow — but each brand needs its own menu logic, prep station discipline and ratings care. Three logos on one overwhelmed chapa is not a strategy."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-utensils",
    "value": "CNPJ + kitchen",
    "label": "Premises, not parcels"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Raio de entrega",
    "label": "Radius set by dish"
  },
  {
    "icon": "fa-solid fa-clock",
    "value": "Repasse",
    "label": "Reais after commission"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Hora do rush",
    "label": "Friday dinner capacity"
  }
];

const heroChecks = [
  "Merchant reality first: Brazilian premises, CNPJ, licences and a kitchen that can cook the menu at Friday volume",
  "Portuguese menu engineered for the app — photos, combos, adicionais and prices that survive commission and coupons",
  "Radius, prep time and courier choice set by bairro and dish, because cold food is the rating you cannot argue with"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Catalogue with no kitchen",
    "body": "An eCommerce range imagined into a food app with no premises in Brazil."
  },
  {
    "icon": "fa-solid fa-id-card",
    "title": "Radius drawn by ambition",
    "body": "Orders accepted from bairros the food cannot reach hot."
  },
  {
    "icon": "fa-solid fa-utensils",
    "title": "Menu copied from the counter",
    "body": "Dine-in names, no photos, no adicionais, no combos built for a phone."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Commission never priced",
    "body": "Counter prices on the app, margin gone after fees and coupons."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Prep time as fiction",
    "body": "Quoted minutes the chapa cannot meet at dinner rush."
  },
  {
    "icon": "fa-solid fa-ban",
    "title": "Coupon addiction",
    "body": "Discounts funding orders that lose money per bag."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Packaging afterthought",
    "body": "Soup in the wrong tub, fries steamed soft, ratings saying so."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Own couriers unplanned",
    "body": "Entregadores idle at lunch, absent on Friday night."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Ratings unread",
    "body": "The same cold, late or missing-item complaint every week."
  },
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Market catalogue stale",
    "body": "Grocery items shown that the shelf sold yesterday."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Dark brands, one station",
    "body": "Three menus overwhelming one cook and one fryer."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Repasse confused with profit",
    "body": "Platform payout celebrated before food, labour and packaging."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "iFood Merchant Setup",
    "body": "Registration readiness, storefront, hours, radius and courier model for your city.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Menu and Catalogue Engineering",
    "body": "Portuguese names, photos, combos, adicionais and grocery accuracy."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "App Search and Categories",
    "body": "Cuisine terms, dish names and neighbourhood demand Brazilians type.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions and Coupon Maths",
    "body": "Campaigns funded from margin you have actually calculated.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak and Payday Planning",
    "body": "Friday dinner, football nights, payday and rainy-day demand staffed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Food Photography",
    "body": "The dish as it arrives, shot hot and honestly portioned.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Ratings and Recovery",
    "body": "Complaint patterns fixed in the kitchen, not argued in replies.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Reais-per-Order Reporting",
    "body": "Repasse after commission, food, packaging and delivery.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Neighbourhood homework",
    "items": [
      "Competing kitchens by cuisine, price and delivery time",
      "Dishes that travel versus dishes that die",
      "Licence and category checks for your municipality"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "The menu itself",
    "items": [
      "Photos, portions and ingredients in clear Portuguese",
      "Combos and adicionais that raise the bag honestly",
      "Prep times the kitchen can keep at rush",
      "Allergen and dietary detail where relevant"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Storefront structure",
    "items": [
      "Categories in the order hungry people scan",
      "Best sellers and margin dishes up front",
      "Grocery and pharmacy accuracy by shelf",
      "Dark brands separated by station"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "After orders flow",
    "items": [
      "Ratings read by dish and bairro",
      "Cancellations and refunds traced to cause",
      "Menu prices reviewed against food cost",
      "Radius tightened where food arrives cold"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Storefront open, hours and pauses managed honestly",
    "Orders, prep queue and courier handover watched",
    "Sold-out items removed before they are ordered"
  ],
  [
    "Packaging standards by dish",
    "Complaints and refunds answered in Portuguese",
    "Entregador or platform-courier problems logged"
  ],
  [
    "Promotion spend against reais kept",
    "Stock and shelf accuracy for markets",
    "Weekly report by daypart and bairro"
  ]
];

const organicLists: string[][] = [
  [
    "Cuisine and dish words Brazilians search",
    "Correct categories for restaurant, market or pharmacy",
    "Photos that earn the tap at thumbnail size"
  ],
  [
    "Delivery time and fee position by bairro",
    "Ratings protected by hot, complete orders",
    "Combos named for the occasion, not the kitchen"
  ],
  [
    "Prices compared with nearby kitchens, fees included",
    "Rain, football and payday demand anticipated",
    "Rappi and rivals watched city by city"
  ]
];

const paidLists: string[][] = [
  [
    "Coupons on dishes with margin to give",
    "Campaign placement where the contract allows",
    "Free-delivery tests by radius, not blanket"
  ],
  [
    "Payday and weekend timing",
    "New dishes launched into existing demand",
    "Dark brands promoted separately"
  ],
  [
    "Commission and packaging in every discount",
    "Spend cut when prep, not reach, is the constraint",
    "Counted in reais per delivered order"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings by dish, bairro and daypart",
    "Late, cold and missing-item complaints",
    "Cancellations and storefront pauses"
  ],
  [
    "Prep time against promise at rush",
    "Courier handover delays",
    "Food cost and menu price drift"
  ],
  [
    "Licences, nota fiscal and platform rule changes",
    "Weather and football demand spikes",
    "Exceptions the kitchen can act on"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fdb-insight-cro.webp",
    "alt": "A table covered with fresh vegetables",
    "title": "Burgers that travel"
  },
  {
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Shelves of jars and pouches of pantry foods in a shop",
    "title": "Pizza and esfiha"
  },
  {
    "img": "/images/fdb-hero.webp",
    "alt": "Bags of roasted coffee lined up on a shelf",
    "title": "Marmitas and lunch"
  },
  {
    "img": "/images/cs-verdano-hero.webp",
    "alt": "Packaged food products displayed on a retail shelf",
    "title": "Market shelves"
  },
  {
    "img": "/images/daraz-case-kitchenary.webp",
    "alt": "A frying pan photographed flat lay with tomatoes",
    "title": "Pharmacy essentials"
  },
  {
    "img": "/images/fdb-freshness.webp",
    "alt": "A courier carrying a cardboard box of fresh vegetables",
    "title": "Desserts and açaí"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "title": "Packaging by dish"
  },
  {
    "img": "/images/fdb-insight-retention.webp",
    "alt": "A table of packaged food and drink products",
    "title": "Courier handover"
  }
];

const creativeLists: string[][] = [
  [
    "Dish as delivered, not styled beyond recognition",
    "Portion and protein visible",
    "Combos shown complete",
    "Steam and freshness without filters"
  ],
  [
    "Packaging that protects fries and soup",
    "Menu photos consistent across categories",
    "Portuguese labels only where helpful",
    "Dark-brand identities kept distinct"
  ]
];

const journeyLabels = [
  "Hungry in the bairro",
  "Menu and delivery time",
  "Kitchen fires the order",
  "Courier at the door"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Menu",
    "items": [
      "Best sellers first, photos honest",
      "Combos and adicionais with margin",
      "Prices that include commission"
    ]
  },
  {
    "title": "Kitchen",
    "items": [
      "Prep promise kept at rush",
      "Stations for each brand",
      "Sold-outs removed fast"
    ]
  },
  {
    "title": "Delivery",
    "items": [
      "Radius by dish and traffic",
      "Packaging by temperature",
      "Courier model tested"
    ]
  },
  {
    "title": "Repeat",
    "items": [
      "Ratings answered and fixed",
      "Payday offers with reason",
      "Neighbourhood regulars recognised"
    ]
  }
];

const campaignTimeline = [
  "Menu costed",
  "Kitchen ready",
  "Radius set",
  "Friday rush",
  "Payday peak",
  "Ratings reviewed"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Brazil's ordering calendar",
    "items": [
      "Friday dinners, football nights, payday, rain, Carnival and festas juninas where they matter",
      "School and office lunch rhythms by bairro",
      "Holiday hours stated before orders arrive"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion mechanics",
    "items": [
      "Coupons funded from dish margin",
      "Combos for families and match nights",
      "Delivery offers by radius"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Attention",
    "items": [
      "Photos refreshed for hero dishes",
      "Seasonal items named in Portuguese",
      "Storefront hours matched to demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the rush",
    "items": [
      "Reais after commission, food and packaging",
      "Ratings and refunds by cause",
      "Menu pruned where the kitchen struggles"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Premises and contract audit",
    "body": "CNPJ, licences, kitchen capacity, plan, commission and courier model."
  },
  {
    "num": "02",
    "title": "Bairro research",
    "body": "Competing kitchens, delivery times, dish prices and demand by daypart."
  },
  {
    "num": "03",
    "title": "Menu engineering",
    "body": "What travels, what earns, what the chapa can cook at volume."
  },
  {
    "num": "04",
    "title": "Storefront build",
    "body": "Portuguese menu, photos, radius, hours and packaging standards."
  },
  {
    "num": "05",
    "title": "Work the rush",
    "body": "Prep, handover, ratings and promotions managed live."
  },
  {
    "num": "06",
    "title": "Expand carefully",
    "body": "New bairros, brands or cities only where food arrives hot."
  }
];

const fitRows = [
  {
    "goal": "Open on iFood properly",
    "fit": "Registration, licences, menu and radius."
  },
  {
    "goal": "Fix cold-food ratings",
    "fit": "Radius, packaging and prep promise."
  },
  {
    "goal": "Raise the bag",
    "fit": "Combos and adicionais with margin."
  },
  {
    "goal": "Survive Friday dinner",
    "fit": "Stations, staffing and honest pauses."
  },
  {
    "goal": "Use coupons profitably",
    "fit": "Dish-level maths in reais."
  },
  {
    "goal": "Run a dark kitchen",
    "fit": "Brands separated by station and menu."
  },
  {
    "goal": "Keep market shelves accurate",
    "fit": "Catalogue tied to real stock."
  },
  {
    "goal": "Add Rappi safely",
    "fit": "Capacity shared, not triple-sold."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Kitchen-first thinking",
    "body": "Menus the chapa can actually cook at rush."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Radius honesty",
    "body": "Hot food over wide maps."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Reais-per-order maths",
    "body": "Repasse is not profit; we show the rest."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Portuguese menus",
    "body": "Written for hungry Brazilians, not translated."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Ratings as operations",
    "body": "Complaints fixed in prep and packing."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Courier-model tests",
    "body": "Platform or own entregadores by evidence."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Licence awareness",
    "body": "CNPJ and municipal rules before launch."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Capacity respect",
    "body": "No promotion the kitchen cannot serve."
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
    "name": "Illustrative: São Paulo burger kitchen",
    "sub": "iFood — restaurant, one bairro cluster",
    "img": "/images/usa-case-kitchenary.webp",
    "alt": "A red enamel pot on a hob in a bright kitchen",
    "gallery": "Radius and packaging reset",
    "challenge": "Wide radius, cold fries and ratings blaming the courier.",
    "services": "Menu, radius and operations.",
    "strategy": "Tighter radius, vented packaging, prep promise rebuilt.",
    "result": "Illustrative aim: hotter food and repeat neighbours.",
    "metrics": [
      {
        "value": "Hot",
        "label": "On arrival"
      },
      {
        "value": "Honest",
        "label": "Prep time"
      },
      {
        "value": "Kept",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Illustrative: Belo Horizonte market",
    "sub": "iFood — grocery catalogue",
    "img": "/images/aus-ind-food.webp",
    "alt": "Rows of kraft coffee bags on a market table",
    "gallery": "Shelf accuracy routine",
    "challenge": "Items ordered that the shelf sold yesterday.",
    "services": "Catalogue and stock discipline.",
    "strategy": "Daily shelf checks, substitutes agreed, peak hours staffed.",
    "result": "Illustrative aim: complete bags without refund calls.",
    "metrics": [
      {
        "value": "Accurate",
        "label": "Shelves"
      },
      {
        "value": "Complete",
        "label": "Bags"
      },
      {
        "value": "Calmer",
        "label": "Peaks"
      }
    ]
  },
  {
    "name": "Illustrative: Curitiba dark kitchen",
    "sub": "iFood — two brands, one kitchen",
    "img": "/images/can-ind-health.webp",
    "alt": "A row of supplement and vitamin bottles on a shelf",
    "gallery": "Station and menu separation",
    "challenge": "Two logos, one fryer, Friday chaos.",
    "services": "Brand and capacity planning.",
    "strategy": "Menus pruned to stations, coupons by margin.",
    "result": "Illustrative aim: brands the kitchen can honour.",
    "metrics": [
      {
        "value": "Separated",
        "label": "Stations"
      },
      {
        "value": "Costed",
        "label": "Coupons"
      },
      {
        "value": "Served",
        "label": "Friday rush"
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
              <Pill icon="fa-solid fa-store">iFood merchants, kitchen first</Pill>
              <h1>iFood Seller Management for Brazilian Restaurants and Markets</h1>
              <p className="lead">iFood is not a marketplace you ship into. It is a hungry person in a Brazilian bairro choosing dinner by photograph, delivery time and rating — and a kitchen, market or pharmacy that must deliver hot and complete. We manage iFood storefronts for merchants with real premises and a CNPJ: menu engineering in Portuguese, radius by dish, coupon maths in reais and Friday-night capacity.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ifd-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Audit my iFood storefront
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
            <h2>Why iFood ratings slide</h2>
            <p className="lead">Cold food from an ambitious radius, counter prices that ignore commission, and prep promises the chapa cannot keep. Twelve familiar failures:</p>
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
            <h2>Menu, radius, rush and repasse</h2>
            <p className="lead">Eight services for restaurants, markets and pharmacies, in the order a kitchen feels them.</p>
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
          <p className="ifd-closing">Running other channels beside the kitchen? See <Link href="/platforms/">all platforms we support</Link> for what travels and what must stay local.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ifd-page">
        <div className="container">
          <div className="ifd-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Orders, pauses and courier handover</h2>
            <p className="lead">Live operations: sold-outs removed, prep queue watched and storefront paused honestly before quality collapses.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ifd-closing">The discipline comes from our <Link href="/ecommerce-management/">eCommerce management</Link> method, rebuilt around dayparts and delivery radius.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ifd-page">
        <div className="container">
          <div className="ifd-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Menus engineered for a hungry thumb</h2>
            <p className="lead">How to sell on iFood is menu work: photographs, combos, adicionais and prices that survive commission.</p>
          </div>
          <div className="ifd-ops-grid">
            {catalogCards.map((c) => (
              <article className="ifd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ifd-closing">A dish that does not travel should not be on the app, however proud the kitchen is of it.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ifd-page">
        <div className="container">
          <div className="ifd-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Found by cuisine, dish and bairro</h2>
            <p className="lead">Brazilians search what they crave and sort by time and fee. Categories, names and ratings decide the tap.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ifd-closing">Web search is another craft, on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ifd-page">
        <div className="container">
          <div className="ifd-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Coupons that the dish can afford</h2>
            <p className="lead">iFood fees, promotions and delivery economics meet in one bag. We fund discounts from calculated margin, never from hope.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ifd-closing">Wider media buying sits on our <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; dinner rush is handled here.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ifd-page">
        <div className="container">
          <div className="ifd-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Food photographed as it arrives</h2>
            <p className="lead">Eight image jobs from burger to packaging, shot hot and portioned honestly.</p>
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
          <p className="ifd-closing">Studio process on the <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page, adapted to steam and delivery bags.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ifd-page ifd-navy">
        <div className="container">
          <div className="ifd-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From craving to repeat neighbour</h2>
            <p className="lead">Conversion is delivery time, photograph, price and the rating your last cold order left behind.</p>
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
          <p className="ifd-closing ifd-closing-navy">A tighter radius with hot food beats a wide map full of refunds.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  ifd-page">
        <div className="container">
          <div className="ifd-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Performance
            </Pill>
            <h2>Ratings, refunds and licence dates</h2>
            <p className="lead">Monitoring by dish, bairro and daypart — because averages hide the Friday problem.</p>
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
            <h2>Football, payday and rainy Fridays</h2>
            <p className="lead">Brazilian ordering swells on predictable nights. Staffing, stock and coupons prepared for them beat improvisation.</p>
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
          <p className="ifd-closing">Promoting a kitchen already drowning only buys worse ratings faster.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ifd-page">
        <div className="container">
          <div className="ifd-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Six stages from CNPJ to rush</h2>
            <p className="lead">Premises, licences and contract first; photography after the menu can be cooked.</p>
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
          <p className="ifd-closing">The app cannot fix a kitchen. It can only show more people the queue.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ifd-page">
        <div className="container">
          <div className="ifd-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Restaurant, market or dark kitchen?</h2>
            <p className="lead">Each row is a different operation. Pick the one your premises actually are.</p>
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
            <h2>Why merchants trust us with dinner</h2>
            <p className="lead">We respect capacity, count reais per order and will shrink your radius to save your ratings.</p>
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
            <h2>Illustrative iFood engagements</h2>
            <p className="lead">Burger kitchen, market and dark kitchen — labelled patterns, no invented order counts.</p>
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
            <h2>iFood fees, eligibility and couriers</h2>
            <p className="lead">How to sell on iFood, who may join and what an order really costs. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ifd-page final-cta-blue ifd-cta">
        <div className="container">
          <h2>What does an iFood order actually leave you?</h2>
          <p className="lead">Tell us the city, premises and menu. We will check eligibility, contract, radius, prep capacity and dish margins, then say what to fix before the next Friday rush.</p>
          <div className="btn-row ifd-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Audit my iFood storefront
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
