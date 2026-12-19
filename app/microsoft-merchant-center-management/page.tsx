import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Microsoft Merchant Center Management | Bing Shopping Product Feeds",
  description: "Microsoft Merchant Center management: Bing Shopping product feeds, Microsoft Advertising Shopping campaigns, eligibility, disapprovals and feed quality.",
  alternates: { canonical: "https://dazzlecommerce.com/microsoft-merchant-center-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/microsoft-merchant-center-management/",
    siteName: "Dazzle Commerce",
    title: "Microsoft Merchant Center Management | Bing Shopping Product Feeds",
    description: "Microsoft Merchant Center management: Bing Shopping product feeds, Microsoft Advertising Shopping campaigns, eligibility, disapprovals and feed quality.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Microsoft Merchant Center Management | Bing Shopping Product Feeds",
    description: "Microsoft Merchant Center management: Bing Shopping product feeds, Microsoft Advertising Shopping campaigns, eligibility, disapprovals and feed quality.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Microsoft Merchant Center a marketplace?",
    "a": "No. It is the product-feed system inside Microsoft Advertising that powers Shopping ads and, where available, free product listings across Bing and Microsoft surfaces. There is no Microsoft checkout for your goods: the shopper clicks through and buys on your store, so your site still has to convert."
  },
  {
    "q": "How big is the traffic compared with Google?",
    "a": "Smaller, in most markets and categories — and we will not pretend otherwise. The case is different: Bing and Edge reach shoppers, often on desktop and at work, that your Google spend may not, frequently with less auction pressure. It is an increment, not a replacement."
  },
  {
    "q": "Which countries and languages are eligible?",
    "a": "Shopping campaigns and free listings are available in a defined set of countries and languages that changes over time, and your store, currency, shipping and tax setup must match the target market. We verify current eligibility before building feeds."
  },
  {
    "q": "Are free listings guaranteed?",
    "a": "No. Free product listings availability varies by country and program, and showing depends on feed quality, policy and relevance. Paid Shopping campaigns give you control; free listings are a bonus to qualify for, not a plan."
  },
  {
    "q": "Can we import our Google feed or campaigns?",
    "a": "Often as a starting point — Microsoft offers import tools for Google campaigns and similar feed formats — but a raw import carries over Google's structure, tracking and mistakes. We import, then rebuild settings, budgets and tracking for Microsoft's auction."
  },
  {
    "q": "What gets products disapproved?",
    "a": "Mismatched price or availability, missing identifiers, prohibited or restricted categories, poor images, shipping and tax gaps, and landing pages that disagree with the feed. Most disapprovals are data arguments between your feed and your store."
  },
  {
    "q": "How do costs generally work?",
    "a": "No marketplace commission: you pay for advertising clicks in Shopping campaigns, plus your feed tooling and management. Cost per click varies by category and competition, so we judge it on profitable revenue, not cheap clicks."
  },
  {
    "q": "What tracking do we need?",
    "a": "Microsoft's UET tag with conversion and revenue events, clean UTMs and consent handled properly, so bidding learns from sales rather than visits. Without revenue tracking, optimisation is guesswork with a dashboard."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-rss",
    "value": "Feed first",
    "label": "Data decides visibility"
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "value": "Bing Shopping",
    "label": "Ads and listings"
  },
  {
    "icon": "fa-solid fa-arrow-up-right-from-square",
    "value": "Your checkout",
    "label": "Not a marketplace"
  },
  {
    "icon": "fa-solid fa-plus",
    "value": "Incremental",
    "label": "Reach beyond Google"
  }
];

