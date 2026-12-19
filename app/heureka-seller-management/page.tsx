import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Heureka Seller Management Agency | Czech & Slovak Marketplace Growth",
  description: "Heureka seller management for Czechia, Slovakia and CEE: XML feed quality, price-comparison and marketplace trading, Verified by Customers ratings, local language, VAT, delivery and CPC economics.",
  alternates: { canonical: "https://dazzlecommerce.com/heureka-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/heureka-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Heureka Seller Management Agency | Czech & Slovak Marketplace Growth",
    description: "Heureka seller management for Czechia, Slovakia and CEE: XML feed quality, price-comparison and marketplace trading, Verified by Customers ratings, local language, VAT, delivery and CPC economics.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Heureka Seller Management Agency | Czech & Slovak Marketplace Growth",
    description: "Heureka seller management for Czechia, Slovakia and CEE: XML feed quality, price-comparison and marketplace trading, Verified by Customers ratings, local language, VAT, delivery and CPC economics.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Heureka a marketplace or a price comparison site?",
    "a": "Both. Heureka.cz and Heureka.sk began as price-comparison and shopping-advice sites sending shoppers to e-shops, and Heureka Marketplace lets customers buy directly on Heureka from participating shops. Most sellers should plan for comparison visibility and marketplace trading together."
  },
  {
    "q": "Which countries does Heureka cover?",
    "a": "Heureka itself serves Czechia and Slovakia, and the Heureka Group runs sister comparison sites in markets including Hungary, Romania, Bulgaria, Slovenia, Croatia, Serbia and Bosnia and Herzegovina. Each market has its own language, currency and habits, so we sequence them rather than copying one feed everywhere."
  },
  {
    "q": "How do Heureka fees work?",
    "a": "Comparison visibility generally runs on cost-per-click pricing that varies by category and position, while marketplace sales carry commission-style costs. Exact rates depend on category and your agreement, so we model cost per order on your actual click and conversion data before scaling spend."
  },
  {
    "q": "Why does the XML feed matter so much?",
    "a": "Your feed is your shop window: titles, EANs, categories, prices, delivery costs and availability decide whether products match Heureka's catalogue and where they rank. Missing EANs and stale stock are the two most common reasons good products never compete."
  },
  {
    "q": "What is Verified by Customers?",
    "a": "Heureka's customer-review programme: buyers rate shops after purchase, and the rating and certificate are shown beside your offers. On a comparison site, a weak rating loses clicks even at the best price, so service and delivery discipline are marketing."
  },
  {
    "q": "What do we need as a foreign seller?",
    "a": "Plan for local-language listings and support, correct VAT treatment for Czech and Slovak consumer sales, delivery times that survive comparison with local shops, pickup-point options where shoppers expect them, and a returns route that does not punish the buyer. We check your position before any feed goes live."
  },
  {
    "q": "Who owns the Heureka account and feed?",
    "a": "You do, always. The shop account, feed, ratings and trading history sit with your business. We operate with the access you grant, and documentation stays with you."
  },
  {
    "q": "Can you run Heureka alongside Allegro and local marketplaces?",
    "a": "Yes. One clean product feed can serve Heureka, Allegro and other CEE channels, with pricing and delivery promises localised per market. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-scale-balanced",
    "value": "Comparison",
    "label": "Price and rating"
  },
  {
    "icon": "fa-solid fa-cart-shopping",
    "value": "Marketplace",
    "label": "Buy on Heureka"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "CZ / SK",
    "label": "Local language first"
  },
  {
    "icon": "fa-solid fa-rss",
    "value": "XML feed",
    "label": "Data decides visibility"
  }
];

