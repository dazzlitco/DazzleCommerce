import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "zooplus Seller Management Agency | Online Pet Retail Across Europe",
  description: "zooplus seller management for pet brands across Europe: retailer-first curated routes, multilingual catalogues, pet food regulation, heavy delivery, repeat orders, VAT and EPR.",
  alternates: { canonical: "https://dazzlecommerce.com/zooplus-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/zooplus-seller-management/",
    siteName: "Dazzle Commerce",
    title: "zooplus Seller Management Agency | Online Pet Retail Across Europe",
    description: "zooplus seller management for pet brands across Europe: retailer-first curated routes, multilingual catalogues, pet food regulation, heavy delivery, repeat orders, VAT and EPR.",
  },
  twitter: {
    card: "summary_large_image",
    title: "zooplus Seller Management Agency | Online Pet Retail Across Europe",
    description: "zooplus seller management for pet brands across Europe: retailer-first curated routes, multilingual catalogues, pet food regulation, heavy delivery, repeat orders, VAT and EPR.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can we simply open a zooplus seller account?",
    "a": "Do not assume so. zooplus is a retailer first, with curated buying and own brands, and partner routes vary by category and country. We verify the realistic route before building a catalogue; acceptance, range and timing are zooplus's decision and never guaranteed."
  },
  {
    "q": "Which countries should we start with?",
    "a": "Where the recipe, pack size, price per kilo, language and freight already work — often fewer markets than brands hope. VAT, EPR, labelling and carrier costs can turn a German winner into a loss elsewhere."
  },
  {
    "q": "What does pet food documentation involve?",
    "a": "Feed-law labelling and evidence: composition, analytical constituents, additives, species and life stage, feeding guidance, batch traceability and best-before handling, plus establishment and import rules where relevant. Veterinary diets, biocides and parasite lines carry extra, country-specific rules."
  },
  {
    "q": "How do we compete with zooplus own brands?",
    "a": "With a recipe, species or life-stage reason to exist, honest price per kilo and repeat economics — not by being a slightly dearer copy of the house label with nicer photography."
  },
  {
    "q": "How do fees and terms generally work?",
    "a": "Retail margin, commission or hybrid terms depending on route and category, plus freight, promotions, damage, returns and repeat or saver discounting. Model delivered margin per country, never a single European average."
  },
  {
    "q": "Who handles heavy and bulky delivery?",
    "a": "Whoever the agreement says, planned by product and market: sack strength, weight limits, palletised litter, glass aquariums, liquids and a damaged-order process in the local language."
  },
  {
    "q": "Are repeat and saver mechanics worth funding?",
    "a": "For food and litter they can be, if availability is boringly reliable and the discount is paid for by retention. We model churn, order interval and pack size before recommending one."
  },
  {
    "q": "Can you run other pet channels alongside?",
    "a": "Yes, from one governed multilingual catalogue with channel and country rules for pack, price and promotion, so markets do not undercut each other by accident."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-laptop",
    "value": "Online only",
    "label": "No store to fall back on"
  },
  {
    "icon": "fa-solid fa-earth-europe",
    "value": "Many markets",
    "label": "Languages, VAT, labels"
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "value": "Price compared",
    "label": "Per kilo, in public"
  },
  {
    "icon": "fa-solid fa-rotate",
    "value": "Repeat baskets",
    "label": "Food and litter monthly"
  }
];