const heroChecks = [
  "Not a checkout marketplace: Microsoft Merchant Center feeds Bing Shopping ads and eligible free listings, and the shopper buys on your store — so feed and landing page are run as one system",
  "Honest scale: traffic is smaller than Google in most markets, and free-listing and country eligibility vary, so we verify both before promising reach",
  "Disapprovals treated as data defects — price, availability, identifiers, shipping, tax and images reconciled between feed and store, with UET revenue tracking underneath"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Expecting a marketplace",
    "body": "Waiting for Microsoft orders that were always meant to land on your store."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "A Google import nobody checked",
    "body": "Budgets, tracking and structure copied into a different auction untouched."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Feed and store disagreeing",
    "body": "Price, sale price or stock in the feed that the landing page contradicts."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Missing GTINs and identifiers",
    "body": "Products Microsoft cannot confidently match to a search."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Shipping and tax left vague",
    "body": "Delivered cost unclear, so listings are limited or disapproved."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Titles written for humans only",
    "body": "No brand, size, material or model where the match is decided."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Images with badges and clutter",
    "body": "Promotional overlays and lifestyle shots where a clean product was needed."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "No revenue tracking",
    "body": "UET firing page views while bidding optimises toward visits."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Country and currency mismatches",
    "body": "Feeds aimed at markets the store cannot ship or price for."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Restricted lines in the feed",
    "body": "Categories that policy will never approve, dragging account health."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Sale prices that never end",
    "body": "Promotions in the feed long after the store moved on."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Judging it against Google volume",
    "body": "A profitable increment killed for not being the main channel."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Merchant Center & Feed Management",
    "href": "/ecommerce-management/",
    "body": "Store, catalogues, eligibility, disapprovals and the daily health of every feed."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Product Data Optimization",
    "body": "Titles, identifiers, attributes, images, shipping and tax for Bing Shopping."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Free Listings & Discovery",
    "href": "/ecommerce-seo/",
    "body": "Eligible free product listings qualified for, where country and program allow."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Shopping Campaign Management",
    "href": "/ecommerce-ppc/",
    "body": "Microsoft Advertising Shopping campaigns structured by margin, not by import."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Promotions & Seasonal Feeds",
    "body": "Sale prices, promotions and seasonal ranges timed to the retail calendar."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Product Imagery & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Clean, compliant product images that win the click on a results page."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Landing Page & Conversion",
    "href": "/conversion-rate-optimization/",
    "body": "The store page the click lands on, matched to the feed that sent it."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Search Expansion",
    "href": "/ecommerce-marketing/",
    "body": "Incremental revenue by campaign, plus a route across Google, marketplaces and your store."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Search demand on Bing by category, country and device",
      "Competitor offers and delivered-price analysis",
      "Eligibility mapping: countries, languages, restricted categories, shipping and tax"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Feed Content",
    "items": [
      "Titles with brand, product, key attribute and size or model",
      "GTIN, MPN and brand identifiers completed honestly",
      "Descriptions, materials and variants structured, not stuffed",
      "Shipping, returns and tax data that match the store"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Catalogues and feeds separated by country and language",
      "Variants grouped so size and colour show correctly",
      "Custom labels by margin, season and stock depth",
      "Restricted and unprofitable lines excluded deliberately"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Disapprovals, impressions and revenue tracked by product",
      "Price and availability sync checked, not assumed",
      "Titles and images tested where volume allows",
      "Feed refreshed ahead of every retail season"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — stores, catalogues and eligibility",
    "Feed, identifier and attribute maintenance included",
    "Delivered-price monitoring across search competitors"
  ],
  [
    "Disapproval triage with root causes, not resubmission roulette",
    "Price, stock and shipping sync monitoring",
    "UET tracking and conversion-health checks"
  ],
  [
    "Promotion and seasonal feed maintenance",
    "Reporting on incremental revenue and cost of sale",
    "Optimization queued weekly and prioritised by revenue at risk"
  ]
];

