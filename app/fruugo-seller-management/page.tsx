import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Fruugo Seller Management Agency | Global Cross-Border Marketplace Growth",
  description: "Fruugo seller management for brands selling cross-border from the UK and beyond: feed and catalogue quality, localised listings, delivery promises, returns and multi-country growth.",
  alternates: { canonical: "https://dazzlecommerce.com/fruugo-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/fruugo-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Fruugo Seller Management Agency | Global Cross-Border Marketplace Growth",
    description: "Fruugo seller management for brands selling cross-border from the UK and beyond: feed and catalogue quality, localised listings, delivery promises, returns and multi-country growth.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fruugo Seller Management Agency | Global Cross-Border Marketplace Growth",
    description: "Fruugo seller management for brands selling cross-border from the UK and beyond: feed and catalogue quality, localised listings, delivery promises, returns and multi-country growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Fruugo?",
    "a": "Fruugo reviews sellers and category fit, and acceptance sits with Fruugo. You will need a quality product feed, reliable international delivery and a returns route that works per market. We prepare the case so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Fruugo fees and terms work?",
    "a": "Commission and any campaign costs depend on category and agreement, and your real cost stack includes international postage, duties handling and returns, which vary sharply by country. We model net margin per product per market before launch, rather than quoting generic rates."
  },
  {
    "q": "Which countries should we sell in first?",
    "a": "The ones where landed price, delivery time and category demand already work — usually a sequenced shortlist, not every storefront at once. We rank markets by modelled margin and expand once the first group trades profitably."
  },
  {
    "q": "Who handles localisation, currency and language?",
    "a": "Fruugo localises storefronts, currencies and much of the shopping experience. Your feed still needs clean titles, attributes, sizes and units that localise well, and customer care that can answer in the shopper's language. We build that into the workflow."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually feed and delivery detail: missing attributes that drive filtering, vague sizing, or delivery times and landed prices that lose against local retailers. Cross-border shoppers compare total cost and wait, not just product price."
  },
  {
    "q": "What about customs, duties and restricted categories?",
    "a": "Cross-border rules differ by destination — customs, tax collection, labelling and restricted categories all vary and change over time. We map them for your target markets before launch rather than discovering gaps through refused parcels."
  },
  {
    "q": "Who owns the Fruugo account and catalogue?",
    "a": "You do, always. The account, feed, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Fruugo alongside eBay and our own store?",
    "a": "Yes. One catalogue and stock pool can serve several global channels, with pricing and delivery promises planned per market so channels do not undercut each other. See our eBay and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-globe",
    "value": "Global",
    "label": "Multi-country reach"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Localised",
    "label": "Language & currency"
  },
  {
    "icon": "fa-solid fa-plane-departure",
    "value": "Cross-border",
    "label": "International delivery"
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "value": "Returns",
    "label": "Planned, not feared"
  }
];

