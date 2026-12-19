import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Rappi Seller Management | City Merchant Agency LatAm",
  description: "Rappi merchant management by city: local eligibility, grocery and restaurant catalogues, Rappitenderos, Turbo, promotions and Rappi fees.",
  alternates: { canonical: "https://dazzlecommerce.com/rappi-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/rappi-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Rappi Seller Management | City Merchant Agency LatAm",
    description: "Rappi merchant management by city: local eligibility, grocery and restaurant catalogues, Rappitenderos, Turbo, promotions and Rappi fees.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rappi Seller Management | City Merchant Agency LatAm",
    description: "Rappi merchant management by city: local eligibility, grocery and restaurant catalogues, Rappitenderos, Turbo, promotions and Rappi fees.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Rappi?",
    "a": "Rappi is a city-by-city super-app, not one Latin American shop. You register a merchant — restaurant, supermarket, pharmacy, liquor or specialty store — with premises in a served city, build the catalogue in Spanish or Portuguese as the country requires, set coverage and hours, and fulfil through Rappitenderos or your own arrangement. We manage that per city, because Bogotá and Mexico City are different businesses."
  },
  {
    "q": "Who is eligible in each country?",
    "a": "Locally registered merchants with premises, tax identity, bank account and the licences their category needs — food handling, pharmacy, alcohol where relevant. A foreign catalogue without stores in the city has nothing for a Rappitendero to collect."
  },
  {
    "q": "What are Rappi fees and costs?",
    "a": "Commission varies by country, category and contract, alongside possible service, payment, delivery and promotion costs. Turbo and other fast-delivery formats have their own economics. We model your signed terms in pesos or reais per delivered order instead of quoting a regional percentage that fits nowhere."
  },
  {
    "q": "What is Rappi Turbo, and should we join?",
    "a": "Ultra-fast delivery from dark stores or tightly ranged stock in selected cities. It suits convenience lines with ruthless availability; it punishes broad catalogues and sloppy inventory. We test the range before the promise."
  },
  {
    "q": "Rappi, iFood, DiDi Food or PedidosYa?",
    "a": "It depends on the city on the door. iFood dominates Brazilian food habits, DiDi Food and Uber Eats fight over Mexico, PedidosYa matters in the Southern Cone, and Rappi's strength is its super-app basket across food, groceries and pharmacy. We choose by city and category."
  },
  {
    "q": "Why do groceries fail differently from restaurants?",
    "a": "A restaurant cooks to order; a supermarket promises a shelf. Missing items, substitutions and picker speed decide grocery ratings, so inventory accuracy is the whole game."
  },
  {
    "q": "What about tax and invoicing?",
    "a": "Each country brings its own registration, invoicing and consumer rules — DIAN in Colombia, SAT and CFDI in Mexico, and so on. Your local contador sets the rules; catalogues and payouts are reconciled to them."
  },
  {
    "q": "Can one team run several countries?",
    "a": "One playbook, local execution. Language, currency, licences, couriers and paydays differ, so we standardise reporting and keep operations stubbornly municipal."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-mobile-screen",
    "value": "Ciudad por ciudad",
    "label": "City, not continent"
  },
  {
    "icon": "fa-solid fa-map-location-dot",
    "value": "Rappitenderos",
    "label": "Courier handover"
  },
  {
    "icon": "fa-solid fa-clock",
    "value": "Turbo",
    "label": "Dark-store speed where it fits"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Canasta",
    "label": "Food, grocery, pharmacy"
  }
];