const heroChecks = [
  "Honest model first: Heureka compares you in public — delivered price, availability and rating — so a weak feed or slow cross-border delivery loses before marketing starts",
  "XML feed, product matching and category data treated as the catalogue, because unmatched products simply do not compete",
  "CPC and marketplace economics modelled after clicks, commission, delivery, returns and VAT, in koruna and euros, not in hope"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Feed full of holes",
    "body": "Missing EANs, categories and delivery costs, so products never match."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Stale stock and prices",
    "body": "Clicks bought for products that are gone or repriced, ratings following."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "English listings in Prague",
    "body": "Titles and support in the wrong language for Czech and Slovak shoppers."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Delivered price uncompetitive",
    "body": "Cheap product, expensive cross-border shipping, compared in public."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "CPC spend unmeasured",
    "body": "Clicks rising with no cost-per-order view by category."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Rating left to chance",
    "body": "Verified by Customers scores drifting while rivals collect reviews."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Slow delivery promises",
    "body": "Local shops offering tomorrow, you offering next week."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "No pickup points",
    "body": "Delivery options missing the way Czech shoppers actually collect parcels."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "VAT and invoicing gaps",
    "body": "Consumer VAT, currency and invoice expectations handled late."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Returns across a border",
    "body": "Buyers facing expensive foreign returns and saying so in reviews."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Peak season missed",
    "body": "Black Friday and Christmas arriving with an unrefreshed feed."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "One feed, every country",
    "body": "Czech data copied to Slovakia and beyond, errors included."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Heureka Account Management",
    "body": "Shop setup, feed ownership and the weekly trading rhythm in CZ and SK.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Feed & Catalog Management",
    "body": "XML feed quality, EAN matching, categories and delivery data done properly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Heureka SEO & Comparison Visibility",
    "body": "Product matching and position work for how shoppers compare.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "CPC & Paid Growth",
    "body": "Click bidding and product ads managed to cost per order, not clicks.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Marketplace Trading",
    "body": "Heureka Marketplace offers, orders and service standards run daily."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Localisation & Creative",
    "body": "Czech and Slovak copy, imagery and shop presentation that feel local.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Delivered price, delivery options and rating work that win comparisons.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & CEE Expansion",
    "body": "Cost per order by category, plus a sequenced route across the group.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Competitor price, delivery and rating analysis by category",
      "Keyword research in Czech and Slovak",
      "Category, EAN and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles in local language with model and key specification clear",
      "EANs and manufacturer codes on every product that has them",
      "Delivery costs, times and pickup options stated exactly",
      "Availability that updates before shoppers are disappointed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Feed structured to Heureka's category architecture",
      "Variants shoppers can compare like for like",
      "Separate feeds per country, currency and language",
      "Core range versus seasonal and promotional lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Unmatched-product reports worked weekly",
      "Click and conversion tracking by product",
      "Rating and review reasons feeding fixes",
      "Continuous feed updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Shop account and feed health management",
    "Stock and price accuracy checks before peak weekends",
    "Competitor delivered-price monitoring"
  ],
  [
    "Marketplace order and dispatch discipline",
    "Customer support in Czech and Slovak",
    "Returns route and refund speed monitoring"
  ],
  [
    "CPC budgets and position maintenance",
    "Reporting on cost per order and net margin",
    "Weekly optimization ordered by clicks wasted"
  ]
];

const organicLists: string[][] = [
  [
    "Product matching through EANs and clean titles",
    "Category placement and attribute completeness",
    "Delivered price position, shipping included"
  ],
  [
    "Availability and delivery speed signals",
    "Verified by Customers rating as a ranking input",
    "Review volume on core products"
  ],
  [
    "Local-language terms shoppers actually type",
    "Seasonal ranges refreshed ahead of peak",
    "Competitor tracking by category and country"
  ]
];

const paidLists: string[][] = [
  [
    "CPC bidding by category margin, not ego",
    "Product ads and promotional placements where eligible",
    "Spend paused on out-of-stock lines automatically"
  ],
  [
    "Black Friday and Christmas click budgets planned",
    "Marketplace offers supported where they convert better",
    "Clearance clicks separated from core range"
  ],
  [
    "Budget split across CZ, SK and other CEE markets",
    "Creative and shop presentation in local language",
    "Paid measured on cost per order after returns"
  ]
];

const healthLists: string[][] = [
  [
    "Verified by Customers rating and review monitoring",
    "Feed errors, unmatched products and stale data",
    "Dispatch, delivery and pickup performance"
  ],
  [
    "Returns and refund times by country",
    "CPC cost per order by category",
    "Stock accuracy against the feed"
  ],
  [
    "VAT, invoicing and consumer-law checks",
    "Price position against local rivals",
    "Exception reporting, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-hero.webp",
    "alt": "Consumer electronics arranged for price comparison",
    "title": "Electronics comparison"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "A furnished living room for home and garden ranges",
    "title": "Home & garden"
  },
  {
    "img": "/images/uk-ind-beauty.webp",
    "alt": "Beauty and skincare products on shelves",
    "title": "Health & beauty"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Clothing rails in a bright fashion studio",
    "title": "Fashion ranges"
  },
  {
    "img": "/images/uk-ind-sports.webp",
    "alt": "People training with sports equipment",
    "title": "Sports & outdoor"
  },
  {
    "img": "/images/aut-fitment.webp",
    "alt": "Automotive parts checked for correct fitment",
    "title": "Auto parts data"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Jewellery presented for an online shop",
    "title": "Jewellery & watches"
  },
  {
    "img": "/images/iex-customs.webp",
    "alt": "Cross-border parcels and customs paperwork in a warehouse",
    "title": "Cross-border delivery"
  }
];

