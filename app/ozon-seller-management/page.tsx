import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Ozon Seller Management Agency | Ozon Global & Russia Growth",
  description: "Ozon seller management including Ozon Global for foreign companies: Russian-language listings, FBO, FBS and realFBS fulfilment, Ozon advertising, promotions and pickup-point delivery across Russia.",
  alternates: { canonical: "https://dazzlecommerce.com/ozon-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ozon-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Ozon Seller Management Agency | Ozon Global & Russia Growth",
    description: "Ozon seller management including Ozon Global for foreign companies: Russian-language listings, FBO, FBS and realFBS fulfilment, Ozon advertising, promotions and pickup-point delivery across Russia.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ozon Seller Management Agency | Ozon Global & Russia Growth",
    description: "Ozon seller management including Ozon Global for foreign companies: Russian-language listings, FBO, FBS and realFBS fulfilment, Ozon advertising, promotions and pickup-point delivery across Russia.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign company sell on Ozon without a Russian entity?",
    "a": "Often, yes. Ozon Global is built for foreign companies: you register as a legal entity from an eligible country, provide registration documents and payout details, and can start without registering a company or brand in Russia. Foreign individuals cannot, some countries are excluded, and category restrictions apply — so we confirm your exact position first and never guarantee acceptance."
  },
  {
    "q": "How do Ozon fees work?",
    "a": "Sales commission depends on category, product type, price band and fulfilment scheme, and logistics, storage, returns and advertising sit on top. Rates are revised regularly. We model net margin per SKU on the current tariff tables for your seller country and scheme before stock is committed, rather than quoting a generic percentage."
  },
  {
    "q": "FBO, FBS or realFBS — which should we use?",
    "a": "FBO puts stock in Ozon warehouses for the fastest delivery and strongest placement, at storage cost. FBS keeps stock with you or a partner and you hand orders to Ozon within the agreed window — good for testing. realFBS lets you or your carrier deliver, which suits bulky goods and cross-border setups. Many sellers combine schemes by SKU."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually content and comparison: thin characteristics, no rich content, weak first-frame infographics, or price and delivery time losing against locally stocked competitors. Ozon shoppers compare specifications quickly, and cards that withhold detail get skipped."
  },
  {
    "q": "What documents and marking do we need?",
    "a": "Expect EAEU conformity documents — an EAC certificate or declaration depending on category — Russian labelling, and Chestny Znak DataMatrix marking for categories such as apparel, footwear, perfume and some electronics. Branded goods need trademark authorisation. We map the pack per SKU before listing."
  },
  {
    "q": "How do sanctions affect selling on Ozon?",
    "a": "They can affect whether your country is eligible, which banks will receive payouts and in which currency, which carriers will move stock, and whether your category may be exported to Russia at all. We flag these questions early and work alongside your lawyer and bank; we do not provide legal advice and no route should be assumed until checked."
  },
  {
    "q": "Who owns the Ozon account and catalogue?",
    "a": "You do, where the account is registered to your company through Ozon Global. Cards, ratings and trading history sit with your business; we operate with the access you grant and documentation stays with you."
  },
  {
    "q": "Can you run Ozon alongside Wildberries and Yandex Market?",
    "a": "Yes. One Russian-language catalogue and document pack can serve several Russian marketplaces, with pricing and promotions planned so channels do not undercut each other. See our Wildberries and Yandex Market pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-globe",
    "value": "Ozon Global",
    "label": "Foreign-company route"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "FBO / FBS",
    "label": "Plus realFBS options"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Search visibility"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Rating & service"
  }
];