const heroChecks = [
  "Honest model first: zooplus is a pure online pet retailer with curated buying and own brands, not a self-service marketplace — any partner route must be verified per category and country, and listing is never guaranteed",
  "One catalogue, many Europes: language, feed labelling, VAT, EPR, GPSR and delivery economics change by market, so a German listing is not a European strategy",
  "Heavy repeat baskets modelled before launch — large sacks and litter, damage, free-delivery thresholds, repeat discounting and price per kilo against own brands"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "A marketplace that is not one",
    "body": "Self-service assumptions about a curated online retailer."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "One listing, twelve countries",
    "body": "German copy, packs and prices pasted across Europe."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Feed data lost in translation",
    "body": "Composition and additives mangled or dropped per language."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Price per kilo nobody checked",
    "body": "Own brands winning the only comparison owners make."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Core pack out of stock",
    "body": "Trial sizes available, the monthly sack missing."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Sacks built for shelves",
    "body": "Split seams and litter dust across a customer's hallway."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Free-delivery thresholds ignored",
    "body": "Baskets designed just under the number that matters."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Best-before roulette",
    "body": "Short-dated food shipped to label-literate repeat buyers."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Recipe change by stealth",
    "body": "Reformulation discovered in reviews, in several languages."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Filters left empty",
    "body": "Species, life stage and sensitivity attributes never completed."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Repeat discount, no retention model",
    "body": "Saver pricing funded by margin nobody tracked."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Carrier economics by average",
    "body": "Heavy freight profitable in one market, ruinous in the next."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "zooplus Account & Buyer Management",
    "body": "Route verification, country sequencing and the trading rhythm once a category opens.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Multilingual Listing & Catalog Management",
    "body": "Feed data, feeding guides, life stage and packs, governed once and localised properly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "zooplus SEO & Discovery",
    "body": "Research by species, life stage, recipe, sensitivity and pack, in each market's language.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Trial, multipack, saver and campaign visibility where eligible, modelled per country.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Pet Management",
    "body": "Puppy and kitten time, parasites, summer travel, autumn habitat, Black Week and Christmas."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Pack, label, kibble and in-use imagery that works without a store assistant.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Pack architecture, thresholds and attachment of treats, care and litter.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Repeat, churn and delivered margin by country, plus adjacent pet channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research per language from species, life stage, recipe and sensitivity",
      "Own-brand benchmarking on recipe and price per kilo, market by market",
      "Regulatory mapping: feed law, additives, biocides, GPSR, EPR, VAT and local labelling"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, species, life stage, recipe and weight clear in each language",
      "Composition, analytical constituents, additives and feeding guide in full",
      "Transition, storage and best-before guidance owners can follow",
      "Copy localised by pet owners' vocabulary, not machine-translated adjectives"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped by recipe and pack the way filters work",
      "Category placement matched to species architecture",
      "Trial, staple, multipack and saver packs kept distinct",
      "Country assortments varied deliberately, not by accident"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Repeat, churn and stockouts tracked by line, pack and market",
      "Complaint causes feeding listing and packaging fixes",
      "Recipe changes communicated in every language before shipping",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — route file, country plan and range presentation",
    "Multilingual catalogue and seasonal refreshes included",
    "Price-per-kilo monitoring across country shops and competitors"
  ],
  [
    "Customer care coordination in market language, health questions escalated properly",
    "Dispatch, damage and carrier monitoring by country",
    "Returns and damaged-sack handling with root-cause tracking"
  ],
  [
    "Promotion, saver and repeat-mechanic maintenance",
    "Reporting on repeat, stockouts and delivered margin per market",
    "Optimization queued weekly, staples before novelties"
  ]
];

const organicLists: string[][] = [
  [
    "Search terms per language for species, life stage and recipe",
    "Titles with product and weight up front",
    "Attribute completeness, because filters run the shop"
  ],
  [
    "Species and category placement done properly",
    "Label-legible imagery as a click-through factor",
    "Ratings and review volume by country"
  ],
  [
    "Price per kilo and delivery against own brands",
    "Seasonal content ahead of parasites and travel",
    "Competitor tracking across national pet shops"
  ]
];

const paidLists: string[][] = [
  [
    "Trial and multipack offers by margin and stock, per market",
    "Campaign and sponsored placements where eligible",
    "Bundles that clear thresholds with treats, care and litter"
  ],
  [
    "Timing around puppy season, parasites, travel, Black Week and Christmas",
    "Localised creative for every event",
    "Acquisition trial separated from repeat retention"
  ],
  [
    "Discounts modelled against terms, VAT, freight and damage",
    "Budget split by country, not spread evenly",
    "Promotion measured on repeat and net margin"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings and recipe complaints monitored per language",
    "Listing status — flagged, rejected or undocumented lines",
    "Dispatch and heavy-delivery performance by carrier"
  ],
  [
    "Damage and returns tracking by product and market",
    "Batch, best-before and staple availability monitoring",
    "Public price monitoring so countries do not collide"
  ],
  [
    "Compliance maintenance: feed law, labelling, GPSR, EPR and VAT",
    "Local seasonal and weather awareness",
    "Exception reporting a brand manager can act on"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/portfolio-petzz.webp",
    "alt": "A kraft delivery box printed with a paw print on a table",
    "title": "Pet parcels & repeat"
  },
  {
    "img": "/images/fdb-hero.webp",
    "alt": "Shelves stacked with sealed pouches in neat rows",
    "title": "Assortment depth"
  },
  {
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a tissue-lined cardboard delivery box",
    "title": "Intact arrival"
  },
  {
    "img": "/images/tlm-dashboard.webp",
    "alt": "A laptop showing a world map and blue analytics charts",
    "title": "Country reporting"
  },
  {
    "img": "/images/mel-delivery-experience.webp",
    "alt": "A cardboard parcel on a brick doorstep before a white door",
    "title": "Doorstep delivery"
  },
  {
    "img": "/images/ecommerce-growth-assessment-stock-check.webp",
    "alt": "A man writing on a clipboard beside stocked shelving",
    "title": "Staple availability"
  },
  {
    "img": "/images/international-ecommerce-expansion-localization.webp",
    "alt": "A cork world map with blue pins on a white wall",
    "title": "Markets & languages"
  },
  {
    "img": "/images/ecommerce-creative-content-infographics.webp",
    "alt": "A person designing an orange product layout on a laptop",
    "title": "Feeding-guide graphics"
  }
];