const heroChecks = [
  "Premises in the city, local tax identity and category licences — a Rappitendero must have a real counter to collect from",
  "Catalogues in the country's language and currency, with shelf accuracy for groceries and prep honesty for kitchens",
  "Commission, promotions and delivery modelled per city contract, never as one imaginary Latin American rate"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-earth-americas",
    "title": "One plan for a continent",
    "body": "Bogotá, Lima and Mexico City treated as one market with one menu."
  },
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No store in the city",
    "body": "A catalogue with nowhere for a Rappitendero to collect."
  },
  {
    "icon": "fa-solid fa-id-card",
    "title": "Shelf promised, shelf empty",
    "body": "Grocery items ordered that sold out yesterday."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Substitutions improvised",
    "body": "Pickers guessing replacements customers never agreed."
  },
  {
    "icon": "fa-solid fa-utensils",
    "title": "Turbo joined for vanity",
    "body": "Ultra-fast promises on inventory nobody controls."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Alcohol and pharmacy rules assumed",
    "body": "Licences and age or prescription rules discovered late."
  },
  {
    "icon": "fa-solid fa-ban",
    "title": "Commission ignored in prices",
    "body": "Counter prices in the app, margin gone per basket."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Coverage drawn too wide",
    "body": "Ice cream and hot food crossing a city in traffic."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Payday unstaffed",
    "body": "Quincena demand met with a normal Tuesday rota."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Ratings read as marketing",
    "body": "Missing-item complaints never reaching the shelf."
  },
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Currency and tax blurred",
    "body": "Pesos, soles and reais reported as if one ledger."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Capacity sold to every app",
    "body": "Rappi, DiDi and iFood all promised the same kitchen."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Rappi Merchant Setup by City",
    "body": "Registration, licences, coverage, hours and courier arrangement per market.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalogue and Shelf Accuracy",
    "body": "Spanish or Portuguese ranges tied to real inventory and substitutions."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Super-App Search",
    "body": "Dish, brand and grocery terms customers type in each city.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions and RappiPrime Maths",
    "body": "Campaigns and member offers funded from basket margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Quincena and Peak Planning",
    "body": "Paydays, football, rain and holidays staffed city by city."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Product and Dish Photography",
    "body": "Baskets, dishes and shelves shown as customers receive them.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Ratings and Missing-Item Fixes",
    "body": "Complaints traced to picker, shelf or kitchen.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Per-City Reporting",
    "body": "Pesos, soles or reais kept per delivered order, never blended.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "City homework",
    "items": [
      "Competing stores by category, fee and delivery time",
      "Licence and category rules for that country",
      "Dishes and lines that survive traffic"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "The catalogue",
    "items": [
      "Names and brands in local language",
      "Portions, weights and substitution rules",
      "Prep or picking times that are true at peak",
      "Alcohol, pharmacy and age rules respected"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Storefront structure",
    "items": [
      "Food, grocery and pharmacy logic kept distinct",
      "Best baskets and margin lines up front",
      "Turbo range ruthlessly narrow",
      "Dark-store stock separated from shop shelves"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "After orders flow",
    "items": [
      "Missing items by SKU and hour",
      "Ratings by neighbourhood",
      "Prices reviewed against contract fees",
      "Coverage tightened where quality dies"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Storefront hours and pauses kept honest",
    "Picking, prep and Rappitendero handover watched",
    "Out-of-stocks removed before ordering"
  ],
  [
    "Substitutions agreed, not guessed",
    "Complaints answered in local language",
    "Courier and coverage problems logged"
  ],
  [
    "Promotion spend against basket margin",
    "Inventory reconciled to shelves",
    "Weekly report per city and currency"
  ]
];

const organicLists: string[][] = [
  [
    "Local dish and brand words",
    "Correct super-app category",
    "Photographs that earn the tap"
  ],
  [
    "Delivery time and fee by neighbourhood",
    "Ratings protected by complete baskets",
    "Combos and canastas for real occasions"
  ],
  [
    "Prices against nearby stores, fees included",
    "Quincena and weather demand anticipated",
    "DiDi, iFood or PedidosYa watched locally"
  ]
];

const paidLists: string[][] = [
  [
    "Coupons on baskets with margin",
    "RappiPrime and campaign placement where contracted",
    "Delivery offers by zone, not citywide"
  ],
  [
    "Payday and match-night timing",
    "New lines launched into proven demand",
    "Turbo promoted only on available stock"
  ],
  [
    "Commission and picking cost in discounts",
    "Spend cut when shelves, not reach, fail",
    "Counted per delivered order, per city"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings by store and neighbourhood",
    "Missing items and substitutions",
    "Cancellations and late handovers"
  ],
  [
    "Picking and prep against promise",
    "Rappitendero wait times",
    "Food and grocery cost drift"
  ],
  [
    "Licences, invoicing and rule changes per country",
    "Rain, football and payday spikes",
    "Exceptions each store can act on"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fdb-subscription.webp",
    "alt": "A gourmet box packed with pastries, fruit and chocolate",
    "title": "Restaurant dishes"
  },
  {
    "img": "/images/fdb-insight-cro.webp",
    "alt": "A table covered with fresh vegetables",
    "title": "Supermarket canastas"
  },
  {
    "img": "/images/cs-verdano-hero.webp",
    "alt": "Packaged food products displayed on a retail shelf",
    "title": "Pharmacy essentials"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Liquor within the rules"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "A case filled with cables and electronic accessories",
    "title": "Turbo convenience"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Folded shirt, wallet, glasses and accessories arranged as a flat lay",
    "title": "Fresh and frozen"
  },
  {
    "img": "/images/can-ind-health.webp",
    "alt": "A row of supplement and vitamin bottles on a shelf",
    "title": "Picker accuracy"
  },
  {
    "img": "/images/fdb-hero.webp",
    "alt": "Bags of roasted coffee lined up on a shelf",
    "title": "Rappitendero handover"
  }
];

const creativeLists: string[][] = [
  [
    "Dish or product as received",
    "Weight, portion and brand legible",
    "Baskets and combos complete",
    "Fresh lines shot fresh, not filtered"
  ],
  [
    "Packaging for traffic and rain",
    "Consistent catalogue images",
    "Local-language labels where helpful",
    "Dark-store range kept visual and narrow"
  ]
];

const journeyLabels = [
  "Open the super-app",
  "Choose store and time",
  "Pick or cook",
  "Rappitendero rides"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Catalogue",
    "items": [
      "Real shelves, real portions",
      "Substitutions agreed",
      "Prices including commission"
    ]
  },
  {
    "title": "Fulfilment",
    "items": [
      "Picking speed at peak",
      "Prep promises kept",
      "Handover without queues"
    ]
  },
  {
    "title": "Coverage",
    "items": [
      "Zones quality can survive",
      "Turbo only where stock is certain",
      "Weather plans ready"
    ]
  },
  {
    "title": "Repeat",
    "items": [
      "Complete baskets",
      "Payday offers with reason",
      "Neighbourhood habits remembered"
    ]
  }
];

const campaignTimeline = [
  "City chosen",
  "Catalogue true",
  "Coverage set",
  "Quincena peak",
  "Match night",
  "Shelves reviewed"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Each city's calendar",
    "items": [
      "Quincena paydays, football, Carnaval or Fiestas Patrias as the country dictates",
      "School and office rhythms by neighbourhood",
      "Holiday hours stated early"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion mechanics",
    "items": [
      "Coupons from basket margin",
      "Canastas for families and matches",
      "Delivery offers by zone"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Attention",
    "items": [
      "Hero lines rephotographed",
      "Seasonal words in local language",
      "Hours matched to demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Afterwards",
    "items": [
      "Currency kept after fees and picking",
      "Missing items by cause",
      "Range pruned where shelves fail"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "City and contract audit",
    "body": "Premises, tax identity, licences, commission and courier terms."
  },
  {
    "num": "02",
    "title": "Neighbourhood research",
    "body": "Stores, fees, times and demand by category."
  },
  {
    "num": "03",
    "title": "Catalogue engineering",
    "body": "What travels, what shelves can promise, what Turbo deserves."
  },
  {
    "num": "04",
    "title": "Storefront build",
    "body": "Local language, coverage, hours and substitution rules."
  },
  {
    "num": "05",
    "title": "Work the peaks",
    "body": "Quincena, rain and football managed live."
  },
  {
    "num": "06",
    "title": "Add cities deliberately",
    "body": "New country only with local premises and rules."
  }
];

const fitRows = [
  {
    "goal": "Open in one city properly",
    "fit": "Registration, licences, catalogue, coverage."
  },
  {
    "goal": "Stop missing items",
    "fit": "Shelf accuracy and substitution rules."
  },
  {
    "goal": "Raise the canasta",
    "fit": "Combos and grocery bundles with margin."
  },
  {
    "goal": "Survive quincena",
    "fit": "Pickers, stock and honest pauses."
  },
  {
    "goal": "Test Turbo honestly",
    "fit": "Narrow range, certain inventory."
  },
  {
    "goal": "Run pharmacy or liquor lawfully",
    "fit": "Licences and category rules first."
  },
  {
    "goal": "Compare apps by city",
    "fit": "Rappi against iFood, DiDi or PedidosYa."
  },
  {
    "goal": "Expand countries cleanly",
    "fit": "One playbook, local ledgers."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Municipal thinking",
    "body": "Cities, not continents, in every plan."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Shelf truth",
    "body": "Groceries promised only when present."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Contract maths",
    "body": "Fees from your signed terms, per city."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Local language",
    "body": "Spanish or Portuguese as customers speak it."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Picker respect",
    "body": "Operations behind the ratings."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Turbo scepticism",
    "body": "Speed only where stock is certain."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Licence awareness",
    "body": "Food, pharmacy and alcohol rules first."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Unblended reporting",
    "body": "Pesos, soles and reais kept separate."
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
    "name": "Illustrative: Bogotá supermarket",
    "sub": "Rappi — groceries and canastas",
    "img": "/images/daraz-case-kitchenary.webp",
    "alt": "A frying pan photographed flat lay with tomatoes",
    "gallery": "Shelf accuracy routine",
    "challenge": "Missing items and guessed substitutions every quincena.",
    "services": "Catalogue and picking discipline.",
    "strategy": "Daily shelf checks, substitution rules, payday pickers.",
    "result": "Illustrative aim: complete canastas without calls.",
    "metrics": [
      {
        "value": "Complete",
        "label": "Baskets"
      },
      {
        "value": "Agreed",
        "label": "Substitutions"
      },
      {
        "value": "Staffed",
        "label": "Quincena"
      }
    ]
  },
  {
    "name": "Illustrative: Mexico City kitchen",
    "sub": "Rappi — restaurant, dense zones",
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Shelves of jars and pouches of pantry foods in a shop",
    "gallery": "Coverage and prep reset",
    "challenge": "Hot food crossing traffic to zones it could not survive.",
    "services": "Menu, coverage and operations.",
    "strategy": "Tighter zones, dishes that travel, DiDi capacity separated.",
    "result": "Illustrative aim: food arriving as photographed.",
    "metrics": [
      {
        "value": "Hot",
        "label": "On arrival"
      },
      {
        "value": "Honest",
        "label": "Prep"
      },
      {
        "value": "Shared",
        "label": "Capacity, not tripled"
      }
    ]
  },
  {
    "name": "Illustrative: Lima convenience store",
    "sub": "Rappi Turbo — narrow range",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "gallery": "Dark-store range test",
    "challenge": "Broad catalogue promised at ultra-fast speed.",
    "services": "Range and inventory planning.",
    "strategy": "Convenience lines only, ruthless availability.",
    "result": "Illustrative aim: speed the shelf can honour.",
    "metrics": [
      {
        "value": "Narrow",
        "label": "Range"
      },
      {
        "value": "Certain",
        "label": "Stock"
      },
      {
        "value": "Fast",
        "label": "Without refunds"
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
              <Pill icon="fa-solid fa-store">Rappi, ciudad por ciudad</Pill>
              <h1>Rappi Seller Management for City Merchants in Latin America</h1>
              <p className="lead">Rappi sells dinner, groceries, pharmacy and convenience from real stores in particular cities — Bogotá is not Lima, and neither is Mexico City. A Rappitendero collects from your counter, so premises, shelf accuracy, picking speed and the signed city contract decide everything. We manage Rappi merchants city by city, in the local language and currency, with Turbo only where inventory deserves it.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row rap-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Audit my Rappi store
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
            <h2>Why Rappi baskets disappoint</h2>
            <p className="lead">Empty shelves promised in the app, substitutions guessed, coverage drawn across traffic, and quincena staffed like a Tuesday. Twelve local failures:</p>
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
            <h2>Catalogue, pickers, zones and contracts</h2>
            <p className="lead">Eight services per city, because licences, couriers and paydays refuse to be regional.</p>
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
          <p className="rap-closing">Comparing delivery apps and your own store? See <Link href="/platforms/">all platforms we support</Link> for which channel fits each city.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft rap-page">
        <div className="container">
          <div className="rap-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Picking, pauses and Rappitenderos</h2>
            <p className="lead">Live store operations: out-of-stocks removed, substitutions agreed and handover kept moving.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="rap-closing">Underneath is our <Link href="/ecommerce-management/">eCommerce management</Link> method, rebuilt for shelves, kitchens and couriers.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section rap-page">
        <div className="container">
          <div className="rap-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Catalogues tied to real shelves</h2>
            <p className="lead">How to sell on Rappi begins with truth: portions, weights, brands and stock a picker can actually find.</p>
          </div>
          <div className="rap-ops-grid">
            {catalogCards.map((c) => (
              <article className="rap-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="rap-closing">A missing item costs more than its price. It costs the next canasta.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft rap-page">
        <div className="container">
          <div className="rap-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Found in the super-app, locally</h2>
            <p className="lead">Customers search dishes and brands in their own words, then judge time, fee and rating. We build for that city, not a continent.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="rap-closing">Google is separate, and covered on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  rap-page">
        <div className="container">
          <div className="rap-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Coupons, RappiPrime and quincena</h2>
            <p className="lead">Rappi fees differ by contract and country. Promotions are funded from basket margin in the local currency, or they are not run.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="rap-closing">Broader media sits on our <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; payday peaks are handled here.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft rap-page">
        <div className="container">
          <div className="rap-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Dishes, canastas and shelves</h2>
            <p className="lead">Eight image jobs across food, grocery and Turbo, shown as customers receive them.</p>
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
          <p className="rap-closing">Studio process on the <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page, adapted to pickers and traffic.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section rap-page rap-navy">
        <div className="container">
          <div className="rap-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From app tap to complete basket</h2>
            <p className="lead">Conversion is availability, delivery time and a rating earned by the last complete order.</p>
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
          <p className="rap-closing rap-closing-navy">Turbo speed on uncertain stock is just a faster refund.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  rap-page">
        <div className="container">
          <div className="rap-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Performance
            </Pill>
            <h2>Missing items, licences and ledgers</h2>
            <p className="lead">Monitoring per store and city, because blended regional averages hide the broken shelf.</p>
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
            <h2>Quincena, football and rain</h2>
            <p className="lead">Paydays and match nights swell demand in every Rappi city, on different dates. Rotas and stock are planned locally.</p>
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
          <p className="rap-closing">Promoting an empty shelf buys complaints at scale.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft rap-page">
        <div className="container">
          <div className="rap-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Six stages, one city at a time</h2>
            <p className="lead">Premises and contract first; expansion only when the first store is boringly reliable.</p>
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
          <p className="rap-closing">The super-app cannot pick your shelves for you.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section rap-page">
        <div className="container">
          <div className="rap-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Kitchen, supermarket or Turbo?</h2>
            <p className="lead">Different operations, different rows. Choose the store you actually run.</p>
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
            <h2>Why merchants trust us locally</h2>
            <p className="lead">Municipal plans, shelf truth and reporting that never blends pesos with soles.</p>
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
            <h2>Illustrative Rappi engagements</h2>
            <p className="lead">Bogotá groceries, a Mexico City kitchen and Lima Turbo — labelled patterns, no invented baskets.</p>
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
            <h2>Rappi fees, eligibility and Turbo</h2>
            <p className="lead">How to sell on Rappi, who may join in each city and what contracts cost. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section rap-page final-cta-blue rap-cta">
        <div className="container">
          <h2>Which city, which store, which contract?</h2>
          <p className="lead">Tell us where your premises are and what you sell. We will check licences, catalogue accuracy, coverage, picking and signed fees, then say what Rappi can do there — and what DiDi, iFood or PedidosYa might do better.</p>
          <div className="btn-row rap-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Audit my Rappi store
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