const heroChecks = [
  "Eligibility first: Ozon Global accepts registered foreign companies from eligible countries without a Russian entity to start — we verify your country, category, banking and shipping route before any spend, and acceptance is never guaranteed",
  "Russian-language product cards with rich content, characteristics and infographics written for shoppers comparing across Ozon's huge general catalogue",
  "Unit economics modelled after category commission, logistics, storage and returns, so a busy promotion week is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Eligibility assumed, not checked",
    "body": "Registering before confirming country eligibility, category restrictions and a working payout route."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Documents and marking missing",
    "body": "EAC certificates, declarations or Chestny Znak codes absent, so cards are blocked or stock refused."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Cards not written in Russian",
    "body": "Translated titles missing the characteristics and query terms Russian shoppers filter by."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "No rich content or infographics",
    "body": "Bare packshots beside competitors answering every specification question inside the card."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery time losing the sale",
    "body": "Cross-border or badly placed stock promising slow delivery against locally stocked rivals."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only in sale events because full-price cards never earned search visibility."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Wrong fulfilment scheme",
    "body": "FBO storage fees on slow lines, or FBS handover deadlines the warehouse cannot meet."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns unplanned in pricing",
    "body": "Electronics and apparel returns turning a busy month into a loss."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Questions answered late",
    "body": "Buyer questions and reviews left unworked, denting the rating ranking depends on."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Advertising without unit economics",
    "body": "Bidding for search positions on SKUs that lose money after commission and logistics."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "11.11, Black Friday and New Year arriving with no stock, content or promotion plan."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Trademark and grey-import risk",
    "body": "Branded goods listed without authorisation, cards blocked mid-season."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Ozon Account Management",
    "body": "Ozon Global eligibility check, registration support and the weekly trading rhythm once live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Product Cards & Catalog Management",
    "body": "Russian titles, characteristics, rich content and imagery completed to category standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Ozon SEO & Discovery",
    "body": "Keyword research for how Russian shoppers search products, brands and specifications.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Ozon Advertising & Promotions",
    "body": "Search promotion, banners and sale events where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-truck",
    "title": "FBO, FBS & realFBS Logistics",
    "body": "Scheme choice, warehouse placement and pickup-point delivery performance."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Rich Content",
    "body": "Infographics and rich content that hold their own in a general-marketplace grid.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Specification clarity, bundle architecture and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Russia Expansion",
    "body": "SKU-level profit after every fee, plus a route across Wildberries, Yandex Market and MegaMarket.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Russian keyword research from shopper search behaviour",
      "Competitor card, price and delivery-time analysis",
      "EAC, marking and trademark document mapping per SKU"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Cards",
    "items": [
      "Titles with brand, product and key specification clear",
      "Full characteristics, compatibility and what's-in-the-box detail",
      "Rich content blocks answering use and care questions",
      "Copy written in Russian for comparison shoppers"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, capacity",
      "Category placement matched to Ozon taxonomy",
      "Barcode, article and marking-code discipline per variant",
      "Seasonal range architecture, core versus promotional lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by SKU, variant and price band",
      "Returns-reason analysis feeding card fixes",
      "Slow-line markdown and re-presentation cycle",
      "Continuous card updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — Ozon Global file, brand presentation and storefront",
    "Card maintenance, characteristics and seasonal refreshes included",
    "Price and competitor monitoring across Russian marketplaces"
  ],
  [
    "Buyer questions and reviews answered in Russian",
    "Operational monitoring — handover times, delivery and rating",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and sale-event maintenance",
    "Reporting on profit per SKU after commission, logistics and returns",
    "Weekly optimization queue prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Russian shopper search behaviour",
    "Titles and characteristics carrying the terms shoppers type",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "First-frame infographics as a click-through factor in grids",
    "Rating and review volume as standing ranking inputs"
  ],
  [
    "Delivery speed by region through scheme and stock placement",
    "Price position against comparable cards in the category",
    "Competitor tracking across Ozon, Wildberries and Yandex Market"
  ]
];

const paidLists: string[][] = [
  [
    "Search promotion and banner placements tested by category",
    "Sale-event offers constructed by margin and stock position",
    "Bundle pricing that attaches accessories and consumables"
  ],
  [
    "Campaign timing around 11.11, Black Friday, New Year and 8 March",
    "Rich content and infographics refreshed for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Bids capped by SKU-level profit after all platform fees",
    "Budget split across Ozon and other Russian channels",
    "Promotion measured on kept orders and net margin, not clicks"
  ]
];