const creativeLists: string[][] = [
  [
    "Legible pack and label shots per market",
    "Kibble, texture, portion and transition graphics",
    "Feeding-guide visuals in local language",
    "In-use context for food, care and accessories"
  ],
  [
    "Consistent imagery across pack sizes",
    "Puppy, travel, parasite and Christmas creative",
    "Brand presentation held against own brands",
    "Short clips for feeders, filters and toys"
  ]
];

const journeyLabels = [
  "Species & life stage",
  "Recipe & filters",
  "Price per kilo",
  "Repeat basket"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price per kilo against own brands, delivery included",
      "Trial, staple and saver packs with a job each",
      "Thresholds designed into the basket"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Label-legible imagery in every language",
      "Composition and feeding guide up front",
      "Core packs in stock, not just trials"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Feed documentation you can evidence",
      "Recipe changes announced before they ship",
      "Damaged orders replaced without argument"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Repeat mechanics funded by retention",
      "Treats, care and litter attached to food",
      "Availability as the loyalty programme"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Route & countries",
  "Catalogue ready",
  "Season launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "European Pet Calendar",
    "items": [
      "Puppy and kitten time, parasites and moulting, summer travel, autumn habitat, Black Week and Christmas",
      "Local dates, weather and pay cycles respected",
      "Heavy-carrier capacity planned against peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Trial, multipack and saver offers with modelled margin",
      "Repeat discounts paid for by retention",
      "Country price checks during every event"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility for eligible categories and markets",
      "Localised imagery and labels refreshed ahead of peak",
      "New recipes launched with trial packs"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Delivered margin by country after freight and damage",
      "Repeat rate from event buyers",
      "Learnings fed into the next market"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Route, feed file, country economics, packs and fulfilment. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Own-brand and competitor analysis per market, with freight, damage and repeat discounting modelled."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "Country sequence and a twelve-month seasonal plan, with named owners per market."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Multilingual catalogue, labels and packaging fixed before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Trial, campaigns and repeat mechanics timed to local season."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Stockouts, damage and churn reviewed weekly, then the next country when economics allow."
  }
];