const creativeLists: string[][] = [
  [
    "Clean product imagery that matches the catalogue",
    "Specification graphics in Czech and Slovak",
    "What's-in-the-box and pack-count visuals",
    "Shop logo and presentation to Heureka standards"
  ],
  [
    "Delivery and pickup information designed to be read",
    "Seasonal campaign creative per market",
    "Rating and trust signals used honestly",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Compare prices",
  "Rating check",
  "Delivery check",
  "Buy again locally"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Delivered price competitive, shipping included",
      "Range matched to local demand, not home-market leftovers",
      "CPC spent where margin survives"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Feed data complete and current",
      "Delivery and pickup options clear",
      "Stock promises kept"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Verified by Customers rating protected",
      "Local-language support that answers",
      "Returns that do not punish the buyer"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal reasons to return",
      "Marketplace convenience where it converts",
      "Trust built market by market"
    ]
  }
];

const campaignTimeline = [
  "Feed audit",
  "Localise",
  "Match products",
  "Season launch",
  "Peak",
  "Expand CEE"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The CEE Calendar",
    "items": [
      "Black Friday, Christmas, back to school and local seasonal peaks",
      "Stock and courier capacity planned per country",
      "Delivery cut-offs communicated honestly"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Price and delivery offers modelled after CPC and returns",
      "Position bidding raised only where margin allows",
      "Competitor delivered prices watched daily in peak"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Click budgets scaled for event windows",
      "Feed refreshed and matched ahead of peak",
      "Marketplace offers ready for direct buyers"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak Truth",
    "items": [
      "Cost per order after clicks, commission and returns",
      "Rating movement through peak",
      "Next country chosen on evidence"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Feed quality, matching, delivered price, rating, VAT and delivery readiness. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local keyword and competitor research, plus a cost-per-order model per category."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan for CZ and SK first, with CEE sequencing and named owners."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix the feed, localisation and delivery before raising CPC bids."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns timed to peak, spend behind matched, in-stock products."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Rating, feed health and cost per order monitored weekly, then the next market."
  }
];

const fitRows = [
  {
    "goal": "Enter Czechia or Slovakia",
    "fit": "Localisation, VAT, delivery and feed readiness before launch."
  },
  {
    "goal": "Fix an unmatched feed",
    "fit": "EANs, categories and titles worked product by product."
  },
  {
    "goal": "Cut cost per order",
    "fit": "CPC bidding by margin and stock, waste paused."
  },
  {
    "goal": "Improve your rating",
    "fit": "Delivery, support and returns discipline behind the reviews."
  },
  {
    "goal": "Win Christmas peak",
    "fit": "Feed, stock and click budgets planned a quarter out."
  },
  {
    "goal": "Add marketplace sales",
    "fit": "Heureka Marketplace offers run to service standards."
  },
  {
    "goal": "Compete with local shops",
    "fit": "Delivered price and pickup options that survive comparison."
  },
  {
    "goal": "Expand across CEE",
    "fit": "Sister sites sequenced by language, logistics and demand."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Comparison-First Focus",
    "body": "Shoppers see your price, rating and delivery beside every rival; we build for that page."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Readiness",
    "body": "Language, VAT and delivery gaps named before you buy a single click."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Feed Discipline",
    "body": "EANs and stock accuracy treated as revenue work, not IT admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Verified by Customers scores monitored weekly, because they move clicks."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Peak planned per country, delivery cut-offs included."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Cost per order by product drives bids and range."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Margin after clicks, commission and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Heureka beside Allegro and other CEE channels on one clean feed."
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
    "name": "Electronics E-Shop",
    "sub": "Worked example — feed and matching",
    "img": "/images/elc-specification.webp",
    "alt": "An electronics product shown with its key specifications",
    "gallery": "XML feed rebuild",
    "challenge": "A large catalogue with missing EANs, so most products never matched Heureka's comparison pages.",
    "services": "Feed management, matching and CPC.",
    "strategy": "EAN and category cleanup, local titles, delivery data exact, bids by category margin.",
    "result": "The measure of success: matched products and cost per order, not feed size.",
    "metrics": [
      {
        "value": "Track",
        "label": "Match rate"
      },
      {
        "value": "Track",
        "label": "Cost per order"
      },
      {
        "value": "Track",
        "label": "Rating"
      }
    ]
  },
  {
    "name": "Home & Garden Seller",
    "sub": "Worked example — cross-border entry",
    "img": "/images/fur-hero.webp",
    "alt": "A calm living room with garden windows",
    "gallery": "Czech market launch plan",
    "challenge": "A foreign seller priced well but delivered slowly, in English, with painful returns.",
    "services": "Localisation, logistics and marketplace setup.",
    "strategy": "Czech listings and support, pickup options, VAT sorted and a local returns route.",
    "result": "The measure of success: conversion against local shops and a rating that holds through peak.",
    "metrics": [
      {
        "value": "Track",
        "label": "Conversion"
      },
      {
        "value": "Track",
        "label": "Delivery time"
      },
      {
        "value": "Track",
        "label": "Returns"
      }
    ]
  },
  {
    "name": "Beauty Range",
    "sub": "Worked example — CEE sequencing",
    "img": "/images/bty-hero.webp",
    "alt": "Beauty tubes and bottles arranged on shelves",
    "gallery": "Multi-country feed plan",
    "challenge": "One Czech feed copied into Slovakia and beyond, currencies and errors included.",
    "services": "Country feeds, CPC and analytics.",
    "strategy": "Separate localised feeds, budgets by proven demand, next market chosen on cost per order.",
    "result": "The measure of success: each country profitable after clicks before the next opens.",
    "metrics": [
      {
        "value": "Track",
        "label": "Margin by country"
      },
      {
        "value": "Track",
        "label": "CPC waste"
      },
      {
        "value": "Track",
        "label": "Review volume"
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
    <div className="heu-card-head">
      <span className="heu-tile heu-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="heu-list-card">
      <div className="heu-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function HeurekaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero heu-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Heureka Seller Management</Pill>
              <h1>Heureka Seller Management for Czech, Slovak and CEE Growth</h1>
              <p className="lead">Heureka is where Czech and Slovak shoppers check before they buy: a price-comparison and shopping-advice platform with a marketplace built in, and sister sites across Central and Eastern Europe. Your feed quality, delivered price, stock accuracy and customer rating are compared in public, line by line, against every rival shop. We run the feed, the bidding and the marketplace operation in local language — and we are blunt about the VAT, delivery and returns work a foreign seller must do first.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row heu-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Heureka audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="heu-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/international-ecommerce-expansion-hero.webp" alt="A team planning expansion into new European markets with maps and data" width={1920} height={1280} priority />
              </div>
              <div className="heu-hero-stats">
                {heroStats.map((s) => (
                  <div className="heu-hero-stat" key={s.label}>
                    <span className="heu-hero-stat-icon">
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
      <section className="section heu-page">
        <div className="container">
          <div className="heu-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
            <h2>Heureka seller challenges we solve</h2>
            <p className="lead">Heureka rewards complete data, honest delivered prices and service shoppers rate well. Most stalled sellers have a feed, language or delivery problem long before advertising is the issue.</p>
          </div>
          <div className="heu-prob-grid">
            {problems.map((pr) => (
              <article className="heu-prob-card" key={pr.title}>
                <span className="heu-tile heu-tile-orange heu-tile-lg">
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
      <section className="section section-soft heu-page">
        <div className="container">
          <div className="heu-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
            <h2>Our Heureka services</h2>
            <p className="lead">Eight services covering comparison and marketplace together. Feed quality and local readiness gate everything else, so that is where the work starts.</p>
          </div>
          <div className="heu-services-grid">
            {services.map((sv) => (
              <article className="heu-service-card" key={sv.num}>
                <p className="heu-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="heu-closing">Selling across CEE too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft heu-page">
        <div className="container">
          <div className="heu-head">
            <Pill icon="fa-solid fa-globe" center>Operations</Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Stock accuracy and rating protection are the two things that most often hold a shop back here.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="heu-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Heureka.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section heu-page">
        <div className="container">
          <div className="heu-head">
            <Pill icon="fa-solid fa-box-open" center>Catalog</Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">The XML feed is the catalogue: matching, categories and delivery data decide whether products compete at all.</p>
          </div>
          <div className="heu-ops-grid">
            {catalogCards.map((c) => (
              <article className="heu-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="heu-closing">On the last few feeds we audited, missing EANs hid more revenue than any bidding problem. Matching first is usually the cheapest growth available.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft heu-page">
        <div className="container">
          <div className="heu-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>Organic</Pill>
            <h2>Heureka search &amp; organic visibility</h2>
            <p className="lead">Heureka discovery mixes product comparison, search, categories and ratings. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="heu-closing">Comparison search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  heu-page">
        <div className="container">
          <div className="heu-head">
            <Pill icon="fa-solid fa-bullseye" center>Paid</Pill>
            <h2>Heureka advertising &amp; paid growth</h2>
            <p className="lead">Paid levers centre on CPC position, product ads and seasonal campaigns. Cost per order matters more than click volume.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="heu-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft heu-page">
        <div className="container">
          <div className="heu-head">
            <Pill icon="fa-solid fa-camera" center>Creative</Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation has to feel local and compare cleanly. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="heu-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="heu-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="heu-bullets-card">
            <div className="heu-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="heu-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section heu-page heu-navy">
        <div className="container">
          <div className="heu-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Conversion</Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">Comparison shoppers decide on delivered price, rating and delivery — optimization means winning those three lines honestly.</p>
          </div>
          <div className="heu-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="heu-journey-item">
                <h4 className="heu-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right heu-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="heu-conv-grid">
            {conversionCards.map((c) => (
              <article className="heu-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list heu-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="heu-closing heu-closing-navy">Winning the click with a price your delivery then ruins is the classic Heureka own goal. Delivered price is the price.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  heu-page">
        <div className="container">
          <div className="heu-head">
            <Pill icon="fa-solid fa-shield-halved" center>Health</Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Feed errors, ratings and delivery performance affect clicks and standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section heu-page">
        <div className="container">
          <div className="heu-head">
            <Pill icon="fa-solid fa-compass" center>Campaigns</Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The CEE calendar concentrates around Black Friday, Christmas and back to school, with delivery cut-offs that differ by country.</p>
          </div>
          <div className="heu-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="heu-timeline-item">
                <h4 className="heu-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right heu-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="heu-ops-grid">
            {campaignCards.map((c) => (
              <article className="heu-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="heu-closing">Peak is won on a matched feed and honest cut-offs, not on bidding harder in December.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft heu-page">
        <div className="container">
          <div className="heu-head">
            <Pill icon="fa-solid fa-diagram-project" center>How It Works</Pill>
            <h2>Our Heureka growth process</h2>
            <p className="lead">Six steps. Feed and local readiness sit at the front, because CPC spend only amplifies whatever data is already there.</p>
          </div>
          <div className="heu-steps-grid">
            {steps.map((st) => (
              <article className="heu-step-card" key={st.num}>
                <p className="heu-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="heu-closing">Buying clicks for unmatched or out-of-stock products is the most common wasted spend here. The feed comes first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section heu-page">
        <div className="container">
          <div className="heu-head">
            <Pill icon="fa-solid fa-map-location-dot" center>Fit</Pill>
            <h2>Heureka services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most shops need two of these, not eight.</p>
          </div>
          <div className="heu-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`heu-compare-row${i % 2 === 1 ? " heu-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft heu-page">
        <div className="container">
          <div className="heu-head">
            <Pill icon="fa-solid fa-award" center>Why Us</Pill>
            <h2>Why choose us for Heureka</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="heu-why-grid">
            {whyUs.map((w) => (
              <article className="heu-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section heu-page">
        <div className="container">
          <div className="heu-head">
            <Pill icon="fa-solid fa-chart-line" center>Proof</Pill>
            <h2>Heureka results &amp; case studies</h2>
            <p className="lead">Three worked examples showing how we approach Heureka and what we measure. They are illustrations of method, not claimed client results — full write-ups of client work sit on the case studies page.</p>
          </div>
          <div className="heu-case-grid">
            {cases.map((c) => (
              <article className="heu-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="heu-case-sub">{c.sub}</p>
                <Image className="heu-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="heu-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="heu-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="heu-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="heu-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="heu-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="heu-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="heu-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row heu-case-btns">
            <Link className="btn" href="/case-studies/">Read the full case studies</Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section heu-page">
        <div className="container">
          <div className="heu-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>Heureka FAQs</h2>
            <p className="lead">Eight questions that come up in most Heureka conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section heu-page final-cta-blue heu-cta">
        <div className="container">
          <h2>Find out what your shop could do on Heureka</h2>
          <p className="lead">Book a Heureka audit. We will review feed quality, product matching, delivered price, rating, CPC economics, VAT and delivery readiness, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row heu-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Heureka audit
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
