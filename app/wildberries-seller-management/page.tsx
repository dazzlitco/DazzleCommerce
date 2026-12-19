import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Wildberries Seller Management Agency | Russia Marketplace Growth",
  description: "Wildberries seller management for brands entering Russia: eligibility checks, Russian-language product cards, FBO and FBS fulfilment, internal advertising, promotions and buyout-rate optimization.",
  alternates: { canonical: "https://dazzlecommerce.com/wildberries-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/wildberries-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Wildberries Seller Management Agency | Russia Marketplace Growth",
    description: "Wildberries seller management for brands entering Russia: eligibility checks, Russian-language product cards, FBO and FBS fulfilment, internal advertising, promotions and buyout-rate optimization.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wildberries Seller Management Agency | Russia Marketplace Growth",
    description: "Wildberries seller management for brands entering Russia: eligibility checks, Russian-language product cards, FBO and FBS fulfilment, internal advertising, promotions and buyout-rate optimization.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign company sell on Wildberries?",
    "a": "Only if it is registered in a country Wildberries currently accepts for direct seller registration — in recent years that has meant China, the UAE and EAEU/CIS countries such as Belarus, Kazakhstan, Armenia and Kyrgyzstan. Companies elsewhere generally need a Russian legal entity (an LLC or sole-trader structure) or an authorised local partner selling on their behalf. Rules change, so we confirm your exact route first; we cannot guarantee acceptance."
  },
  {
    "q": "How do Wildberries fees work?",
    "a": "Commission depends on category and fulfilment model, and on top sit logistics to pickup points, warehouse storage and receiving, return handling and advertising. Participation in platform promotions usually means deeper discounts, sometimes co-funded. We model net margin per SKU on the current tariff tables before stock is committed rather than quoting a single generic rate."
  },
  {
    "q": "What is the difference between FBO and FBS on Wildberries?",
    "a": "Under FBO (often called FBW) you ship stock into Wildberries warehouses and the platform stores, picks and delivers — fastest delivery and usually the strongest search position, but storage and returns cost money. Under FBS stock stays in your or a partner's warehouse in Russia and you hand each order over within the agreed window. Many sellers combine both: bestsellers in FBO, long tail in FBS."
  },
  {
    "q": "Why is our buyout rate so low?",
    "a": "Because pickup-point shoppers order to try. Wrong size grids, colour that does not match the photos, thin fabric descriptions and late delivery all turn orders into refusals, and every refusal costs logistics both ways. Fixing cards, sizing and packaging usually lifts buyout faster than cutting price."
  },
  {
    "q": "What documents and marking do we need?",
    "a": "Expect EAEU conformity documents — an EAC certificate or declaration depending on category — plus Russian labelling, and Chestny Znak DataMatrix marking for categories such as apparel, footwear, perfume and some electronics. Trademark authorisation is needed for branded goods. We map the document pack per SKU before listing, not after a card is blocked."
  },
  {
    "q": "How do sanctions affect selling on Wildberries?",
    "a": "They can affect whether your company may register, which banks will process payouts, which carriers will move stock, and whether your product category is restricted for export to Russia. This is legal and banking territory: we flag the questions early and work alongside your lawyer and bank, but we do not provide legal advice and no route should be assumed until it is checked."
  },
  {
    "q": "Who owns the Wildberries account and product cards?",
    "a": "You do, where the account is registered to your entity. If a local partner structure is used, ownership, card rights and exit terms must be written into that agreement before launch — we help you specify them so ratings and history are not held hostage."
  },
  {
    "q": "Can you run Wildberries alongside Ozon and Yandex Market?",
    "a": "Yes, and most serious Russia sellers do. One Russian-language catalogue, one marking and document pack and, where the structure allows, one stock pool can serve several marketplaces, with pricing planned so promotions on one platform do not destroy margin on another."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Pickup-first",
    "label": "Try-on & collection points"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "FBO / FBS",
    "label": "Warehouse or seller stock"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Buyout rate"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Card rating & reviews"
  }
];

