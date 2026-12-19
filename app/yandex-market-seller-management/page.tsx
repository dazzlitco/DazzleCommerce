import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Yandex Market Seller Management Agency | Russia Marketplace Growth",
  description: "Yandex Market seller management for brands selling in Russia: cross-border FBS and FBP routes, Russian-language listings, Yandex ecosystem visibility, boost advertising and pickup-point delivery.",
  alternates: { canonical: "https://dazzlecommerce.com/yandex-market-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/yandex-market-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Yandex Market Seller Management Agency | Russia Marketplace Growth",
    description: "Yandex Market seller management for brands selling in Russia: cross-border FBS and FBP routes, Russian-language listings, Yandex ecosystem visibility, boost advertising and pickup-point delivery.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yandex Market Seller Management Agency | Russia Marketplace Growth",
    description: "Yandex Market seller management for brands selling in Russia: cross-border FBS and FBP routes, Russian-language listings, Yandex ecosystem visibility, boost advertising and pickup-point delivery.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign company sell on Yandex Market?",
    "a": "Yes, through its cross-border programme for foreign companies, provided the goods are located outside Russia when the order is placed and your country and category are eligible. Settlement currency and logistics model are chosen at registration. Domestic models such as FBY, where stock sits in Yandex warehouses, generally require a Russian legal entity. We confirm your exact route first; acceptance is never guaranteed."
  },
  {
    "q": "What fulfilment models can foreign sellers use?",
    "a": "Cross-border sellers typically work through FBS (you store and pack, then hand orders to a Market sorting point), FBS Last Mile (you bring orders into Russia to a pickup or sorting point) or FBP (stock pre-positioned with a partner fulfilment warehouse). There is no direct foreign-seller equivalent of domestic FBY, so delivery speed has to be engineered through partners."
  },
  {
    "q": "How do Yandex Market fees work?",
    "a": "Commission depends on category and model, and logistics, returns, Plus-points mechanics and advertising sit on top. Category rates have been revised aggressively in recent years, in both directions. We model net margin per SKU on the current tables for your model before stock is committed rather than quoting a generic rate."
  },
  {
    "q": "Why do our offers lose to other sellers on the same card?",
    "a": "Yandex Market grew out of price comparison: shoppers see offers side by side, and delivery time, price, rating and Plus benefits decide the click. A slow cross-border promise against a locally stocked offer loses even at a lower price, which is why logistics design comes before advertising."
  },
  {
    "q": "What documents and marking do we need?",
    "a": "Expect EAEU conformity documents — an EAC certificate or declaration depending on category, usually held through an authorised representative inside the EAEU — Russian labelling, and Chestny Znak marking for categories such as apparel, footwear and perfume. Branded goods need trademark authorisation. We map the pack per SKU before listing."
  },
  {
    "q": "How do sanctions affect selling on Yandex Market?",
    "a": "They can affect country eligibility, settlement currency and banking, carrier routes into Russia, and whether your category may be exported there at all. We flag these questions early and work alongside your lawyer and bank; we do not provide legal advice and no route should be assumed until checked."
  },
  {
    "q": "Who owns the Yandex Market store and catalogue?",
    "a": "You do, where the store is registered to your company. Cards, ratings and trading history sit with your business; we operate with the access you grant and documentation stays with you."
  },
  {
    "q": "Can you run Yandex Market alongside Ozon and Wildberries?",
    "a": "Yes, and it often works best as the second or third Russian channel once documents, Russian content and a fulfilment partner exist. One catalogue can serve all three, with pricing planned so promotions do not undercut each other."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-globe",
    "value": "Cross-border",
    "label": "Foreign-company route"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "FBS / FBP",
    "label": "Seller & partner models"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Ecosystem visibility"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Rating & service"
  }
];