const fitRows = [
  {
    "goal": "Enter a first market properly",
    "fit": "Route verification, feed file and country economics before translation."
  },
  {
    "goal": "Fix listings filters cannot find",
    "fit": "Species, life-stage and recipe attributes completed per language."
  },
  {
    "goal": "Defend a staple line",
    "fit": "Availability, pack architecture and honest price per kilo."
  },
  {
    "goal": "Grow repeat revenue",
    "fit": "Saver and repeat mechanics modelled on churn, not hope."
  },
  {
    "goal": "Win Black Week without chaos",
    "fit": "Heavy stock, packaging and carrier capacity planned early."
  },
  {
    "goal": "Stop split sacks",
    "fit": "Packaging and carrier rules tested by market."
  },
  {
    "goal": "Add countries in the right order",
    "fit": "VAT, EPR, labels and freight checked before launch."
  },
  {
    "goal": "Expand beyond zooplus",
    "fit": "One governed catalogue across specialists, marketplaces and your store."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Online-Only Thinking",
    "body": "The page must do the shop assistant's job, in every language."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Curated buying and own brands are real; we verify the route first."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Feed data governed once, localised properly, never pasted."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect the Staple",
    "body": "Stockouts, best-before and damage monitored weekly by country."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Local pet seasons planned while stock can still be made."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Repeat, churn and delivered margin drive market decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Margin per country after freight and damage, not a European average."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Specialists and marketplaces kept from undercutting each other."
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
    "name": "Cat food brand",
    "sub": "zooplus — wet and dry food",
    "img": "/images/can-journey-delivery.webp",
    "alt": "A courier holding two cartons beside a delivery van",
    "gallery": "Multilingual catalogue reset",
    "challenge": "Strong at home, invisible abroad because filters and feed data never travelled.",
    "services": "Localisation, attributes and pack architecture.",
    "strategy": "Governed feed data per language and staple packs defended.",
    "result": "Steadier discovery and repeat in the first new markets.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Repeat rate"
      },
      {
        "value": "Fewer",
        "label": "Stockouts"
      },
      {
        "value": "Clearer",
        "label": "Price per kilo"
      }
    ]
  },
  {
    "name": "Litter and care seller",
    "sub": "zooplus — litter",
    "img": "/images/tro-analytics.webp",
    "alt": "A desk monitor showing colourful analytics dashboards and charts",
    "gallery": "Delivered-margin rebuild",
    "challenge": "One European price losing money wherever freight was dear.",
    "services": "Country economics, packaging and promotions.",
    "strategy": "Market-level packs and thresholds, stronger sacks and saver offers that paid.",
    "result": "Healthier margin without abandoning reach.",
    "metrics": [
      {
        "value": "Healthier",
        "label": "Net margin"
      },
      {
        "value": "Fewer",
        "label": "Damaged orders"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Accessory range",
    "sub": "zooplus — accessories",
    "img": "/images/international-ecommerce-expansion-operations.webp",
    "alt": "An aerial view of a large logistics park with warehouses",
    "gallery": "Season and basket planning",
    "challenge": "Feeders and travel lines stocked after summer, sold alone.",
    "services": "Seasonal planning, creative and attachment.",
    "strategy": "Travel content early, compatibility data and food-basket bundles.",
    "result": "Larger baskets and fewer seasonal leftovers.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Earlier",
        "label": "Season readiness"
      },
      {
        "value": "Fewer",
        "label": "Returns"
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
    <div className="zoo-card-head">
      <span className="zoo-tile zoo-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="zoo-list-card">
      <div className="zoo-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ZooplusSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero zoo-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">zooplus Seller Management</Pill>
              <h1>zooplus Seller Management for Pet Brands Selling Across Europe</h1>
              <p className="lead">zooplus built European pet retail online: country shops in local languages, a very wide food, litter, care and accessory assortment, own brands owners know by name and prices compared per kilo without a store visit to soften the arithmetic. That reach is real, and so is the discipline behind it — curated buying, regulated feed data, heavy logistics and repeat baskets that punish a single stockout. We prepare brands for that arithmetic, market by market.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row zoo-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a zooplus audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="zoo-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-area-warehouse.webp"
                  alt="A warehouse worker in a hi-vis vest reaching for a carton on tall racking"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="zoo-hero-stats">
                {heroStats.map((s) => (
                  <div className="zoo-hero-stat" key={s.label}>
                    <span className="zoo-hero-stat-icon">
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
      <section className="section zoo-page">
        <div className="container">
          <div className="zoo-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>zooplus seller challenges we solve</h2>
            <p className="lead">Online, there is no helpful member of staff to rescue a vague listing. Species, life stage, composition and price per kilo either answer the owner in seconds or the own brand does.</p>
          </div>
          <div className="zoo-prob-grid">
            {problems.map((pr) => (
              <article className="zoo-prob-card" key={pr.title}>
                <span className="zoo-tile zoo-tile-orange zoo-tile-lg">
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
      <section className="section section-soft zoo-page">
        <div className="container">
          <div className="zoo-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our zooplus services</h2>
            <p className="lead">Eight services in the order an online specialist will judge you: route and regulation, multilingual catalogue, then discovery, campaigns and retention.</p>
          </div>
          <div className="zoo-services-grid">
            {services.map((sv) => (
              <article className="zoo-service-card" key={sv.num}>
                <p className="zoo-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="zoo-closing">Selling through Fressnapf, Amazon and national pet shops too? See <Link href="/platforms/">all platforms we support</Link> before setting one European price.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft zoo-page">
        <div className="container">
          <div className="zoo-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Online retailer &amp; partner account management</h2>
            <p className="lead">Daily operations across borders — staple availability, best-before and batch discipline, carrier performance by country and care in the shopper's language.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="zoo-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, run country by country.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section zoo-page">
        <div className="container">
          <div className="zoo-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Feed data is the product page: composition, analytical constituents, additives, feeding guide and pack weight, correct in every language you trade in.</p>
          </div>
          <div className="zoo-ops-grid">
            {catalogCards.map((c) => (
              <article className="zoo-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="zoo-closing">On many pet ranges we review, the feeding guide exists in one language and the analytical constituents in none. Filters and owners both notice.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft zoo-page">
        <div className="container">
          <div className="zoo-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>zooplus search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes site search, species and life-stage filters, brand pages, price sorting and repeat-order habit. Ranking without core pack sizes in stock is theatre.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="zoo-closing">Specialist search and web search are different disciplines in every language. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  zoo-page">
        <div className="container">
          <div className="zoo-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>zooplus advertising &amp; paid growth</h2>
            <p className="lead">Promotional mechanics depend on route, category and country. Trial packs, multipacks, saver and repeat offers usually beat a site-wide shout.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="zoo-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft zoo-page">
        <div className="container">
          <div className="zoo-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; pet creative</h2>
            <p className="lead">The photograph is the shelf, the label and the shop assistant at once. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="zoo-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="zoo-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="zoo-bullets-card">
            <div className="zoo-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="zoo-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section zoo-page zoo-navy">
        <div className="container">
          <div className="zoo-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; repeat-basket optimization</h2>
            <p className="lead">You do not control checkout, thresholds or the country shop, so conversion is upstream: right recipe, right pack, credible price per kilo and delivery that arrives intact.</p>
          </div>
          <div className="zoo-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="zoo-journey-item">
                <h4 className="zoo-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right zoo-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="zoo-conv-grid">
            {conversionCards.map((c) => (
              <article className="zoo-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list zoo-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="zoo-closing zoo-closing-navy">A subscription-style reorder is a promise that the same recipe arrives, in date and intact, every month. Keep it and price matters less; break it once and nothing else matters.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  zoo-page">
        <div className="container">
          <div className="zoo-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Stockouts on staples, split sacks, short-dated food and country-level delivery failures decide whether repeat buyers stay.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section zoo-page">
        <div className="container">
          <div className="zoo-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, seasons &amp; European peaks</h2>
            <p className="lead">The calendar runs on puppy and kitten time, parasites and moulting, summer travel and cooling, autumn indoor and aquarium projects, Black Week and Christmas — with local dates and weather.</p>
          </div>
          <div className="zoo-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="zoo-timeline-item">
                <h4 className="zoo-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right zoo-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="zoo-ops-grid">
            {campaignCards.map((c) => (
              <article className="zoo-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="zoo-closing">Black Week pet baskets are heavy. Capacity, packaging and staple stock planned months ahead beat a deeper code in November.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft zoo-page">
        <div className="container">
          <div className="zoo-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our zooplus growth process</h2>
            <p className="lead">Six steps, with route, feed file and country economics before catalogue volume. Translating a range nobody has agreed to list is the expensive order.</p>
          </div>
          <div className="zoo-steps-grid">
            {steps.map((st) => (
              <article className="zoo-step-card" key={st.num}>
                <p className="zoo-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="zoo-closing">Scaling an undocumented catalogue into more languages only multiplies the questions. Route, feed file and country economics first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section zoo-page">
        <div className="container">
          <div className="zoo-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>zooplus services by business goal</h2>
            <p className="lead">Start from the outcome: a first market, a defended staple, or repeat revenue that does not need a promotion every month.</p>
          </div>
          <div className="zoo-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`zoo-compare-row${i % 2 === 1 ? " zoo-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft zoo-page">
        <div className="container">
          <div className="zoo-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for zooplus</h2>
            <p className="lead">Eight reasons you can check. Ask us what changes between Germany, France and Poland for your exact pack — that is the job.</p>
          </div>
          <div className="zoo-why-grid">
            {whyUs.map((w) => (
              <article className="zoo-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section zoo-page">
        <div className="container">
          <div className="zoo-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>zooplus results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for pet food, litter and accessories across Europe — directional outcomes only, never guaranteed results or guaranteed listing. Full write-ups on the case studies page.</p>
          </div>
          <div className="zoo-case-grid">
            {cases.map((c) => (
              <article className="zoo-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="zoo-case-sub">{c.sub}</p>
                <Image className="zoo-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="zoo-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="zoo-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="zoo-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="zoo-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="zoo-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="zoo-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="zoo-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row zoo-case-btns">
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
      <section className="section zoo-page">
        <div className="container">
          <div className="zoo-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>zooplus FAQs</h2>
            <p className="lead">Eight questions that come up in most zooplus conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section zoo-page final-cta-blue zoo-cta">
        <div className="container">
          <h2>Find out whether your brand travels as well as it sells at home</h2>
          <p className="lead">Book a zooplus audit. We will review the realistic route for your category, feed documentation, country-by-country pack and price architecture, heavy delivery and repeat economics, and tell you which markets to enter first — whether or not you hire us.</p>
          <div className="btn-row zoo-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a zooplus audit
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
