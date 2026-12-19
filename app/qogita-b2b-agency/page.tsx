import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Qogita Agency | European Wholesale for Beauty & FMCG Suppliers",
  description: "Qogita agency for verified wholesale suppliers: EAN catalogue, case packs and MOQs, European retailer pricing, expiry and label compliance, reorders.",
  alternates: { canonical: "https://dazzlecommerce.com/qogita-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/qogita-b2b-agency/",
    siteName: "Dazzle Commerce",
    title: "Qogita Agency | European Wholesale for Beauty & FMCG Suppliers",
    description: "Qogita agency for verified wholesale suppliers: EAN catalogue, case packs and MOQs, European retailer pricing, expiry and label compliance, reorders.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qogita Agency | European Wholesale for Beauty & FMCG Suppliers",
    description: "Qogita agency for verified wholesale suppliers: EAN catalogue, case packs and MOQs, European retailer pricing, expiry and label compliance, reorders.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do I sell on Qogita?",
    "a": "You apply as a supplier, pass Qogita’s verification, then list lines with EANs, case packs, MOQs and prices for trade buyers across Europe. We prepare the documents and clean the catalogue first, because verification and data are where most applications slow down."
  },
  {
    "q": "Who is eligible to supply on Qogita?",
    "a": "Generally registered wholesale businesses with the right to distribute what they list, verifiable company documents and stock that meets labelling and expiry expectations. Brand authorisation matters. If your rights or labels only cover one market, we list you for that market rather than pretending otherwise."
  },
  {
    "q": "What are Qogita seller fees in general?",
    "a": "Costs depend on your supplier agreement, and they sit alongside freight, packaging, currency and the margin a retailer needs. We will not invent a headline rate: we model your actual terms into each case price before a line is listed."
  },
  {
    "q": "Can you guarantee Qogita orders?",
    "a": "No. Buyers compare identical lines on case price, MOQ, expiry and delivery, and nobody can promise their choice. We make your lines findable, comparable and deliverable, then report orders and reorders honestly."
  },
  {
    "q": "Why do EANs matter so much on Qogita?",
    "a": "Trade buyers search by barcode and systems match on it. A wrong or duplicated EAN hides the line or attaches it to the wrong pack size, which loses orders no discount can recover."
  },
  {
    "q": "How should expiry dates be handled on Qogita?",
    "a": "Honestly and early. Fresh stock, short-dated stock and clearance lines should be separated and described accurately; a buyer surprised by near-dated beauty or FMCG cases rarely reorders."
  },
  {
    "q": "What MOQ should we set on Qogita?",
    "a": "One derived from case economics and freight to the destination, not copied from a domestic list. Too high and trial orders never happen; too low and shipping eats the margin. We set it line by line."
  },
  {
    "q": "Who owns our Qogita supplier account?",
    "a": "Your company does — verification, catalogue and buyer history included. We work under granted access and document the stock and order routines for your team."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-cart-shopping",
    "value": "Europe",
    "label": "Trade buyers & retailers"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "EAN",
    "label": "Barcode-clean catalogue"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "Cases",
    "label": "MOQs & case packs"
  },
  {
    "icon": "fa-solid fa-rotate",
    "value": "Verified",
    "label": "Suppliers only"
  }
];