const heroChecks = [
  "Eligibility first: foreign companies can sell cross-border while goods are outside Russia at order time, under FBS-style models — domestic FBY warehousing generally needs a Russian entity; we verify your route, banking and shipping before any spend, and acceptance is never guaranteed",
  "Russian-language cards with complete characteristics, because Yandex shoppers filter and compare specifications before price",
  "Unit economics modelled after category commission, cross-border logistics, returns and boost advertising, so ecosystem traffic is profitable traffic"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Cross-border rules assumed",
    "body": "Planning domestic warehousing as a foreign company, then discovering the model does not allow it."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Documents and marking missing",
    "body": "No EAC pack or EAEU representative, so cards cannot go live or goods stall at the border."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Cards not written in Russian",
    "body": "Titles and characteristics missing the terms and filters Russian shoppers compare by."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promise too slow",
    "body": "Cross-border lead times losing every side-by-side offer comparison against local stock."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price-only competition",
    "body": "Chasing the cheapest offer slot while commission, logistics and returns erase the margin."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Thin imagery and characteristics",
    "body": "Cards that withhold specification detail in a marketplace built on comparison."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "No fulfilment partner plan",
    "body": "FBS handover, sorting-point and returns routes improvised after launch."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Cross-border returns unplanned",
    "body": "Refused and returned parcels with no economical route back into sellable stock."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Questions answered late",
    "body": "Buyer questions and reviews unworked, denting the rating offer ranking depends on."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Boost advertising without economics",
    "body": "Paying to lift offers whose delivery time or margin cannot convert the click."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "11.11, Black Friday and New Year arriving with stock still in transit."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Trademark and grey-import risk",
    "body": "Branded goods listed without authorisation, offers blocked mid-season."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Yandex Market Account Management",
    "body": "Cross-border eligibility check, registration support and the weekly trading rhythm once live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Product Cards & Catalog Management",
    "body": "Russian titles, characteristics and imagery completed for comparison shoppers."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Yandex Market SEO & Discovery",
    "body": "Keyword research across Market search and the wider Yandex ecosystem.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Boost Advertising & Promotions",
    "body": "Offer boosting and sale events where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-truck",
    "title": "FBS, Last Mile & FBP Logistics",
    "body": "Model choice, partner fulfilment and delivery-promise engineering."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Card Creative",
    "body": "Imagery and specification graphics that survive side-by-side comparison.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Offer & Conversion Optimization",
    "body": "Price, delivery, rating and Plus-benefit architecture that wins the offer slot.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Russia Expansion",
    "body": "SKU-level profit after every fee, plus a route across Ozon, Wildberries and MegaMarket.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Russian keyword research from Market and Yandex search behaviour",
      "Competitor offer, price and delivery-time analysis",
      "EAC, marking and trademark document mapping per SKU"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Cards",
    "items": [
      "Titles with brand, product and key specification clear",
      "Complete characteristics for filtering and comparison",
      "Compatibility, dimensions and what's-in-the-box detail",
      "Copy written in Russian for specification-led shoppers"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, capacity",
      "Category placement matched to Market taxonomy",
      "Barcode, article and marking-code discipline per variant",
      "Offer architecture where several sellers share a card"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Offer win-rate tracking by SKU and delivery promise",
      "Returns-reason analysis feeding card fixes",
      "Slow-line markdown and re-presentation cycle",
      "Continuous card updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — cross-border file, storefront and brand presentation",
    "Card maintenance, characteristics and seasonal refreshes included",
    "Price and competitor-offer monitoring across Russian marketplaces"
  ],
  [
    "Buyer questions and reviews answered in Russian",
    "Handover and sorting-point discipline monitored daily",
    "Returns routed back into sellable stock economically"
  ],
  [
    "Promotion calendar maintenance and discount modelling",
    "Reporting on profit per SKU after commission, logistics and returns",
    "Weekly optimization queue prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Russian shopper search behaviour",
    "Titles and characteristics carrying the terms shoppers type",
    "Attribute completeness, which feeds filtering and comparison"
  ],
  [
    "Delivery promise as a ranking and conversion input",
    "Rating and review volume as standing offer-ranking inputs",
    "Plus-points and benefit presentation where eligible"
  ],
  [
    "Ecosystem visibility across Yandex search surfaces",
    "Price position against comparable offers on shared cards",
    "Competitor tracking across Yandex Market, Ozon and Wildberries"
  ]
];

const paidLists: string[][] = [
  [
    "Offer boosting tested by category and delivery promise",
    "Sale-event offers constructed by margin and stock position",
    "Plus-benefit mechanics modelled into the offer price"
  ],
  [
    "Campaign timing around 11.11, Black Friday, New Year and 8 March",
    "Card imagery and characteristics refreshed for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Bids capped by SKU-level profit after all platform fees",
    "Budget split across Yandex Market and other Russian channels",
    "Promotion measured on kept orders and net margin, not clicks"
  ]
];