const healthLists: string[][] = [
  [
    "Rating, reviews and buyer-question response monitoring",
    "Blocked or flagged cards, document and marking status",
    "Handover time and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock cover and warehouse placement by demand region",
    "Price monitoring against category competitors"
  ],
  [
    "EAC document and Chestny Znak marking maintenance",
    "Promotion and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-hero.webp",
    "alt": "Headphones and speakers arranged on wooden shelving",
    "title": "Electronics card presentation"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A phone, mouse, keyboard and stylus on a desk",
    "title": "Specification comparison"
  },
  {
    "img": "/images/hlt-hero.webp",
    "alt": "White and amber supplement bottles on a shelf",
    "title": "Health category imagery"
  },
  {
    "img": "/images/fur-hero.webp",
    "alt": "A calm living room with a grey sofa and garden views",
    "title": "Home lifestyle imagery"
  },
  {
    "img": "/images/case-vac-vacuums.webp",
    "alt": "Black over-ear headphones on a bright yellow background",
    "title": "Audio product hero shot"
  },
  {
    "img": "/images/daraz-tile-lifestyle.webp",
    "alt": "Pump bottles and a serum dropper beside a plant",
    "title": "Beauty rich content"
  },
  {
    "img": "/images/trk-packing.webp",
    "alt": "Hands packing a parcel beside a laptop and checklist",
    "title": "Seller packing operations"
  },
  {
    "img": "/images/iex-logistics.webp",
    "alt": "A white delivery van loaded with boxes in a warehouse",
    "title": "Regional fulfilment logistics"
  }
];

const creativeLists: string[][] = [
  [
    "Infographic first frames, not just packshots",
    "Specification and scale graphics that prevent returns",
    "What's-in-the-box and compatibility visuals",
    "Rich content for feature-led categories"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Seasonal and sale-event creative refreshed in advance",
    "Brand presentation maintained to marketplace standard",
    "Short product clips for demonstration-led lines"
  ]
];