const organicLists: string[][] = [
  [
    "Free listing eligibility by country and program",
    "Titles and attributes built for Bing matching",
    "Identifier completeness, which feeds product understanding"
  ],
  [
    "Category and variant structure done properly",
    "Clean imagery as a click-through factor",
    "Ratings and reviews where programs support them"
  ],
  [
    "Delivered price against comparable offers",
    "Seasonal data refreshed before peak",
    "Competitor tracking across search surfaces"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign structure by margin, category and stock",
    "Shopping bids and budgets set for Microsoft's auction",
    "Audience and device adjustments where data supports them"
  ],
  [
    "Timing built around retail peaks and pay cycles",
    "Promotions and sale prices synced with the store",
    "New lines tested without starving proven sellers"
  ],
  [
    "Spend modelled against margin and return rate",
    "Budget split across Microsoft, Google and marketplaces",
    "Advertising measured on profitable revenue, not clicks"
  ]
];

const healthLists: string[][] = [
  [
    "Disapproval and limited-performance monitoring",
    "Feed status — expired, stale or mismatched products",
    "Price, availability and shipping sync checks"
  ],
  [
    "Tracking health: UET, revenue and consent",
    "Stock depth on advertised lines",
    "Delivered-price monitoring across search"
  ],
  [
    "Policy maintenance: restricted lines, claims and landing pages",
    "Retail calendar and feed-expiry awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ecommerce-growth-assessment-shopper.webp",
    "alt": "Hands browsing black shoes on a laptop shopping page",
    "title": "Shopping results"
  },
  {
    "img": "/images/ecommerce-web-design-product-template.webp",
    "alt": "A laptop showing a backpack product page beside a notebook",
    "title": "Landing pages"
  },
  {
    "img": "/images/ecommerce-creative-content-product-images.webp",
    "alt": "A white photo studio with lights, a chair and plants",
    "title": "Clean product imagery"
  },
  {
    "img": "/images/ecommerce-seo-hero.webp",
    "alt": "A tablet showing blue bar charts and performance graphs",
    "title": "Campaign performance"
  },
  {
    "img": "/images/ecommerce-growth-assessment-statistics.webp",
    "alt": "Printed financial reports with charts and a calculator",
    "title": "Margin & budgets"
  },
  {
    "img": "/images/ecommerce-web-design-funnel-analysis.webp",
    "alt": "A laptop with bar charts on a desk with coffee and headphones",
    "title": "Funnel analysis"
  },
  {
    "img": "/images/ecommerce-growth-assessment-checkout.webp",
    "alt": "A laptop showing an online bag review page",
    "title": "Your checkout"
  },
  {
    "img": "/images/ecommerce-audit-conversion.webp",
    "alt": "A woman holding a card while shopping on a laptop",
    "title": "The click that buys"
  }
];

const creativeLists: string[][] = [
  [
    "Clean product images on plain backgrounds",
    "Variant imagery for every colour and size",
    "Scale and detail views behind the main image",
    "No badges, watermarks or promotional clutter"
  ],
  [
    "Seasonal imagery where policy allows",
    "Lifestyle context on the landing page, not the feed",
    "Consistent crops across the catalogue",
    "Short product clips where surfaces support them"
  ]
];

const journeyLabels = [
  "Bing search",
  "Product compared",
  "Click to store",
  "Your checkout"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Delivered price against the results page",
      "Hero lines beside long-tail catalogue",
      "Promotions synced, never invented in the feed"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Clean imagery that survives comparison",
      "Title, price and shipping in plain sight",
      "Stock kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Feed and landing page in agreement",
      "Clear delivery and returns on arrival",
      "Reviews and ratings where eligible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Remarketing audiences built from UET",
      "Repeat categories budgeted separately",
      "Habit built on your store, not the ad"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Eligibility & feed",
  "Catalogue ready",
  "Campaign launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Retail Calendar",
    "items": [
      "Spring, back to school, Black Friday, Christmas and January sales, by country",
      "Ranges built around search demand, not only store plans",
      "Stock and budgets planned against peak auctions"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Sale prices and promotions synced with the store",
      "Budget cadence by margin and stock depth",
      "Delivered-price monitoring during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Spend scaled for approved, in-stock lines only",
      "Titles and imagery refreshed ahead of peak",
      "New lines tested inside seasonal demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Profitable revenue after ad spend and returns",
      "Incremental reach beyond Google, honestly measured",
      "Slow lines excluded before they drain budget"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Eligibility, feed health, disapprovals, tracking and landing pages. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Bing demand and competitor analysis, plus a margin model with click costs and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "Countries, catalogues and campaign structure, with feed owners named."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Identifiers, titles, shipping and UET fixed before spend is scaled."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Shopping campaigns and eligible free listings timed to the retail year."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Disapprovals and sync monitored weekly, then more countries where eligible."
  }
];