const healthLists: string[][] = [
  [
    "Rating, reviews and buyer-question response monitoring",
    "Blocked or flagged offers, document and marking status",
    "Handover time and delivery-promise performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock cover with fulfilment partners by demand region",
    "Price monitoring against competing offers"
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
    "img": "/images/walmart-tile-main.webp",
    "alt": "A white game controller with coloured buttons in close-up",
    "title": "Gaming category cards"
  },
  {
    "img": "/images/daraz-tile-main.webp",
    "alt": "Eyeglasses arranged on a lit circular display",
    "title": "Accessories presentation"
  },
  {
    "img": "/images/aliexpress-tile-lifestyle.webp",
    "alt": "A winter living room with a wood stove and large windows",
    "title": "Home lifestyle imagery"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold rings displayed on stands in a jewellery shop",
    "title": "Jewellery card imagery"
  },
  {
    "img": "/images/fdb-hero.webp",
    "alt": "Shelves of packaged coffee and tea bags in a store",
    "title": "Grocery and pantry cards"
  },
  {
    "img": "/images/sft-hero.webp",
    "alt": "People training with resistance bands in a dark gym",
    "title": "Sporting goods imagery"
  },
  {
    "img": "/images/tvv-warehouse.webp",
    "alt": "A worker checking stock among warehouse shelving",
    "title": "Partner fulfilment operations"
  },
  {
    "img": "/images/international-ecommerce-expansion-checkout.webp",
    "alt": "A laptop showing an online checkout beside payment cards",
    "title": "Ecosystem checkout journey"
  }
];

const creativeLists: string[][] = [
  [
    "Specification graphics that survive offer comparison",
    "Scale, dimension and compatibility visuals",
    "What's-in-the-box detail stated visually",
    "Lifestyle context for home and tech lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Seasonal and sale-event creative refreshed in advance",
    "Brand presentation maintained to marketplace standard",
    "Short product clips for demonstration-led lines"
  ]
];