const heroChecks = [
  "Eligibility first: direct foreign-seller registration is limited to companies from countries Wildberries lists — including China, the UAE and EAEU/CIS states — otherwise you need a Russian entity or an authorised local partner; we verify your route before any spend, and acceptance is never guaranteed",
  "Russian-language product cards, size grids and rich content written for shoppers who order several sizes to a pickup point and keep one",
  "Unit economics modelled after category commission, logistics, storage, returns and promo discounts, because headline price on Wildberries is rarely the price you keep"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No legal route in",
    "body": "Registering from a country Wildberries does not accept, or discovering the entity and banking problem after stock is bought."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Documents and marking missing",
    "body": "EAC certificates, declarations or Chestny Znak codes absent, so cards are blocked or goods refused at the warehouse."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Cards not written in Russian",
    "body": "Machine-translated titles missing the words Russian shoppers actually type, invisible in search from day one."
  },
  {
    "icon": "fa-solid fa-shirt",
    "title": "Size grids shoppers cannot trust",
    "body": "No measurements, no model parameters, so buyers order three sizes and refuse two at the pickup point."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Buyout rate bleeding margin",
    "body": "Refusals and returns charged both ways, turning a busy store into a loss-maker."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promo discounts unmodelled",
    "body": "Joining every sale event because the algorithm seems to demand it, without checking what is left after commission and logistics."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photos below the category bar",
    "body": "Flat packshots beside rich infographic cards that answer sizing, fabric and care questions at a glance."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock in the wrong warehouse",
    "body": "FBO inventory far from demand, slow delivery promises and search positions sinking region by region."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Reviews and questions ignored",
    "body": "Unanswered buyer questions and unworked negative reviews dragging the card rating that ranking depends on."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Advertising without unit economics",
    "body": "Internal ads bidding on cards that lose money on every order once returns are counted."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasonality missed",
    "body": "Winter ranges arriving in January, 8 March and back-to-school peaks planned after competitors are already stocked."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Trademark and grey-import risk",
    "body": "Branded goods listed without authorisation, cards blocked and stock frozen mid-season."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Wildberries Account Management",
    "body": "Eligibility and entity-route check, registration support and the weekly trading rhythm once live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Product Cards & Catalog Management",
    "body": "Russian titles, characteristics, size grids and rich content completed to category standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Wildberries SEO & Discovery",
    "body": "Keyword research from Russian shopper queries, category placement and attribute completeness.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Internal Advertising & Promotions",
    "body": "Search and catalogue advertising plus sale-event participation, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-truck",
    "title": "FBO, FBS & Pickup-Point Logistics",
    "body": "Model choice, warehouse placement, supply planning and refusal-rate management."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Infographic Creative",
    "body": "Card imagery and infographics that answer size, fabric and use questions before ordering.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Buyout & Conversion Optimization",
    "body": "Sizing, packaging, price architecture and review work that turns orders into kept purchases.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Russia Expansion",
    "body": "SKU-level profit after every fee, plus a route across Ozon, Yandex Market and MegaMarket.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Russian keyword research from real shopper queries",
      "Competitor cards, prices and buyout signals by category",
      "EAC, marking and trademark document mapping per SKU"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Cards",
    "items": [
      "Titles with product type and key characteristics up front",
      "Size grids with measurements and model parameters stated",
      "Composition, care and country of manufacture in Russian",
      "Descriptions written for pickup-point try-on behaviour"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped by size and colour the way filters work",
      "Category placement matched to Wildberries taxonomy",
      "Barcode, article and marking-code discipline per variant",
      "Seasonal range architecture, core versus promotional lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Buyout and refusal-reason tracking by SKU and size",
      "Review and question analysis feeding card fixes",
      "Slow-size markdown and re-presentation cycle",
      "Continuous card updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — eligibility file, entity route and brand presentation",
    "Card maintenance, characteristics and seasonal refreshes included",
    "Price and competitor monitoring across Russian marketplaces"
  ],
  [
    "Buyer questions and reviews answered in Russian within platform norms",
    "Supply planning for FBO warehouses and FBS handover windows",
    "Refusals and returns tracked by cause, size and region"
  ],
  [
    "Promotion calendar maintenance and discount modelling",
    "Reporting on profit per SKU after commission, logistics and returns",
    "Weekly optimization queue prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Russian search behaviour inside Wildberries",
    "Titles and characteristics carrying the terms shoppers type",
    "Attribute completeness, which feeds filtering and ranking"
  ],
  [
    "Delivery speed by region through warehouse placement",
    "Card rating, review volume and buyout rate as ranking inputs",
    "Price position against comparable cards in the category"
  ],
  [
    "Stock availability kept honest in peak weeks",
    "Seasonal content refreshed ahead of demand peaks",
    "Competitor tracking across Wildberries, Ozon and Yandex Market"
  ]
];