const fitRows = [
  {
    "goal": "Find incremental reach",
    "fit": "Bing demand in your category, measured before budgets move."
  },
  {
    "goal": "Fix disapprovals",
    "fit": "Feed and store reconciled, root causes removed."
  },
  {
    "goal": "Qualify for free listings",
    "fit": "Eligibility, data and policy handled where programs allow."
  },
  {
    "goal": "Import Google properly",
    "fit": "Structure and tracking rebuilt for Microsoft's auction."
  },
  {
    "goal": "Win a retail peak",
    "fit": "Feed, stock and budgets ready before Black Friday."
  },
  {
    "goal": "Protect account health",
    "fit": "Policy, sync and tracking monitoring with escalation."
  },
  {
    "goal": "Add a country",
    "fit": "Currency, shipping, tax and language answered first."
  },
  {
    "goal": "Unify search shopping",
    "fit": "One governed feed across Microsoft, Google and marketplaces."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Feed-First Thinking",
    "body": "We start from data quality, because no bid fixes a disapproved product."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Scale",
    "body": "Smaller than Google, often incremental — we sell it as what it is."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Identifiers and shipping treated as visibility, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Health",
    "body": "Disapprovals, sync and tracking monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Peaks planned while feeds can still be approved."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Revenue by product and margin drive bids."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Profit after ad spend and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Microsoft, Google, marketplaces and your store from one feed."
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
    "name": "Electronics retailer",
    "sub": "Microsoft — Shopping",
    "img": "/images/usa-ind-electronics.webp",
    "alt": "Dark shelves of headphones and cameras in a store",
    "gallery": "Identifier rebuild",
    "challenge": "Strong range invisible for missing GTINs and model data.",
    "services": "Feed data, disapprovals and campaign structure.",
    "strategy": "Identifiers completed, titles rebuilt, restricted lines excluded.",
    "result": "Approved products finally competing for Bing searches.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Disapprovals"
      },
      {
        "value": "Wider",
        "label": "Approved range"
      },
      {
        "value": "Cleaner",
        "label": "Tracking"
      }
    ]
  },
  {
    "name": "Audio brand",
    "sub": "Microsoft — Shopping",
    "img": "/images/ecommerce-creative-content-cadence-audio-product.webp",
    "alt": "White wireless earbuds against a pale background",
    "gallery": "Import, rebuilt",
    "challenge": "A raw Google import spending with Google's settings.",
    "services": "Campaign rebuild, UET revenue and budgets.",
    "strategy": "Structure by margin, device adjustments and honest sale prices.",
    "result": "Incremental sales at a cost the margin could carry.",
    "metrics": [
      {
        "value": "Healthier",
        "label": "Cost of sale"
      },
      {
        "value": "Steadier",
        "label": "Revenue"
      },
      {
        "value": "Clearer",
        "label": "Attribution"
      }
    ]
  },
  {
    "name": "Fitness store",
    "sub": "Microsoft — Shopping",
    "img": "/images/ecommerce-ppc-fitness-gear.webp",
    "alt": "Hands gripping heavy dumbbells in a dark gym",
    "gallery": "Peak readiness",
    "challenge": "January demand met with stale stock and expired promotions.",
    "services": "Feed sync, seasonal labels and peak budgets.",
    "strategy": "Stock and sale prices synced, hero lines protected.",
    "result": "Availability when resolution shoppers actually searched.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Stale listings"
      },
      {
        "value": "Earlier",
        "label": "Peak readiness"
      },
      {
        "value": "Larger",
        "label": "Basket size"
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
    <div className="mmc-card-head">
      <span className="mmc-tile mmc-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mmc-list-card">
      <div className="mmc-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MicrosoftMerchantCenterManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mmc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-bag-shopping">Microsoft Merchant Center Management</Pill>
              <h1>Microsoft Merchant Center Management for the Shoppers Google Misses</h1>
              <p className="lead">Microsoft Merchant Center is where your products enter Bing: the feed behind Microsoft Advertising Shopping campaigns and, where eligible, free product listings across Microsoft surfaces. It is not a checkout marketplace — the shopper compares on Bing and buys on your store. Traffic is smaller than Google in most markets, and that is the honest pitch: different shoppers, often desktop and at work, with auctions your Google budget never sees. We run feed, approvals, tracking and ads as one system.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mmc-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Microsoft feed audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mmc-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-ppc-hero.webp"
                  alt="A laptop showing a teal analytics dashboard on a dark desk"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mmc-hero-stats">
                {heroStats.map((s) => (
                  <div className="mmc-hero-stat" key={s.label}>
                    <span className="mmc-hero-stat-icon">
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
      <section className="section mmc-page">
        <div className="container">
          <div className="mmc-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Microsoft Merchant Center challenges we solve</h2>
            <p className="lead">Most underperforming Microsoft accounts are neglected Google imports: stale prices, missing identifiers, no revenue tracking. The channel gets blamed for the data.</p>
          </div>
          <div className="mmc-prob-grid">
            {problems.map((pr) => (
              <article className="mmc-prob-card" key={pr.title}>
                <span className="mmc-tile mmc-tile-orange mmc-tile-lg">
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
      <section className="section section-soft mmc-page">
        <div className="container">
          <div className="mmc-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Microsoft Merchant Center services</h2>
            <p className="lead">Eight services in the order visibility is earned: eligibility and feed health, product data, then free listings, Shopping campaigns and the landing page.</p>
          </div>
          <div className="mmc-services-grid">
            {services.map((sv) => (
              <article className="mmc-service-card" key={sv.num}>
                <p className="mmc-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mmc-closing">Running Google Merchant Center and marketplaces too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mmc-page">
        <div className="container">
          <div className="mmc-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Merchant Center account &amp; feed management</h2>
            <p className="lead">Daily operations on a feed that must agree with your store — price, stock, shipping, tax and policy, checked rather than assumed.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mmc-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with feed health in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mmc-page">
        <div className="container">
          <div className="mmc-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product feed &amp; catalog optimization</h2>
            <p className="lead">Titles, identifiers, attributes and images are the ad. In Shopping, missing data is not a conversion leak; it is invisibility.</p>
          </div>
          <div className="mmc-ops-grid">
            {catalogCards.map((c) => (
              <article className="mmc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mmc-closing">On many feeds we review, the GTINs exist in a supplier spreadsheet nobody connected. Joining that file up is cheaper than any bid increase.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mmc-page">
        <div className="container">
          <div className="mmc-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Free listings &amp; organic visibility on Bing</h2>
            <p className="lead">Free listings, where country and program allow, reward the same data quality as paid. We qualify you properly and promise nothing the program does not.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mmc-closing">Free listings and web search are different disciplines, and product data binds both. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mmc-page">
        <div className="container">
          <div className="mmc-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Shopping campaigns &amp; paid growth</h2>
            <p className="lead">Shopping campaigns give control of budget and structure in an auction smaller than Google's. Margin-based structure beats imported habits.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mmc-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page, always inside margin.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mmc-page">
        <div className="container">
          <div className="mmc-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; Shopping creative</h2>
            <p className="lead">Imagery must be clean, compliant and comparable at a glance. Eight asset types below, in the order they usually matter on a results page.</p>
          </div>
          <div className="mmc-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mmc-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mmc-bullets-card">
            <div className="mmc-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mmc-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mmc-page mmc-navy">
        <div className="container">
          <div className="mmc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; channel performance optimization</h2>
            <p className="lead">Microsoft sends the click; your store closes the sale. Conversion is the handoff: matched price, clear delivery and a page that keeps the feed's promise.</p>
          </div>
          <div className="mmc-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mmc-journey-item">
                <h4 className="mmc-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mmc-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mmc-conv-grid">
            {conversionCards.map((c) => (
              <article className="mmc-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mmc-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mmc-closing mmc-closing-navy">A click that lands on a matching price and clear delivery is worth more than a cheap click that bounces. Sync quietly out-earns bid tweaks.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  mmc-page">
        <div className="container">
          <div className="mmc-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Account health, policy &amp; approval monitoring</h2>
            <p className="lead">The monitoring layer. Disapprovals, stale feeds, sync errors and broken tracking cost more than any bid adjustment saves.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section mmc-page">
        <div className="container">
          <div className="mmc-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">The calendar runs on spring, back to school, Black Friday, Christmas and January — with feeds approved before the auction heats up.</p>
          </div>
          <div className="mmc-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mmc-timeline-item">
                <h4 className="mmc-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mmc-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mmc-ops-grid">
            {campaignCards.map((c) => (
              <article className="mmc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mmc-closing">Black Friday is won on approved feeds and honest stock prepared weeks earlier, not on budgets raised during the auction.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mmc-page">
        <div className="container">
          <div className="mmc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Microsoft Merchant Center growth process</h2>
            <p className="lead">Six steps, with eligibility and feed health deliberately first. Bidding on disapproved products is money spent in the wrong order.</p>
          </div>
          <div className="mmc-steps-grid">
            {steps.map((st) => (
              <article className="mmc-step-card" key={st.num}>
                <p className="mmc-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mmc-closing">Scaling spend on a broken feed only buys disapprovals faster. Data and tracking come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mmc-page">
        <div className="container">
          <div className="mmc-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Microsoft Merchant Center services by business goal</h2>
            <p className="lead">Start from the outcome: incremental reach, a clean feed, or a Google import rebuilt properly.</p>
          </div>
          <div className="mmc-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mmc-compare-row${i % 2 === 1 ? " mmc-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mmc-page">
        <div className="container">
          <div className="mmc-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Microsoft Merchant Center</h2>
            <p className="lead">Eight reasons you can check. Ask us how much smaller Bing is in your category — an honest answer there tells you more than a portfolio.</p>
          </div>
          <div className="mmc-why-grid">
            {whyUs.map((w) => (
              <article className="mmc-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mmc-page">
        <div className="container">
          <div className="mmc-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Microsoft Merchant Center results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for electronics, audio and fitness — directional outcomes only, never guaranteed traffic, approval or results. Full write-ups on the case studies page.</p>
          </div>
          <div className="mmc-case-grid">
            {cases.map((c) => (
              <article className="mmc-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mmc-case-sub">{c.sub}</p>
                <Image className="mmc-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mmc-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mmc-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mmc-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mmc-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mmc-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mmc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mmc-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mmc-case-btns">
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
      <section className="section mmc-page">
        <div className="container">
          <div className="mmc-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Microsoft Merchant Center FAQs</h2>
            <p className="lead">Eight questions that come up in most Microsoft Merchant Center conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mmc-page final-cta-blue mmc-cta">
        <div className="container">
          <h2>Find out what Bing shoppers could add</h2>
          <p className="lead">Book a Microsoft feed audit. We will review eligibility, feed health, disapprovals, identifiers, shipping, tax, UET tracking and campaign structure, and tell you what Bing could add and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row mmc-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Microsoft feed audit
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