const journeyLabels = [
  "Yandex search",
  "Offer comparison",
  "Pickup point",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price and delivery promise against competing offers",
      "Range architecture, core lines beside seasonal heroes",
      "Plus benefits presented where they change the decision"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives side-by-side comparison",
      "Characteristic completeness for filtering shoppers",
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
      "Cross-border stock in transit well before peaks"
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
      "Boost advertising scaled for event windows",
      "Card imagery and titles refreshed ahead of peak",
      "New lines launched inside event traffic, not after it"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Event",
    "items": [
      "Profit after commission, logistics and returns",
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
    "body": "Cross-border route, settlement and shipping feasibility, documents, marking, cards, pricing and delivery promise. If the route does not work, we say so here."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Russian keyword and competitor-offer research, category price architecture, plus a margin model with every platform fee in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Russian retail calendar, with fulfilment model per SKU and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Cards, characteristics, imagery and documents fixed before advertising spend starts."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Boost advertising and sale events timed to demand, scaled only where SKU profit holds."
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
    "fit": "Cross-border eligibility audit — country, category, settlement and shipping."
  },
  {
    "goal": "Launch on Yandex Market",
    "fit": "Registration support, document pack, Russian cards and fulfilment partner plan."
  },
  {
    "goal": "Win the offer slot",
    "fit": "Price, delivery-promise and rating architecture against competing offers."
  },
  {
    "goal": "Improve ecosystem visibility",
    "fit": "Market SEO plus characteristic completeness and Plus presentation."
  },
  {
    "goal": "Speed up delivery",
    "fit": "FBS, Last Mile or FBP design with partner fulfilment."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock in transit, content and deals planned for 11.11 and New Year."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across Russia",
    "fit": "One catalogue and document pack across Yandex Market, Ozon and Wildberries."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-globe",
    "title": "Cross-Border Route Knowledge",
    "body": "Foreign-company models, settlement choices and their limits checked before you commit stock."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Honest About Sanctions",
    "body": "Eligibility, banking and shipping constraints named plainly, with your lawyer and bank in the loop."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Russian-Language Cards",
    "body": "Titles, characteristics and buyer answers written in Russian."
  },
  {
    "icon": "fa-solid fa-file-circle-check",
    "title": "Documents & Marking Discipline",
    "body": "EAC through an EAEU representative and Chestny Znak mapped per SKU."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery-Promise Engineering",
    "body": "Fulfilment design treated as a ranking input, not an afterthought."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "SKU-Level Profit Reporting",
    "body": "Net margin after commission, logistics, advertising and returns."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Russian Calendar Discipline",
    "body": "11.11 to 8 March planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Marketplace Capability",
    "body": "Yandex Market alongside Ozon and Wildberries on one catalogue plan."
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
    "name": "Voltway Auto Parts",
    "sub": "Yandex Market — auto accessories",
    "img": "/images/aut-catalog.webp",
    "alt": "A classic car parked in a warehouse of shelved boxes",
    "gallery": "Voltway fitment-data rebuild",
    "challenge": "Correct parts, unfindable cards: no fitment characteristics for shoppers filtering by vehicle.",
    "services": "Cards, characteristics and offer optimization.",
    "strategy": "Rebuild cards in Russian with complete fitment data, then engineer FBP stock for faster delivery promises.",
    "result": "Offer win-rate and kept orders up against locally stocked rivals.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Offer win-rate"
      },
      {
        "value": "Faster",
        "label": "Delivery promise"
      },
      {
        "value": "More",
        "label": "Kept orders"
      }
    ]
  },
  {
    "name": "Hartfield Home Living",
    "sub": "Yandex Market — home & furniture",
    "img": "/images/fur-merchandising.webp",
    "alt": "A bright minimalist living room with a curved white sofa",
    "gallery": "Hartfield seasonal range edit",
    "challenge": "Slow variants and spring home-refresh moments missed because drops were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence, seasonal ranges planned ahead, boost spend capped by SKU profit.",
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
    "name": "Atelier Lumen",
    "sub": "Yandex Market — jewellery",
    "img": "/images/jwl-merchandising.webp",
    "alt": "A jeweller working at a bench with tools and materials",
    "gallery": "Atelier Lumen card rebuild",
    "challenge": "Handmade quality invisible in thin cards with no material, size or care detail in Russian.",
    "services": "Russian cards, imagery and peak planning.",
    "strategy": "Rebuild cards with material and sizing detail, then plan 8 March gifting stock and creative a quarter out.",
    "result": "Conversion and peak sell-through up, returns down on core lines.",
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
    <div className="ynx-card-head">
      <span className="ynx-tile ynx-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ynx-list-card">
      <div className="ynx-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function YandexMarketSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ynx-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Yandex Market Seller Management</Pill>
              <h1>Yandex Market Seller Management for Brands Selling in Russia</h1>
              <p className="lead">Yandex Market sits inside Russia's biggest internet ecosystem — search, maps, delivery and the Yandex Plus subscription — and its shoppers arrive comparison-trained, checking specifications and prices across sellers before they buy. For foreign companies the cross-border route is real but specific: goods generally sit outside Russia when the order is placed, fulfilment runs through seller or partner models rather than domestic warehousing, and delivery speed is yours to engineer. Add EAC documents, Russian-language cards and sanctions-shaped banking and shipping, and Yandex Market rewards preparation. We check the route first, then run the store like a local team.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ynx-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Yandex Market audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ynx-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-marketplace-eu-warehouse.webp"
                  alt="A long warehouse aisle of racking stacked with cardboard boxes"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ynx-hero-stats">
                {heroStats.map((s) => (
                  <div className="ynx-hero-stat" key={s.label}>
                    <span className="ynx-hero-stat-icon">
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
      <section className="section ynx-page">
        <div className="container">
          <div className="ynx-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Yandex Market seller challenges we solve</h2>
            <p className="lead">Yandex Market rewards offers that comparison-trained Russian shoppers can verify quickly — specifications, price, delivery time and rating side by side. Most stalled sellers have a cross-border logistics or content problem long before advertising is the issue.</p>
          </div>
          <div className="ynx-prob-grid">
            {problems.map((pr) => (
              <article className="ynx-prob-card" key={pr.title}>
                <span className="ynx-tile ynx-tile-orange ynx-tile-lg">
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
      <section className="section section-soft ynx-page">
        <div className="container">
          <div className="ynx-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Yandex Market services</h2>
            <p className="lead">Eight services covering the whole Russian operation. On Yandex Market, the cross-border route, documents and delivery promise gate everything else, so that is where the work starts.</p>
          </div>
          <div className="ynx-services-grid">
            {services.map((sv) => (
              <article className="ynx-service-card" key={sv.num}>
                <p className="ynx-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ynx-closing">Selling elsewhere in Russia too? See <Link href="/ozon-seller-management/">Ozon</Link>, <Link href="/wildberries-seller-management/">Wildberries</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ynx-page">
        <div className="container">
          <div className="ynx-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Handover discipline and delivery-promise honesty are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ynx-closing">Same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Yandex Market.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ynx-page">
        <div className="container">
          <div className="ynx-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Card work is unusually front-loaded, because Russian search, document checks and side-by-side offer comparison all judge the listing before the shopper does.</p>
          </div>
          <div className="ynx-ops-grid">
            {catalogCards.map((c) => (
              <article className="ynx-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ynx-closing">On the last few brands we took on, most cards were missing half their characteristics. Completing them is usually free visibility in filtered search.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ynx-page">
        <div className="container">
          <div className="ynx-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Yandex Market search &amp; organic visibility</h2>
            <p className="lead">Yandex Market discovery mixes Market search, category browsing, ecosystem surfaces and sale events. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ynx-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ynx-page">
        <div className="container">
          <div className="ynx-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Yandex Market advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on Yandex Market centre on offer boosting and sale-event participation. Timing them to the Russian calendar and capping them by SKU profit matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ynx-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ynx-page">
        <div className="container">
          <div className="ynx-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">The card is the storefront in offer comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="ynx-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ynx-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ynx-bullets-card">
            <div className="ynx-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ynx-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ynx-page ynx-navy">
        <div className="container">
          <div className="ynx-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Yandex Market, specification clarity, price and delivery promise decide which offer wins.</p>
          </div>
          <div className="ynx-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ynx-journey-item">
                <h4 className="ynx-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ynx-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ynx-conv-grid">
            {conversionCards.map((c) => (
              <article className="ynx-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ynx-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ynx-closing ynx-closing-navy">Boosting an offer with a slow delivery promise just pays to lose the comparison faster. Fixing logistics first is often worth more than any bid.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ynx-page">
        <div className="container">
          <div className="ynx-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Rating, delivery-promise performance and document status affect offer ranking and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ynx-page">
        <div className="container">
          <div className="ynx-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Russian retail calendar concentrates around 11.11, Black Friday, New Year, 23 February, 8 March, back-to-school and the dacha season. Planning range and cross-border stock around them decides a large share of the year.</p>
          </div>
          <div className="ynx-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ynx-timeline-item">
                <h4 className="ynx-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ynx-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ynx-ops-grid">
            {campaignCards.map((c) => (
              <article className="ynx-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ynx-closing">Peak moments are won on documents, cards and stock already in transit, not last-minute price cuts. Treating 11.11 as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ynx-page">
        <div className="container">
          <div className="ynx-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Yandex Market growth process</h2>
            <p className="lead">Six steps. Eligibility, documents and card quality sit at the front, because nothing else can start until the brand may sell and products are shoppable.</p>
          </div>
          <div className="ynx-steps-grid">
            {steps.map((st) => (
              <article className="ynx-step-card" key={st.num}>
                <p className="ynx-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ynx-closing">Boosting a thin card with a slow delivery promise is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ynx-page">
        <div className="container">
          <div className="ynx-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Yandex Market services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="ynx-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ynx-compare-row${i % 2 === 1 ? " ynx-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ynx-page">
        <div className="container">
          <div className="ynx-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Yandex Market</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="ynx-why-grid">
            {whyUs.map((w) => (
              <article className="ynx-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ynx-page">
        <div className="container">
          <div className="ynx-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Yandex Market results &amp; case studies</h2>
            <p className="lead">Three brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="ynx-case-grid">
            {cases.map((c) => (
              <article className="ynx-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ynx-case-sub">{c.sub}</p>
                <Image className="ynx-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ynx-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ynx-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ynx-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ynx-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ynx-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ynx-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ynx-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ynx-case-btns">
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
      <section className="section ynx-page">
        <div className="container">
          <div className="ynx-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Yandex Market FAQs</h2>
            <p className="lead">Eight questions that come up in most Yandex Market conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ynx-page final-cta-blue ynx-cta">
        <div className="container">
          <h2>Find out whether your brand can sell profitably on Yandex Market</h2>
          <p className="lead">Book a Yandex Market audit. We will review your cross-border eligibility, documents and marking, card quality, pricing, fulfilment model and delivery promise, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ynx-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Yandex Market audit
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