const journeyLabels = [
  "Search",
  "Product card",
  "Pickup point or locker",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable cards, promo depth planned",
      "Range architecture, core lines beside promotional heroes",
      "Scheme choice matched to delivery-speed expectations"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Infographics that survive grid comparison",
      "Specification and compatibility clarity in Russian",
      "Stock availability kept honest in peak weeks"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Rating defended through review work",
      "Delivery promises to pickup points kept",
      "Documents and marking in order before listing"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal range drops shoppers return for",
      "Accessory and consumable replenishment",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Documents & marking",
  "Cards ready",
  "Season launch",
  "Sale event",
  "Post-event"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Russian Retail Calendar",
    "items": [
      "11.11, Black Friday, New Year, 23 February and 8 March planned ahead",
      "Ranges built around climate and seasonal demand",
      "Stock and fulfilment planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Event offers modelled per SKU after all fees",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across Russian marketplaces during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Advertising scaled for event windows",
      "Card imagery and titles refreshed ahead of peak",
      "New lines launched inside event traffic, not after it"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Event",
    "items": [
      "Profit after commission, logistics, storage and returns",
      "Kept-order quality of event buyers versus evergreen buyers",
      "Learnings fed into the next seasonal plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Eligibility & Audit",
    "body": "Ozon Global route, banking and shipping feasibility, documents, marking, cards, pricing and fulfilment. If the route does not work, we say so here."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Russian keyword and competitor research, category price architecture, plus a margin model with every platform fee in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Russian retail calendar, with scheme choice per SKU and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Cards, rich content, infographics and documents fixed before advertising spend starts."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Advertising and sale events timed to demand, scaled only where SKU profit holds."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Rating, delivery and returns monitored weekly, then scaling — more categories, or adjacent Russian marketplaces."
  }
];

const fitRows = [
  {
    "goal": "Check if we can sell at all",
    "fit": "Ozon Global eligibility audit — country, category, banking and shipping."
  },
  {
    "goal": "Launch on Ozon",
    "fit": "Registration support, document pack, Russian cards and first stock plan."
  },
  {
    "goal": "Fix cards that do not convert",
    "fit": "Characteristics, rich content, infographics and variant structure."
  },
  {
    "goal": "Improve search visibility",
    "fit": "Ozon SEO plus delivery speed and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Card optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for 11.11, Black Friday and New Year."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Markdown cadence, re-presentation and scheme changes for aged stock."
  },
  {
    "goal": "Expand across Russia",
    "fit": "One catalogue and document pack across Ozon, Wildberries and Yandex Market."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-globe",
    "title": "Ozon Global Route Knowledge",
    "body": "Foreign-company registration, payout and scheme options checked before you commit stock."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Honest About Sanctions",
    "body": "Eligibility, banking and shipping constraints named plainly, with your lawyer and bank in the loop."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Russian-Language Cards",
    "body": "Titles, characteristics, rich content and buyer answers written in Russian."
  },
  {
    "icon": "fa-solid fa-file-circle-check",
    "title": "Documents & Marking Discipline",
    "body": "EAC and Chestny Znak mapped per SKU before listing, not after a block."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Fulfilment Scheme Judgement",
    "body": "FBO, FBS and realFBS chosen per SKU on speed and total cost."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "SKU-Level Profit Reporting",
    "body": "Net margin after commission, logistics, storage, advertising and returns."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Russian Calendar Discipline",
    "body": "11.11 to 8 March planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Marketplace Capability",
    "body": "Ozon alongside Wildberries and Yandex Market on one catalogue plan."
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
    "name": "Cadence Audio",
    "sub": "Ozon — headphones & audio",
    "img": "/images/elc-lifecycle.webp",
    "alt": "Cables, a mouse and accessories organised in a black travel case",
    "gallery": "Cadence specification rebuild",
    "challenge": "Strong product, thin cards: no characteristic tables and no rich content against locally stocked rivals.",
    "services": "Cards, rich content and peak planning.",
    "strategy": "Rebuild cards in Russian with full specifications, then plan 11.11 stock and advertising a quarter out.",
    "result": "Conversion and peak sell-through up, with returns down on core lines.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Hartfield Home Living",
    "sub": "Ozon — home & furniture",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with a sofa and framed artwork",
    "gallery": "Hartfield seasonal range edit",
    "challenge": "Slow variants tying up FBO storage fees and spring home-refresh moments missed.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence, scheme review per SKU, seasonal ranges planned ahead.",
    "result": "Aged stock cleared faster and margin per season improved on the same range.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Higher",
        "label": "Margin/season"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Lumea Beauty",
    "sub": "Ozon — cosmetics",
    "img": "/images/bty-socialproof.webp",
    "alt": "A woman applying makeup in front of a ring light",
    "gallery": "Lumea rich-content launch",
    "challenge": "Entering through Ozon Global with translated cards and no document pack ready for the category.",
    "services": "Eligibility, documents, Russian cards and advertising.",
    "strategy": "Confirm the Global route, complete EAC documents, rewrite cards in Russian, then launch into the 8 March peak.",
    "result": "Kept orders and rating built from a standing start in one season.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Visibility"
      },
      {
        "value": "More",
        "label": "Kept orders"
      },
      {
        "value": "Steadier",
        "label": "Rating"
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
    <div className="ozm-card-head">
      <span className="ozm-tile ozm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ozm-list-card">
      <div className="ozm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function OzonSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ozm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Ozon Seller Management</Pill>
              <h1>Ozon Seller Management for Brands Selling in Russia</h1>
              <p className="lead">Ozon is Russia's broadest general marketplace — electronics, home, beauty, groceries and everything between — delivered through pickup points and lockers in cities and small towns alike. For foreign brands it is usually the most accessible Russian platform, because Ozon Global lets eligible foreign companies register without first creating a Russian entity. Accessible is not the same as simple: eligibility depends on your country, payouts and shipping routes are shaped by sanctions, and Russian-language content, EAC documents and fulfilment choice decide whether the store makes money. We check the route, then run the store like a local team.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ozm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Ozon audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ozm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-area-warehouse.webp"
                  alt="A warehouse worker in a hi-vis vest reaching for a box on tall shelving"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ozm-hero-stats">
                {heroStats.map((s) => (
                  <div className="ozm-hero-stat" key={s.label}>
                    <span className="ozm-hero-stat-icon">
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
      <section className="section ozm-page">
        <div className="container">
          <div className="ozm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Ozon seller challenges we solve</h2>
            <p className="lead">Ozon rewards cards that Russian shoppers can find, compare and receive quickly at a pickup point. Most stalled sellers have an eligibility, content or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="ozm-prob-grid">
            {problems.map((pr) => (
              <article className="ozm-prob-card" key={pr.title}>
                <span className="ozm-tile ozm-tile-orange ozm-tile-lg">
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
      <section className="section section-soft ozm-page">
        <div className="container">
          <div className="ozm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Ozon services</h2>
            <p className="lead">Eight services covering the whole Russian operation. On Ozon, the foreign-seller route, documents and delivery speed gate everything else, so that is where the work starts.</p>
          </div>
          <div className="ozm-services-grid">
            {services.map((sv) => (
              <article className="ozm-service-card" key={sv.num}>
                <p className="ozm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ozm-closing">Selling elsewhere in Russia too? See <Link href="/wildberries-seller-management/">Wildberries</Link>, <Link href="/yandex-market-seller-management/">Yandex Market</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ozm-page">
        <div className="container">
          <div className="ozm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Handover discipline and delivery speed are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ozm-closing">Same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Ozon.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ozm-page">
        <div className="container">
          <div className="ozm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Card work is unusually front-loaded, because Russian search, document checks and specification-led comparison all judge the listing before the shopper does.</p>
          </div>
          <div className="ozm-ops-grid">
            {catalogCards.map((c) => (
              <article className="ozm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ozm-closing">On the last few brands we took on, most cards had no rich content at all. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ozm-page">
        <div className="container">
          <div className="ozm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Ozon search &amp; organic visibility</h2>
            <p className="lead">Ozon discovery mixes internal search, category browsing, recommendations and sale events. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ozm-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ozm-page">
        <div className="container">
          <div className="ozm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Ozon advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on Ozon centre on search promotion, banners and sale-event participation. Timing them to the Russian calendar and capping them by SKU profit matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ozm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ozm-page">
        <div className="container">
          <div className="ozm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">The card is the storefront in general-marketplace comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="ozm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ozm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ozm-bullets-card">
            <div className="ozm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ozm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ozm-page ozm-navy">
        <div className="container">
          <div className="ozm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Ozon, specification clarity, price and delivery speed do much of the selling.</p>
          </div>
          <div className="ozm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ozm-journey-item">
                <h4 className="ozm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ozm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ozm-conv-grid">
            {conversionCards.map((c) => (
              <article className="ozm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ozm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ozm-closing ozm-closing-navy">A brand that only trades in sale events quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ozm-page">
        <div className="container">
          <div className="ozm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Rating, delivery performance and document status affect ranking and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ozm-page">
        <div className="container">
          <div className="ozm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Russian retail calendar concentrates around 11.11, Black Friday, New Year, 23 February, 8 March, back-to-school and the dacha season. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="ozm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ozm-timeline-item">
                <h4 className="ozm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ozm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ozm-ops-grid">
            {campaignCards.map((c) => (
              <article className="ozm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ozm-closing">Peak moments are won on documents, cards and stock placement, not last-minute price cuts. Treating 11.11 as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ozm-page">
        <div className="container">
          <div className="ozm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Ozon growth process</h2>
            <p className="lead">Six steps. Eligibility, documents and card quality sit at the front, because nothing else can start until the brand may sell and products are shoppable.</p>
          </div>
          <div className="ozm-steps-grid">
            {steps.map((st) => (
              <article className="ozm-step-card" key={st.num}>
                <p className="ozm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ozm-closing">Advertising a thin card harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ozm-page">
        <div className="container">
          <div className="ozm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Ozon services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="ozm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ozm-compare-row${i % 2 === 1 ? " ozm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ozm-page">
        <div className="container">
          <div className="ozm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Ozon</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="ozm-why-grid">
            {whyUs.map((w) => (
              <article className="ozm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ozm-page">
        <div className="container">
          <div className="ozm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Ozon results &amp; case studies</h2>
            <p className="lead">Three brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="ozm-case-grid">
            {cases.map((c) => (
              <article className="ozm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ozm-case-sub">{c.sub}</p>
                <Image className="ozm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ozm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ozm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ozm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ozm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ozm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ozm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ozm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ozm-case-btns">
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
      <section className="section ozm-page">
        <div className="container">
          <div className="ozm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Ozon FAQs</h2>
            <p className="lead">Eight questions that come up in most Ozon conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ozm-page final-cta-blue ozm-cta">
        <div className="container">
          <h2>Find out whether your brand can sell profitably on Ozon</h2>
          <p className="lead">Book an Ozon audit. We will review your Ozon Global eligibility, documents and marking, card quality, pricing, fulfilment scheme and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ozm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Ozon audit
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