const heroChecks = [
  "Qogita verifies suppliers before trading — we prepare documents and data, and never promise approval or order volume",
  "Every line listed with EAN, case pack, MOQ, expiry expectations and label languages a buyer can check",
  "Case price modelled with freight, marketplace costs and retailer margin before upload"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Barcodes missing or wrong",
    "body": "EANs absent, duplicated or copied from a different pack size."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Case pack left vague",
    "body": "Buyers unable to tell units per case, so they buy the clearer line."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "MOQ set by habit",
    "body": "Minimums copied from a domestic price list, wrong for cross-border trade."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Short expiry undisclosed",
    "body": "Near-dated beauty or FMCG stock listed as if it were fresh."
  },
  {
    "icon": "fa-solid fa-envelope",
    "title": "Labels in one language",
    "body": "Lines unsellable in markets whose labelling rules were never checked."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Freight discovered later",
    "body": "Case price agreed before anyone costed shipping to the buyer’s country."
  },
  {
    "icon": "fa-solid fa-certificate",
    "title": "Stock file out of date",
    "body": "Sold-out lines still listed, orders cancelled after acceptance."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Brand authorisation unclear",
    "body": "Distribution rights assumed rather than documented."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Pack shots from a phone",
    "body": "Blurry images beside clean manufacturer photography."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "VAT and terms fuzzy",
    "body": "Buyers unsure what the invoice will actually say."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Seasonal lines uploaded late",
    "body": "Gift sets listed after retailers had committed their budgets."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No reorder view",
    "body": "First orders counted, repeat cases never tracked by buyer."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Qogita Supplier Account Management",
    "body": "Verification, account health and the weekly stock and order rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "EAN Catalogue & Case-Pack Build",
    "body": "Barcodes, units per case, weights, MOQs and language variants, line by line."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Category & Buyer Research",
    "body": "Which European retailers and categories your range can realistically win.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Pricing, MOQ & Margin Modelling",
    "body": "Case economics with freight and marketplace costs in, per destination."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Seasonal Ranges",
    "body": "Seasonal and promotional lines timed to retail buying calendars.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Pack Shots & Label Documents",
    "body": "Manufacturer-grade imagery and compliance files buyers can verify.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Order, Picking & Dispatch Operations",
    "body": "Complete cases, correct cartons and delivery dates that hold.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Reorder Analytics & Expansion",
    "body": "Repeat cases by buyer and category, plus adjacent wholesale routes.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Audit the price list",
    "items": [
      "EANs checked against actual pack sizes",
      "Brand authorisation and distribution rights",
      "Expiry profile by line",
      "Label languages available per market"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Build each line",
    "items": [
      "Units per case, MOQ and case weight stated",
      "Ingredients, warnings and compliance data where required",
      "Pack shot matched to the exact variant",
      "Copy written for a trade buyer, not a consumer"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Structure the range",
    "items": [
      "Categories as retailers browse them",
      "Variants by size, shade and language",
      "Seasonal lines separated from evergreen",
      "Discontinued lines removed, not left to rot"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Keep it true",
    "items": [
      "Stock and expiry refreshed on a schedule",
      "Rejected lines fixed at data level",
      "Slow lines repriced or withdrawn",
      "New lines added with documents ready"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Orders checked and confirmed same working day",
    "Stock file reconciled before lines oversell",
    "Pick lists by case, not by unit"
  ],
  [
    "Carton and pallet labels to buyer requirements",
    "Expiry checked at picking, not after complaint",
    "Carrier and cross-border paperwork booked correctly"
  ],
  [
    "Invoices with VAT treatment stated plainly",
    "Shortages communicated before dispatch, not after",
    "Weekly report: orders, fill rate, repeat buyers"
  ]
];

const organicLists: string[][] = [
  [
    "Exact EANs so barcode searches land on you",
    "Brand and product names as buyers type them",
    "Category placement done line by line"
  ],
  [
    "Case pack and MOQ complete for filters",
    "Label languages declared per market",
    "Stock availability kept honest"
  ],
  [
    "Price positioned against identical lines",
    "Seasonal lines live before buying windows",
    "Competitor cases tracked in your categories"
  ]
];

const paidLists: string[][] = [
  [
    "Marketplace costs from your agreement, in the case price",
    "Freight by destination, weight and pallet",
    "Retailer margin left visible and deliberate"
  ],
  [
    "Promotional discounts with a floor agreed first",
    "Short-dated stock priced as what it is",
    "Working capital tied up in cases counted"
  ],
  [
    "Currency and VAT treatment checked per market",
    "Lines that cannot carry freight withdrawn",
    "Margin reviewed by category each quarter"
  ]
];

const healthLists: string[][] = [
  [
    "Expiry dates watched line by line",
    "Stock accuracy and oversell incidents",
    "Verification and brand documents in date"
  ],
  [
    "Fill rate and cancelled orders tracked",
    "Label and compliance changes by market",
    "Buyer complaints logged with a cause"
  ],
  [
    "Price drift against identical competitor cases",
    "Seasonal stock cleared before it dates",
    "Exceptions in one weekly list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/b2b-hero.webp",
    "alt": "A warehouse team preparing export shipments",
    "title": "Warehouse and case picking"
  },
  {
    "img": "/images/b2b-acquisition.webp",
    "alt": "Buyer acquisition planning on a screen",
    "title": "Pack shots buyers trust"
  },
  {
    "img": "/images/b2b-conversion.webp",
    "alt": "Conversion funnel charts for B2B leads",
    "title": "Labels and compliance files"
  },
  {
    "img": "/images/b2b-insight-demand.webp",
    "alt": "Demand insight charts by market",
    "title": "Expiry and quality checks"
  },
  {
    "img": "/images/mic-tile-custom.webp",
    "alt": "Custom product samples on a bench",
    "title": "Range in one view"
  },
  {
    "img": "/images/mic-tile-drawings.webp",
    "alt": "Technical drawings and specifications",
    "title": "European buyer demand"
  },
  {
    "img": "/images/b2b-insight-capability.webp",
    "alt": "Capability assessment documents",
    "title": "Pallets ready to ship"
  },
  {
    "img": "/images/b2b-insight-growth.webp",
    "alt": "Growth charts for export markets",
    "title": "A short supplier film"
  }
];

const creativeLists: string[][] = [
  [
    "Clean pack shots on plain backgrounds",
    "Case and pallet photography for trade buyers",
    "Label panels legible in each language",
    "Compliance and safety documents attached per line"
  ],
  [
    "Range sheets retailers can forward to a category manager",
    "Seasonal and gift-set presentation",
    "Short warehouse video for credibility",
    "Versioned asset library, dated by pack change"
  ]
];

const journeyLabels = [
  "Buyer searches EAN",
  "Case price compared",
  "Trial case shipped",
  "Reorder on rhythm"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Found",
    "items": [
      "Correct barcode and category",
      "Case pack and MOQ in the listing",
      "Stock that is actually there"
    ]
  },
  {
    "title": "Chosen",
    "items": [
      "Case price with freight understood",
      "Expiry stated honestly",
      "Labels right for the buyer’s market"
    ]
  },
  {
    "title": "Delivered",
    "items": [
      "Complete cases, correct cartons",
      "Paperwork that clears borders",
      "Dates hit or flagged early"
    ]
  },
  {
    "title": "Reordered",
    "items": [
      "Repeat lines kept in stock",
      "Seasonal ranges offered in time",
      "Problems fixed without argument"
    ]
  }
];

const campaignTimeline = [
  "Verify",
  "Clean the data",
  "Price the cases",
  "First orders",
  "Seasonal push",
  "Reorder review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Retail calendars",
    "items": [
      "Sun care, gifting and winter remedies planned ahead",
      "Ranges live before buyers commit",
      "Stock reserved for proven lines"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotional cases",
    "items": [
      "Discount floors agreed before offers run",
      "Short-dated stock cleared transparently",
      "Bundles built around case economics"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "New markets",
    "items": [
      "Label languages added market by market",
      "Freight tested before ranges expand",
      "Authorisation checked per territory"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the season",
    "items": [
      "Repeat cases by buyer and category",
      "Margin after freight and promotions",
      "Dated stock dealt with, not hidden"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Review the range",
    "body": "Price list, EANs, authorisation, expiry and labels. You keep the findings either way."
  },
  {
    "num": "02",
    "title": "Model the cases",
    "body": "Freight, marketplace costs and retailer margin per destination before listing."
  },
  {
    "num": "03",
    "title": "Verify and build",
    "body": "Supplier verification documents and an EAN-clean catalogue, in that order."
  },
  {
    "num": "04",
    "title": "List the winnable lines",
    "body": "Categories where price and data can compete, not the whole warehouse."
  },
  {
    "num": "05",
    "title": "Deliver the trial cases",
    "body": "Complete, in date and on time, because reorders are decided here."
  },
  {
    "num": "06",
    "title": "Expand on repeats",
    "body": "More markets and categories only where buyers came back."
  }
];

const fitRows = [
  {
    "goal": "Get verified and listed",
    "fit": "Documents, authorisation and catalogue prepared together."
  },
  {
    "goal": "Fix a catalogue buyers ignore",
    "fit": "EANs, case packs, MOQs and pack shots completed line by line."
  },
  {
    "goal": "Price cases for Europe",
    "fit": "Freight and margin modelled per destination, not guessed."
  },
  {
    "goal": "Clear short-dated stock honestly",
    "fit": "Near-expiry lines priced and described as what they are."
  },
  {
    "goal": "Enter a new country",
    "fit": "Labels, VAT and freight checked before the range moves."
  },
  {
    "goal": "Win seasonal listings",
    "fit": "Ranges ready before retail buying windows close."
  },
  {
    "goal": "Stop cancelled orders",
    "fit": "Stock accuracy and fill-rate discipline in the warehouse."
  },
  {
    "goal": "Grow repeat buyers",
    "fit": "Reorder tracking by buyer, with ranges kept in stock."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-globe",
    "title": "Data before discounting",
    "body": "Most lost wholesale orders are barcode problems wearing a price costume."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "No approval promises",
    "body": "Qogita verifies its suppliers; we prepare you and say plainly where you stand."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Expiry honesty",
    "body": "Short-dated stock described accurately, because one surprise ends a buyer."
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Freight in the first model",
    "body": "Case economics include the border, not just the warehouse door."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Labels taken seriously",
    "body": "Language and compliance checked per market before listing."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Reorders over first orders",
    "body": "Trial cases flatter; repeat cases pay the rent."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Your account and data",
    "body": "Catalogue and buyer history in your company name."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Wholesale, not retail habits",
    "body": "Cases, pallets and category managers — not consumer marketing reheated."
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
    "name": "Illustrative: Beauty Wholesaler",
    "sub": "Qogita — skincare and personal care cases",
    "img": "/images/mic-case-nordray.webp",
    "alt": "EAN and case-pack catalogue clean-up",
    "gallery": "EAN and case-pack catalogue clean-up",
    "challenge": "A long price list with duplicated barcodes and case packs nobody could verify.",
    "services": "Catalogue rebuild and pricing model.",
    "strategy": "EANs checked against packs, MOQs reset for cross-border orders.",
    "result": "Lines buyers could finally compare and order with confidence.",
    "metrics": [
      {
        "value": "Clean",
        "label": "EANs"
      },
      {
        "value": "Stated",
        "label": "Case packs"
      },
      {
        "value": "Modelled",
        "label": "Freight"
      }
    ]
  },
  {
    "name": "Illustrative: FMCG Distributor",
    "sub": "Qogita — household and grocery lines",
    "img": "/images/mic-case-weiland.webp",
    "alt": "Expiry and stock accuracy programme",
    "gallery": "Expiry and stock accuracy programme",
    "challenge": "Cancelled orders from stale stock files and undisclosed short dates.",
    "services": "Stock rhythm and expiry monitoring.",
    "strategy": "Daily reconciliation, near-dated lines separated and priced honestly.",
    "result": "Fewer cancellations and buyers who trusted the listings.",
    "metrics": [
      {
        "value": "Daily",
        "label": "Stock file"
      },
      {
        "value": "Declared",
        "label": "Expiry"
      },
      {
        "value": "Tracked",
        "label": "Fill rate"
      }
    ]
  },
  {
    "name": "Illustrative: Seasonal Gift Supplier",
    "sub": "Qogita — gift sets and seasonal beauty",
    "img": "/images/mic-case-kaisen.webp",
    "alt": "Seasonal range planning for retail calendars",
    "gallery": "Seasonal range planning for retail calendars",
    "challenge": "Gift sets uploaded after retailers had spent their seasonal budgets.",
    "services": "Calendar planning and range preparation.",
    "strategy": "Ranges, labels and stock ready ahead of the buying window.",
    "result": "A season competed for in time instead of explained afterwards.",
    "metrics": [
      {
        "value": "Early",
        "label": "Ranges"
      },
      {
        "value": "Ready",
        "label": "Labels"
      },
      {
        "value": "Reserved",
        "label": "Stock"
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
    <div className="qgt-card-head">
      <span className="qgt-tile qgt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="qgt-list-card">
      <div className="qgt-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function QogitaB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero qgt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Qogita Supplier Agency</Pill>
              <h1>Sell Beauty and FMCG Cases to European Retailers on Qogita</h1>
              <p className="lead">Qogita is a European B2B wholesale marketplace where verified suppliers of health, beauty and fast-moving consumer goods sell cases to retailers, pharmacies, e-commerce sellers and other trade buyers. Nobody here is browsing for inspiration: buyers search a brand or an EAN, compare case price, minimum order quantity and expiry, and order. We make your catalogue the one that survives that comparison.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row qgt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request a Qogita range review
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  View agency pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="qgt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-insight-demand.webp"
                  alt="A warehouse team preparing export shipments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="qgt-hero-stats">
                {heroStats.map((s) => (
                  <div className="qgt-hero-stat" key={s.label}>
                    <span className="qgt-hero-stat-icon">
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
      <section className="section qgt-page">
        <div className="container">
          <div className="qgt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>Why Cases Sit Still</Pill>
            <h2>Why verified suppliers still stall on Qogita</h2>
            <p className="lead">Wholesale failures are rarely about the product. A missing barcode, a vague case pack or a short expiry date will lose the order to an identical line from someone tidier.</p>
          </div>
          <div className="qgt-prob-grid">
            {problems.map((pr) => (
              <article className="qgt-prob-card" key={pr.title}>
                <span className="qgt-tile qgt-tile-orange qgt-tile-lg">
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
      <section className="section section-soft qgt-page">
        <div className="container">
          <div className="qgt-head">
            <Pill icon="fa-solid fa-layer-group" center>Wholesale Services</Pill>
            <h2>Wholesale services built around cases, not clicks</h2>
            <p className="lead">Eight services covering verification to reorder, ordered the way trade buyers experience you: data first, price second, delivery always.</p>
          </div>
          <div className="qgt-services-grid">
            {services.map((sv) => (
              <article className="qgt-service-card" key={sv.num}>
                <p className="qgt-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="qgt-closing">Manufacturing or sourcing product rather than wholesaling finished cases? Our <Link href="/alibaba-b2b-agency/">Alibaba</Link> work covers that side, and <Link href="/platforms/">all supported platforms</Link> are listed here.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft qgt-page">
        <div className="container">
          <div className="qgt-head">
            <Pill icon="fa-solid fa-globe" center>Orders & Dispatch</Pill>
            <h2>Running Qogita orders, picking and dispatch without drama</h2>
            <p className="lead">Trade buyers reorder from suppliers who ship complete and on time. The unglamorous work of stock files, pick lists and carton labels is where that reputation is built.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="qgt-closing">The order discipline comes from our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to pallets and case packs.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section qgt-page">
        <div className="container">
          <div className="qgt-head">
            <Pill icon="fa-solid fa-box-open" center>EAN Catalogue</Pill>
            <h2>An EAN-clean catalogue retailers can actually buy from</h2>
            <p className="lead">On Qogita the catalogue is a database before it is a shop window. EANs, case quantities, weights and language variants decide whether a line can be bought at all.</p>
          </div>
          <div className="qgt-ops-grid">
            {catalogCards.map((c) => (
              <article className="qgt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="qgt-closing">Fixing EANs and case quantities is unglamorous and usually the highest-return week of work in a wholesale account.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft qgt-page">
        <div className="container">
          <div className="qgt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>Retailer Search</Pill>
            <h2>Being found when a European buyer searches a barcode</h2>
            <p className="lead">Discovery is mostly exact-match: brand, product, barcode, category. Clean identifiers and complete attributes beat clever copy every time.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="qgt-closing">Barcode search inside a marketplace is not web search. For your own trade website, see our <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  qgt-page">
        <div className="container">
          <div className="qgt-head">
            <Pill icon="fa-solid fa-bullseye" center>Case Economics</Pill>
            <h2>Qogita seller fees, case pricing and what margin survives</h2>
            <p className="lead">Marketplace charges, freight across borders, VAT treatment and the discount a retailer expects all come out of the same case price. We model the case before it is listed, in general terms from your own agreement.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="qgt-closing">Visibility spend never rescues a case priced wrong. Where paid media does apply, our <Link href="/ecommerce-ppc/">PPC and paid advertising</Link> page sets out the method.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft qgt-page">
        <div className="container">
          <div className="qgt-head">
            <Pill icon="fa-solid fa-camera" center>Pack Shots & Labels</Pill>
            <h2>Pack shots, labels and documents that clear compliance</h2>
            <p className="lead">A buyer in another country cannot inspect your pallet. Pack shots, label languages and compliance documents do that job instead.</p>
          </div>
          <div className="qgt-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="qgt-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="qgt-bullets-card">
            <div className="qgt-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="qgt-closing">Pack-shot standards follow our <Link href="/ecommerce-creative-content/">creative and content</Link> process, with label legibility first.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section qgt-page qgt-navy">
        <div className="container">
          <div className="qgt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">First Case to Reorder</Pill>
            <h2>From a trial case to a standing reorder</h2>
            <p className="lead">The first case is a test of price, expiry and delivery. Passing it quietly is worth more than any promotion.</p>
          </div>
          <div className="qgt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="qgt-journey-item">
                <h4 className="qgt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right qgt-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="qgt-conv-grid">
            {conversionCards.map((c) => (
              <article className="qgt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list qgt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="qgt-closing qgt-closing-navy">A supplier who wins trial cases and loses reorders has a delivery or expiry problem, not a marketing one.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  qgt-page">
        <div className="container">
          <div className="qgt-head">
            <Pill icon="fa-solid fa-shield-halved" center>Stock & Expiry</Pill>
            <h2>Expiry dates, stock accuracy and account health</h2>
            <p className="lead">Short-dated stock, oversold lines and lapsed documents are the three ways wholesale accounts get into trouble. All three are monitorable.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section qgt-page">
        <div className="container">
          <div className="qgt-head">
            <Pill icon="fa-solid fa-compass" center>Seasonal Ranges</Pill>
            <h2>Seasonal beauty and FMCG ranges, timed to retail calendars</h2>
            <p className="lead">Sun care, gift sets, back-to-school and winter remedies move on retail calendars, not yours. Ranges have to be ready before buyers commit shelf space.</p>
          </div>
          <div className="qgt-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="qgt-timeline-item">
                <h4 className="qgt-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right qgt-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="qgt-ops-grid">
            {campaignCards.map((c) => (
              <article className="qgt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="qgt-closing">Seasonal ranges uploaded during the season are a donation to competitors who uploaded in time.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft qgt-page">
        <div className="container">
          <div className="qgt-head">
            <Pill icon="fa-solid fa-diagram-project" center>Getting Listed</Pill>
            <h2>How to sell on Qogita as a verified supplier</h2>
            <p className="lead">Six stages from verification to repeat cases. Qogita verifies its suppliers, so eligibility and documents come before a single line is uploaded.</p>
          </div>
          <div className="qgt-steps-grid">
            {steps.map((st) => (
              <article className="qgt-step-card" key={st.num}>
                <p className="qgt-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="qgt-closing">Uploading a full price list before verification, labels and freight are settled just creates lines you have to withdraw.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section qgt-page">
        <div className="container">
          <div className="qgt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>By Supplier Goal</Pill>
            <h2>Qogita help by supplier goal</h2>
            <p className="lead">Most suppliers arrive with one bottleneck — data, price or fulfilment. Find yours below and start there.</p>
          </div>
          <div className="qgt-compare-head">
            <h4>Supplier goal</h4>
            <h4>What changes first</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`qgt-compare-row${i % 2 === 1 ? " qgt-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft qgt-page">
        <div className="container">
          <div className="qgt-head">
            <Pill icon="fa-solid fa-award" center>How We Work</Pill>
            <h2>Ground rules for wholesale accounts we manage</h2>
            <p className="lead">Eight commitments, including the unfashionable ones about expiry dates and saying no to lines that cannot carry freight.</p>
          </div>
          <div className="qgt-why-grid">
            {whyUs.map((w) => (
              <article className="qgt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section qgt-page">
        <div className="container">
          <div className="qgt-head">
            <Pill icon="fa-solid fa-chart-line" center>Illustrative Suppliers</Pill>
            <h2>Three illustrative Qogita supplier programmes</h2>
            <p className="lead">Illustrative programmes, labelled honestly, with no invented turnover figures. The pattern of work is the point.</p>
          </div>
          <div className="qgt-case-grid">
            {cases.map((c) => (
              <article className="qgt-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="qgt-case-sub">{c.sub}</p>
                <Image className="qgt-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="qgt-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="qgt-case-label">STARTING POINT</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="qgt-case-label">WORK DONE</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="qgt-case-label">HOW WE TACKLED IT</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="qgt-case-label">OUTCOME</p>
                  <p>{c.result}</p>
                </div>
                <div className="qgt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="qgt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row qgt-case-btns">
            <Link className="btn" href="/case-studies/">
              See full case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              Open the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section qgt-page">
        <div className="container">
          <div className="qgt-head">
            <Pill icon="fa-solid fa-circle-question" center>Supplier Questions</Pill>
            <h2>Qogita supplier FAQs</h2>
            <p className="lead">Questions beauty and FMCG wholesalers ask before listing on Qogita. General agency answers are on <Link href="/faqs/">our FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section qgt-page final-cta-blue qgt-cta">
        <div className="container">
          <h2>Check whether your range belongs on Qogita</h2>
          <p className="lead">Send us a price list with EANs and case packs. We will tell you which lines can carry European freight, where labels or expiry would block you, and which categories are too crowded to bother with.</p>
          <div className="btn-row qgt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request a Qogita range review
            </Link>
            <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>
              Pricing and packages <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