const heroChecks = [
  "Honest model first: Fruugo acceptance and category fit sit with Fruugo — we build the feed, delivery and returns case before you commit stock",
  "One catalogue localised properly — titles, sizes, currencies and delivery times that make sense in each market",
  "Pricing modelled after commissions, international postage, duties handling and returns, country by country"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No market-fit case",
    "body": "Listing everywhere at once with no view on which countries fit the range."
  },
  {
    "icon": "fa-solid fa-rss",
    "title": "Feed quality problems",
    "body": "Missing attributes, broken variants and stale stock syncing to every storefront."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Localisation gaps",
    "body": "Titles, sizes and units that do not translate into local search behaviour."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Home-market jargon instead of the terms shoppers type in each country."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below global bar",
    "body": "Thin image sets beside local retailers in every market at once."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Postage-blind pricing",
    "body": "Prices that ignore international delivery, duties handling and returns cost."
  },
  {
    "icon": "fa-solid fa-plane",
    "title": "Delivery promises broken",
    "body": "Dispatch and transit times that miss the promise shown at checkout."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Local peaks missed",
    "body": "Black Friday, Christmas and local holidays arriving country by country unplanned."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "International returns with no local route, refunded and written off."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow multilingual care",
    "body": "Questions answered late, or only in English, denting ratings per market."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero lines out of stock while the feed keeps selling them abroad."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No country-level view",
    "body": "Profitable and loss-making markets averaged into one misleading number."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Fruugo Account Management",
    "body": "Onboarding case, market selection and the weekly trading rhythm once live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Feed & Catalog Management",
    "body": "Titles, attributes, variants and stock sync completed to marketplace standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Fruugo SEO & Discovery",
    "body": "Keyword research for how shoppers search in each target country and language.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Campaigns",
    "body": "Deal events and visibility where eligible, modelled by country against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Black Friday, Christmas and local peaks planned market by market."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and size graphics that work across languages and units.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Delivery clarity, bundle building and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Profit by country and category, plus a route across global marketplaces.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from shopper search in each target market",
      "Competitor range and price analysis by country",
      "Attribute, sizing and unit requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key specification clear",
      "Size charts in local conventions and units",
      "Delivery, duties and returns information stated plainly",
      "Copy written to localise cleanly across languages"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, capacity",
      "Category placement matched to Fruugo architecture",
      "Imagery standards that travel across markets",
      "Core range versus market-specific lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by country, line and price band",
      "Returns-reason analysis feeding listing fixes",
      "Slow line markdown and market-exit cycle",
      "Continuous feed updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, market and range presentation",
    "Feed maintenance, attribute and seasonal refreshes included",
    "Pricing and competitor monitoring across target countries"
  ],
  [
    "Customer-service coordination across languages and time zones",
    "Operational monitoring — dispatch, transit performance and ratings by market",
    "Returns handling with local routes where viable and root-cause tracking"
  ],
  [
    "Promotion and campaign maintenance by country",
    "Performance reporting on sell-through, returns and net margin per market",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from shopper search in target markets",
    "Title optimization with product terms that localise well",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against local retailers in each country",
    "Seasonal content refreshed ahead of local peaks",
    "Competitor tracking across global marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Deal-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by country",
    "Bundle pricing that lifts basket value above postage pain"
  ],
  [
    "Campaign timing built around Black Friday, Christmas and local holidays",
    "Localised creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against postage and returns by market",
    "Budget split across countries by proven net margin",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring by market",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch time and transit performance tracking by country"
  ],
  [
    "Returns tracking with cause analysis by product and market",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring against local competitors"
  ],
  [
    "Customs, labelling and product-data maintenance",
    "Local peak and holiday calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ind-cross-parcel.webp",
    "alt": "Hands holding a parcel with a customs declaration label",
    "title": "Customs-ready parcels"
  },
  {
    "img": "/images/uk-exp-outbound.webp",
    "alt": "Shipping containers and cranes at a busy port",
    "title": "Outbound global trade"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a van",
    "title": "Last-mile delivery"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing shoes into boxes among stacked parcels",
    "title": "Cross-border packing"
  },
  {
    "img": "/images/fsh-hero.webp",
    "alt": "Colourful garments on rails in a fashion store",
    "title": "Fashion range"
  },
  {
    "img": "/images/ind-ind-home.webp",
    "alt": "A calm living room with a sofa, rug and large windows",
    "title": "Home & living"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Blue and white care bottles arranged on white shelves",
    "title": "Beauty presentation"
  },
  {
    "img": "/images/uk-ind-jewelry.webp",
    "alt": "Gold necklaces and rings arranged on cushions",
    "title": "Jewellery detail"
  }
];