const paidLists: string[][] = [
  [
    "Internal search and catalogue advertising by query cluster",
    "Sale-event participation chosen by margin, not by pressure",
    "Discount depth modelled against buyout rate, not order count"
  ],
  [
    "Campaign timing around 11.11, Black Friday, New Year and 8 March",
    "Infographic creative refreshed for every event window",
    "New-card launch support separated from evergreen trading"
  ],
  [
    "Bids capped by SKU-level profit after all platform fees",
    "Budget split across Wildberries and other Russian channels",
    "Advertising measured on kept purchases, not clicks or orders"
  ]
];

const healthLists: string[][] = [
  [
    "Card rating, reviews and buyer-question response monitoring",
    "Blocked or flagged cards, document and marking status",
    "FBS handover times and FBO supply-slot discipline"
  ],
  [
    "Buyout rate and refusal causes by SKU, size and region",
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
    "img": "/images/fsh-merchandising.webp",
    "alt": "A shirt, wallet, glasses and accessories laid out flat",
    "title": "Fashion card presentation"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded garments packed in an open cardboard box",
    "title": "Returns-ready packaging"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tubes, jars and bottles arranged on striped fabric",
    "title": "Beauty card imagery"
  },
  {
    "img": "/images/jwl-gifting.webp",
    "alt": "Rings and a necklace displayed in a lit glass case",
    "title": "Jewellery presentation"
  },
  {
    "img": "/images/sft-merchandising.webp",
    "alt": "Dumbbells, resistance bands and a skipping rope on wood",
    "title": "Sporting goods cards"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A bright minimalist living room with a curved white sofa",
    "title": "Home category imagery"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a van",
    "title": "Pickup-point delivery"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing shoes into boxes among stacked parcels",
    "title": "Seller warehouse operations"
  }
];

const creativeLists: string[][] = [
  [
    "Infographic first frames that answer size and use questions",
    "Size-grid and measurement graphics on every apparel card",
    "Colour-accurate photography across every variant",
    "Lifestyle context for fashion, beauty and home lines"
  ],
  [
    "Rich content blocks where the category supports them",
    "Seasonal and sale-event creative refreshed in advance",
    "Packaging presentation that survives pickup-point handling",
    "Short product clips for fit- and feature-led lines"
  ]
];

const journeyLabels = [
  "Search",
  "Product card",
  "Pickup-point try-on",
  "Kept purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable cards, promo depth planned",
      "Range architecture, core lines beside seasonal heroes",
      "Discounts chosen by margin, not algorithm anxiety"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Infographics that survive grid comparison",
      "Size grids and measurements shoppers can trust",
      "Delivery promise kept honest by region"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Card rating defended through review work",
      "Questions answered in Russian, fast",
      "Documents and marking in order before listing"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal drops returning buyers look for",
      "Size availability in the sizes that actually sell",
      "Quality that earns the second order"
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
      "Stock placed in regional warehouses before peaks"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Event participation modelled per SKU after all fees",
      "Markdown cadence by size and colour, not blanket cuts",
      "Price monitoring across Russian marketplaces during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Internal advertising scaled for event windows",
      "Card imagery and titles refreshed ahead of peak",
      "New lines launched inside event traffic, not after it"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Event",
    "items": [
      "Profit after commission, logistics, storage and refusals",
      "Buyout quality of event buyers versus evergreen buyers",
      "Learnings fed into the next seasonal plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Eligibility & Audit",
    "body": "Entity route, banking and shipping feasibility, documents, marking, cards, pricing and buyout. If you cannot sell legally and profitably, we say so here."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Russian keyword and competitor research, category price architecture, plus a margin model with every platform fee in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Russian retail calendar, with fulfilment model, warehouse placement and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Cards, size grids, infographics and documents fixed before advertising spend starts."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Internal advertising and sale events timed to demand, scaled only where SKU profit holds."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Rating, buyout and stock monitored weekly, then scaling — more categories, or adjacent Russian marketplaces."
  }
];