const creativeLists: string[][] = [
  [
    "Hero imagery that reads clearly in any language",
    "Size and scale graphics in metric and imperial units",
    "What's-in-the-box and compatibility visuals",
    "Lifestyle context that travels across cultures"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Peak-season campaign creative by market",
    "Brand presentation maintained to retail standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Local search",
  "Product page",
  "Delivery check",
  "Cross-border repeat"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Landed price against local retailers per country",
      "Range architecture by market fit, not one feed everywhere",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Size, unit and specification clarity",
      "Stock availability kept honest across storefronts"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive multilingual care",
      "Delivery promises kept country by country",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges shoppers return for",
      "Accessory and consumable replenishment",
      "Service that earns the second international order"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Markets & feed",
  "Catalogue ready",
  "Season launch",
  "Peak event",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Global Retail Calendar",
    "items": [
      "Black Friday and Christmas planned ahead by market",
      "Ranges built around local seasonal demand",
      "Stock and postage planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin per country",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across markets during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-line support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, postage and returns",
      "Sell-through quality from event buyers by market",
      "Learnings fed into the next peak plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, market fit, feed quality, pricing, imagery, delivery and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword research by market, competitor analysis, plus a margin model with postage and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the global calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix feed, attributes and delivery promises before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaign events and visibility timed to local peaks, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, transit and returns monitored weekly, then scaling — more countries, or adjacent global channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — market-fit case, feed and delivery plan."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Feed management — attributes, sizes, imagery and localisation."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Fruugo SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase profitable countries",
    "fit": "Country-level margin analysis plus market sequencing."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and postage planning for Black Friday and Christmas."
  },
  {
    "goal": "Protect ratings",
    "fit": "Multilingual care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Markdown cadence, bundles and market exits for aged stock."
  },
  {
    "goal": "Expand globally",
    "fit": "Multi-channel strategy across Fruugo, eBay and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-globe",
    "title": "Cross-Border Focus",
    "body": "One feed, many countries — we manage profit market by market, not on average."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Fit",
    "body": "Acceptance and category fit sit with Fruugo; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-rss",
    "title": "Feed Discipline",
    "body": "Attributes and stock sync treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Care, transit and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Global Calendar Discipline",
    "body": "Local peaks and delivery cut-offs planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and country margin drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after postage and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Fruugo alongside eBay and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Nordhaus Living",
    "sub": "Fruugo — home & living",
    "img": "/images/fur-merchandising.webp",
    "alt": "A minimalist white living room with curved sofa and chairs",
    "gallery": "Nordhaus feed rebuild",
    "challenge": "Strong range, broken feed: missing attributes meant products were invisible in half the storefronts.",
    "services": "Feed, imagery and market sequencing.",
    "strategy": "Rebuild the feed with complete attributes and unit-correct sizing, then sequence markets by margin.",
    "result": "Visibility and conversion up in core markets, with returns down.",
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
        "value": "More",
        "label": "Profitable markets"
      }
    ]
  },
  {
    "name": "Atelier Mode Paris",
    "sub": "Fruugo — fashion accessories",
    "img": "/images/uk-case-nutriblend.webp",
    "alt": "A shop assistant helping a customer pay at a store counter",
    "gallery": "Atelier seasonal market edit",
    "challenge": "Slow lines listed everywhere, postage quietly erasing margin in distant markets.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Country-level margin analysis, market exits where unprofitable, and bundle offers to lift basket value.",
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
    "name": "SoundWave Direct",
    "sub": "Fruugo — audio accessories",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop and phone",
    "gallery": "SoundWave peak-season creative",
    "challenge": "Sales only on deal events, with Christmas delivery cut-offs missed in key markets.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Delivery-promise planning by country, accessory attachment, and promotion timing matched to local calendars.",
    "result": "Steadier full-price sales and larger baskets through peak.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
      },
      {
        "value": "Higher",
        "label": "On-time delivery"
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
    <div className="fru-card-head">
      <span className="fru-tile fru-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="fru-list-card">
      <div className="fru-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function FruugoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero fru-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Fruugo Seller Management</Pill>
              <h1>Fruugo Seller Management for Global Cross-Border Brands</h1>
              <p className="lead">Fruugo is a UK-founded cross-border marketplace that puts one product feed in front of shoppers in many countries, with localised storefronts, currencies and languages handled by the platform. That reach is the opportunity and the trap: feed quality, delivery promises and returns handling decide whether international orders are profit or postage. We prepare brands for cross-border trading and run the catalogue country by country, not as one undifferentiated feed.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row fru-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Fruugo audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="fru-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ind-cross-ship.webp"
                  alt="A container ship loaded with colourful containers at a port"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="fru-hero-stats">
                {heroStats.map((s) => (
                  <div className="fru-hero-stat" key={s.label}>
                    <span className="fru-hero-stat-icon">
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
      <section className="section fru-page">
        <div className="container">
          <div className="fru-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Fruugo seller challenges we solve</h2>
            <p className="lead">Cross-border shoppers forgive very little: a slow delivery or a surprise charge becomes a one-star review in another language. Most stalled Fruugo sellers have a feed, delivery or returns problem long before demand.</p>
          </div>
          <div className="fru-prob-grid">
            {problems.map((pr) => (
              <article className="fru-prob-card" key={pr.title}>
                <span className="fru-tile fru-tile-orange fru-tile-lg">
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
      <section className="section section-soft fru-page">
        <div className="container">
          <div className="fru-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Fruugo services</h2>
            <p className="lead">Eight services covering the whole cross-border operation. On Fruugo, feed quality, delivery promises and returns routes gate everything else, so that is where the work starts.</p>
          </div>
          <div className="fru-services-grid">
            {services.map((sv) => (
              <article className="fru-service-card" key={sv.num}>
                <p className="fru-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="fru-closing">Selling globally elsewhere too? See <Link href="/ebay-store-management/">eBay</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft fru-page">
        <div className="container">
          <div className="fru-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Feed accuracy and delivery-promise reliability are the two things that most often hold a cross-border seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="fru-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Fruugo.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section fru-page">
        <div className="container">
          <div className="fru-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because one feed feeds every storefront — an error at home becomes an error in every country at once.</p>
          </div>
          <div className="fru-ops-grid">
            {catalogCards.map((c) => (
              <article className="fru-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fru-closing">On the last few cross-border feeds we reviewed, most listings were missing the attributes that drive filtering. Completing them is usually free visibility in every market.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft fru-page">
        <div className="container">
          <div className="fru-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Fruugo search &amp; organic visibility</h2>
            <p className="lead">Fruugo discovery mixes localised search, category browsing and campaign events in each country. Keywords in one language alone address a fraction of it.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="fru-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  fru-page">
        <div className="container">
          <div className="fru-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Fruugo advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Fruugo centre on campaign events, seasonal pushes and sponsored visibility where eligible. Choosing which countries to push matters more than total spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="fru-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft fru-page">
        <div className="container">
          <div className="fru-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation has to work without shared language. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="fru-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="fru-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="fru-bullets-card">
            <div className="fru-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="fru-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section fru-page fru-navy">
        <div className="container">
          <div className="fru-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Fruugo, delivery clarity, landed price and local trust do much of the selling.</p>
          </div>
          <div className="fru-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="fru-journey-item">
                <h4 className="fru-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right fru-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fru-conv-grid">
            {conversionCards.map((c) => (
              <article className="fru-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list fru-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fru-closing fru-closing-navy">A seller who lists in every country on day one usually profits in a few and bleeds in the rest. Sequencing markets is often worth more than wider reach.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  fru-page">
        <div className="container">
          <div className="fru-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, transit performance and returns outcomes affect buyer trust and seller standing in every market.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section fru-page">
        <div className="container">
          <div className="fru-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The global calendar concentrates around Black Friday and Christmas, layered with local holidays and seasonal shifts between hemispheres. Planning range, stock and postage capacity around them decides a large share of the year.</p>
          </div>
          <div className="fru-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="fru-timeline-item">
                <h4 className="fru-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right fru-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fru-ops-grid">
            {campaignCards.map((c) => (
              <article className="fru-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fru-closing">Peak moments are won on feed, stock and postage preparation, not last-minute price cuts. Treating Christmas delivery cut-offs as a surprise is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft fru-page">
        <div className="container">
          <div className="fru-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Fruugo growth process</h2>
            <p className="lead">Six steps. Market selection, feed quality and delivery routes sit at the front, because nothing else can start until products are shoppable and shippable profitably.</p>
          </div>
          <div className="fru-steps-grid">
            {steps.map((st) => (
              <article className="fru-step-card" key={st.num}>
                <p className="fru-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="fru-closing">Promoting a broken feed harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section fru-page">
        <div className="container">
          <div className="fru-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Fruugo services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="fru-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`fru-compare-row${i % 2 === 1 ? " fru-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft fru-page">
        <div className="container">
          <div className="fru-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Fruugo</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="fru-why-grid">
            {whyUs.map((w) => (
              <article className="fru-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section fru-page">
        <div className="container">
          <div className="fru-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Fruugo results &amp; case studies</h2>
            <p className="lead">Three cross-border brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="fru-case-grid">
            {cases.map((c) => (
              <article className="fru-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="fru-case-sub">{c.sub}</p>
                <Image className="fru-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="fru-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="fru-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="fru-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="fru-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="fru-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="fru-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="fru-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row fru-case-btns">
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
      <section className="section fru-page">
        <div className="container">
          <div className="fru-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Fruugo FAQs</h2>
            <p className="lead">Eight questions that come up in most Fruugo conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section fru-page final-cta-blue fru-cta">
        <div className="container">
          <h2>Find out what your brand could do on Fruugo</h2>
          <p className="lead">Book a Fruugo audit. We will review market fit, feed quality, pricing by country, imagery, delivery promises and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row fru-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Fruugo audit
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