const fitRows = [
  {
    "goal": "Check if we can sell at all",
    "fit": "Eligibility audit — entity route, banking, shipping and category restrictions."
  },
  {
    "goal": "Launch on Wildberries",
    "fit": "Registration support, document pack, Russian cards and first supply plan."
  },
  {
    "goal": "Fix a low buyout rate",
    "fit": "Size grids, infographics, packaging and refusal-reason analysis."
  },
  {
    "goal": "Improve search visibility",
    "fit": "Wildberries SEO, attribute completeness and warehouse placement."
  },
  {
    "goal": "Make promotions profitable",
    "fit": "Event participation and discount depth modelled per SKU."
  },
  {
    "goal": "Protect card rating",
    "fit": "Russian review and question management, quality feedback loops."
  },
  {
    "goal": "Clear slow sizes and colours",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across Russia",
    "fit": "One catalogue and document pack across Wildberries, Ozon and Yandex Market."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Honest About Eligibility",
    "body": "Foreign-seller routes are limited and sanctions are real; we check first and say no when the answer is no."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Russian-Language Cards",
    "body": "Titles, characteristics and buyer answers written in Russian for Russian shoppers."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Buyout-Rate Focus",
    "body": "We optimise for kept purchases, because refusals are where Wildberries margin goes."
  },
  {
    "icon": "fa-solid fa-file-circle-check",
    "title": "Documents & Marking Discipline",
    "body": "EAC and Chestny Znak mapped per SKU before listing, not after a block."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Fulfilment Model Judgement",
    "body": "FBO, FBS or a hybrid chosen on delivery speed and total cost, region by region."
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
    "body": "Wildberries alongside Ozon and Yandex Market on one catalogue plan."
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
    "name": "Nordvelt Apparel",
    "sub": "Wildberries — clothing",
    "img": "/images/fsh-acquisition.webp",
    "alt": "A woman filming clothing content beside a sofa and tripod camera",
    "gallery": "Nordvelt size-grid rebuild",
    "challenge": "Strong orders, weak buyout: no measurement grids and colour photos that did not match the garments.",
    "services": "Cards, creative and buyout optimization.",
    "strategy": "Rebuild cards with measurement grids and infographics, then place core sizes in regional FBO warehouses.",
    "result": "Buyout and card rating up, refusal logistics cost down on core lines.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Buyout rate"
      },
      {
        "value": "Fewer",
        "label": "Refusals"
      },
      {
        "value": "Steadier",
        "label": "Card rating"
      }
    ]
  },
  {
    "name": "Lumea Beauty",
    "sub": "Wildberries — cosmetics",
    "img": "/images/bty-acquisition.webp",
    "alt": "Hands holding an open powder compact with a mirror",
    "gallery": "Lumea rich-content cards",
    "challenge": "Good product buried under machine-translated cards with no ingredient or use detail in Russian.",
    "services": "Russian cards, documents and internal advertising.",
    "strategy": "Rewrite cards in Russian, complete the EAC document pack, then advertise only SKUs with proven margin.",
    "result": "Search visibility and kept orders up through the 8 March peak.",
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
        "value": "Lower",
        "label": "Ad waste"
      }
    ]
  },
  {
    "name": "Kitchenary Home",
    "sub": "Wildberries — kitchen goods",
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "gallery": "Kitchenary seasonal range edit",
    "challenge": "Sales only in sale events, with slow colours tying up FBO storage fees.",
    "services": "Range operations, promotions and analytics.",
    "strategy": "Variant-level markdown cadence, seasonal ranges planned ahead, event participation modelled per SKU.",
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
        "value": "Steadier",
        "label": "Full-price mix"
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
    <div className="wld-card-head">
      <span className="wld-tile wld-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="wld-list-card">
      <div className="wld-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function WildberriesSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero wld-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Wildberries Seller Management</Pill>
              <h1>Wildberries Seller Management for Brands Selling in Russia</h1>
              <p className="lead">Wildberries is Russia's largest marketplace, built on fashion, beauty and everyday goods, a dense network of pickup points where shoppers try items on and refuse what does not fit, and an algorithm that rewards price, availability and buyout rate. It is also one of the hardest markets for a foreign brand to enter cleanly: seller eligibility depends on where your company is registered, product documents and marking rules are strict, and sanctions affect payments and shipping routes. We check whether you can sell at all before we build the store, then run cards, stock and advertising like a local team.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row wld-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Wildberries audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="wld-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="A clothing store rail of colourful garments under industrial lighting"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="wld-hero-stats">
                {heroStats.map((s) => (
                  <div className="wld-hero-stat" key={s.label}>
                    <span className="wld-hero-stat-icon">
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
      <section className="section wld-page">
        <div className="container">
          <div className="wld-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Wildberries seller challenges we solve</h2>
            <p className="lead">Wildberries rewards cards that Russian shoppers can find, trust and keep after trying at a pickup point. Most stalled sellers have an eligibility, document or buyout problem long before advertising is the issue.</p>
          </div>
          <div className="wld-prob-grid">
            {problems.map((pr) => (
              <article className="wld-prob-card" key={pr.title}>
                <span className="wld-tile wld-tile-orange wld-tile-lg">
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
      <section className="section section-soft wld-page">
        <div className="container">
          <div className="wld-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Wildberries services</h2>
            <p className="lead">Eight services covering the whole Russian operation. On Wildberries, the legal route in, documents and buyout rate gate everything else, so that is where the work starts.</p>
          </div>
          <div className="wld-services-grid">
            {services.map((sv) => (
              <article className="wld-service-card" key={sv.num}>
                <p className="wld-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="wld-closing">Selling elsewhere in Russia too? See <Link href="/ozon-seller-management/">Ozon</Link>, <Link href="/yandex-market-seller-management/">Yandex Market</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft wld-page">
        <div className="container">
          <div className="wld-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Supply discipline and refusal management are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="wld-closing">Same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Wildberries.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section wld-page">
        <div className="container">
          <div className="wld-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Card work is unusually front-loaded, because Russian search, document checks and pickup-point try-on all judge the listing before the shopper keeps the product.</p>
          </div>
          <div className="wld-ops-grid">
            {catalogCards.map((c) => (
              <article className="wld-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wld-closing">On the last few brands we took on, most apparel cards had no measurement grid. Adding one is usually free buyout and fewer refusals.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft wld-page">
        <div className="container">
          <div className="wld-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Wildberries search &amp; organic visibility</h2>
            <p className="lead">Wildberries discovery mixes internal search, category browsing, recommendations and sale events. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="wld-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  wld-page">
        <div className="container">
          <div className="wld-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Wildberries advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on Wildberries centre on internal advertising and sale-event participation. Timing them to the Russian calendar and capping them by SKU profit matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="wld-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft wld-page">
        <div className="container">
          <div className="wld-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">The card is the storefront, and the first frame does most of the selling. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="wld-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="wld-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="wld-bullets-card">
            <div className="wld-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="wld-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section wld-page wld-navy">
        <div className="container">
          <div className="wld-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Wildberries, sizing clarity, price and delivery speed decide whether an order is kept.</p>
          </div>
          <div className="wld-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="wld-journey-item">
                <h4 className="wld-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right wld-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wld-conv-grid">
            {conversionCards.map((c) => (
              <article className="wld-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list wld-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="wld-closing wld-closing-navy">A brand that only trades in sale events quietly trains shoppers to wait and pays refusal logistics for the privilege. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  wld-page">
        <div className="container">
          <div className="wld-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Card rating, buyout rate and document status affect ranking and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section wld-page">
        <div className="container">
          <div className="wld-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Russian retail calendar concentrates around 11.11, Black Friday, New Year, 23 February, 8 March, back-to-school and the dacha season. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="wld-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="wld-timeline-item">
                <h4 className="wld-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right wld-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wld-ops-grid">
            {campaignCards.map((c) => (
              <article className="wld-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wld-closing">Peak moments are won on documents, cards and warehouse placement, not last-minute price cuts. Treating 11.11 as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft wld-page">
        <div className="container">
          <div className="wld-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Wildberries growth process</h2>
            <p className="lead">Six steps. Eligibility, documents and card quality sit at the front, because nothing else can start until the brand may sell and products are shoppable.</p>
          </div>
          <div className="wld-steps-grid">
            {steps.map((st) => (
              <article className="wld-step-card" key={st.num}>
                <p className="wld-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="wld-closing">Advertising a card with a broken size grid is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section wld-page">
        <div className="container">
          <div className="wld-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Wildberries services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="wld-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`wld-compare-row${i % 2 === 1 ? " wld-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft wld-page">
        <div className="container">
          <div className="wld-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Wildberries</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="wld-why-grid">
            {whyUs.map((w) => (
              <article className="wld-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section wld-page">
        <div className="container">
          <div className="wld-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Wildberries results &amp; case studies</h2>
            <p className="lead">Three brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="wld-case-grid">
            {cases.map((c) => (
              <article className="wld-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="wld-case-sub">{c.sub}</p>
                <Image className="wld-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="wld-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="wld-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="wld-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="wld-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="wld-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="wld-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="wld-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row wld-case-btns">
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
      <section className="section wld-page">
        <div className="container">
          <div className="wld-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Wildberries FAQs</h2>
            <p className="lead">Eight questions that come up in most Wildberries conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section wld-page final-cta-blue wld-cta">
        <div className="container">
          <h2>Find out whether your brand can sell profitably on Wildberries</h2>
          <p className="lead">Book a Wildberries audit. We will review your eligibility route, documents and marking, card quality, pricing, fulfilment model and buyout rate, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row wld-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Wildberries audit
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
