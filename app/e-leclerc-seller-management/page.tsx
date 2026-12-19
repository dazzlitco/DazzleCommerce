import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "E.Leclerc Marketplace Seller Management Agency | Non-Food France",
  description: "E.Leclerc marketplace seller management in France: curated non-food ranges, honest grocery limits, French content, price discipline, VAT, EPR/REP and GPSR.",
  alternates: { canonical: "https://dazzlecommerce.com/e-leclerc-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/e-leclerc-seller-management/",
    siteName: "Dazzle Commerce",
    title: "E.Leclerc Marketplace Seller Management Agency | Non-Food France",
    description: "E.Leclerc marketplace seller management in France: curated non-food ranges, honest grocery limits, French content, price discipline, VAT, EPR/REP and GPSR.",
  },
  twitter: {
    card: "summary_large_image",
    title: "E.Leclerc Marketplace Seller Management Agency | Non-Food France",
    description: "E.Leclerc marketplace seller management in France: curated non-food ranges, honest grocery limits, French content, price discipline, VAT, EPR/REP and GPSR.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can we sell grocery and fresh food on the E.Leclerc marketplace?",
    "a": "Generally, do not plan on it. Grocery runs through E.Leclerc stores and Drive, while third-party marketplace opportunity is mainly non-food. We check your exact category eligibility before building anything."
  },
  {
    "q": "Is acceptance open to everyone?",
    "a": "No. It is curated, and sellers are assessed on category fit, data, price and service. We prepare the case; acceptance, categories and timing are E.Leclerc's decision and never guaranteed."
  },
  {
    "q": "What categories make sense?",
    "a": "Typically home, kitchen, electronics, DIY, toys, sport, garden and everyday equipment, subject to current restrictions. Eligibility changes, so it is verified, not assumed."
  },
  {
    "q": "What compliance applies in France?",
    "a": "GPSR and an EU responsible person where required, EPR/REP registration and identifiers by stream, labelling and energy information where relevant, French VAT and consumer law including withdrawal and faulty-goods rights."
  },
  {
    "q": "How do fees generally work?",
    "a": "Typically category-dependent commission under your commercial terms, plus freight, returns and promotional investment. In a price-led house we model delivered margin line by line."
  },
  {
    "q": "Do we need French content and customer care?",
    "a": "Yes. Listings, units, manuals where required and customer answers all need proper French."
  },
  {
    "q": "Who owns the account and catalogue?",
    "a": "Your business — relationship and catalogue included. We document it so it stays an asset."
  },
  {
    "q": "Can you run Carrefour, Auchan and Amazon France alongside?",
    "a": "Yes, from one governed catalogue, with eligibility and price positions handled per channel."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "value": "Household trust",
    "label": "Weekly-shop familiarity"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Curated",
    "label": "Selected marketplace sellers"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "Mainly non-food",
    "label": "Category limits stated"
  },
  {
    "icon": "fa-solid fa-tags",
    "value": "Price discipline",
    "label": "Compared line by line"
  }
];

const heroChecks = [
  "Honest model first: E.Leclerc's marketplace opportunity for third parties is generally non-food, while grocery runs through its stores and Drive — category eligibility is checked before anything is built, and acceptance is never guaranteed",
  "French listings built for households who compare delivered price line by line, not for marketplace browsers",
  "VAT, EPR/REP, GPSR, labelling and consumer-law groundwork evidenced category by category"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Grocery assumptions",
    "body": "Arriving with food and fresh lines for a generally non-food marketplace."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Category limits ignored",
    "body": "Restricted or unsuitable lines built before eligibility is checked."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Price without delivery",
    "body": "A sharp headline price undone by the delivery charge."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "English feed, French households",
    "body": "Copy and units copied from another market, capacity and all."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Specifications skipped",
    "body": "Capacity, power, compatibility and care detail missing on equipment."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Hypermarket halo thinking",
    "body": "Expecting the name to sell a thin, unreviewed listing."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasonal stock late",
    "body": "Back-to-school and garden ranges committed during the wave."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Bulky lines, parcel promises",
    "body": "Appliances and furniture priced and promised like small boxes."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Compliance by hope",
    "body": "EPR/REP identifiers, labelling and GPSR evidence gathered after rejection."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Returns treated as admin",
    "body": "Faulty equipment and withdrawal rights handled slowly, in English."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Bundles never built",
    "body": "Filters, bags, batteries and accessories never attached to the machine."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Range too wide, too thin",
    "body": "Hundreds of lines with no depth, stock or price logic in any."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "E.Leclerc Account Management",
    "body": "Eligibility check, readiness case and the weekly trading rhythm once E.Leclerc approves you — acceptance is its decision, never guaranteed.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "French titles, specifications, imagery and delivery detail for home, kitchen, electronics, DIY, toys, sport and equipment."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "E.Leclerc SEO & Discovery",
    "body": "Research built on French household search, category terms, sizes and use cases.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Sales and seasonal campaigns where eligible, with offers modelled on delivered margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "January sales, spring home and garden, back-to-school, Black Friday and Christmas planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Clear, comparable imagery that belongs under a trusted household name.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Delivered-price clarity, specification confidence and accessory attachment.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by category and season, plus a route across Amazon France, Cdiscount, Carrefour, Auchan and your own store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Category eligibility and restriction mapping before any build",
      "French keyword and competitor analysis, delivered price included",
      "Compliance mapping: GPSR, EPR/REP by stream, labelling, energy information where relevant, French VAT and consumer law"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with product, capacity or size and use case in French",
      "Full specifications, compatibility, care and warranty detail",
      "Delivery cost, lead time and returns explained up front",
      "Copy for households comparing, not browsers scrolling"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped as shoppers filter — size, capacity, colour, pack",
      "Category placement matched to E.Leclerc architecture",
      "Core household lines separated from seasonal heroes",
      "Range depth chosen deliberately, not feed-wide"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through by category, price band and season",
      "Returns reasons feeding specification fixes",
      "Price-position reviews against French retail",
      "Seasonal re-presentation on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — eligibility file, range and brand presentation",
    "Catalogue maintenance and seasonal refreshes",
    "Delivered-price monitoring across French competitors"
  ],
  [
    "Customer care in French within marketplace standards",
    "Dispatch discipline, bulky appliance rules and honest lead times",
    "Faulty-goods and withdrawal returns handled properly"
  ],
  [
    "Promotion maintenance around household waves",
    "Reporting on sell-through, returns and net margin",
    "Weekly optimisation queue by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "French household search terms and use cases",
    "Capacity, size and product terms in titles",
    "Attribute completeness for category filters"
  ],
  [
    "Correct category and variant structure",
    "Comparable imagery as a click-through factor",
    "Ratings as standing visibility"
  ],
  [
    "Delivered price against French retail, checked often",
    "Content refreshed ahead of seasonal waves",
    "Competitor tracking across hypermarket and generalist channels"
  ]
];

const paidLists: string[][] = [
  [
    "Offers built by margin and stock, delivery included",
    "Sponsored placements where eligible, tested by category",
    "Bundles that attach filters, bags and accessories"
  ],
  [
    "Timing to sales, back-to-school, Black Friday and Christmas",
    "Plain, credible creative for a price-led house",
    "Seasonal launches separated from evergreen household lines"
  ],
  [
    "Discount depth modelled with commission, VAT, freight and returns",
    "Budget split across E.Leclerc and adjacent channels",
    "Promotion judged on net margin, not units alone"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings and customer-care monitoring in French",
    "Rejected, restricted or non-compliant listings",
    "Dispatch, tracking and delivery performance"
  ],
  [
    "Returns by cause, faulty equipment included",
    "Stock cover by category and season",
    "Delivered-price position, weekly"
  ],
  [
    "Compliance upkeep: GPSR, EPR/REP, labelling, VAT, consumer law",
    "Household calendar awareness",
    "Exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-hero.webp",
    "alt": "Headphones and small speakers arranged on pale wooden shop shelves",
    "title": "Electronics, clearly shown"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red lidded pots on a gas hob in a bright tiled kitchen",
    "title": "Kitchen in use"
  },
  {
    "img": "/images/cs-kit-hero.webp",
    "alt": "Stainless steel pans and jars on a dark kitchen worktop",
    "title": "Cookware ranges"
  },
  {
    "img": "/images/cs-vac-hero.webp",
    "alt": "A woman carrying a white vacuum cleaner through a living room",
    "title": "Home equipment"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A smartphone, mouse and stylus on a desk beside a keyboard",
    "title": "Specification detail"
  },
  {
    "img": "/images/fdb-hero.webp",
    "alt": "Shelves of labelled pouches arranged in neat rows",
    "title": "Range depth"
  },
  {
    "img": "/images/fdb-insight-cro.webp",
    "alt": "Cabbage, carrots, potatoes and apples laid out on a dark surface",
    "title": "The grocery context"
  },
  {
    "img": "/images/ind-journey-deliver.webp",
    "alt": "A courier handing stacked parcels to a customer at her front door",
    "title": "Delivery & returns"
  }
];

const creativeLists: string[][] = [
  [
    "Clean hero imagery households can compare at a glance",
    "Capacity, size and dimension graphics",
    "What's-in-the-box and pack-count visuals",
    "In-use context for kitchen and home equipment"
  ],
  [
    "French annotations on specification graphics",
    "Colour-accurate variants",
    "Seasonal creative for back-to-school and Christmas",
    "Short clips where operation decides the sale"
  ]
];

const journeyLabels = [
  "Household need",
  "Price comparison",
  "Delivery check",
  "Repeat trust"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Delivered price against French retail, always",
      "Core lines beside seasonal heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Comparable imagery and clear specifications",
      "Capacity and size clarity",
      "Stock honesty in seasonal waves"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Warranty and faulty-goods process stated",
      "Delivery cost visible before checkout",
      "Returns made simple, in French"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Household lines customers return for",
      "Filters, bags, batteries and accessories attached",
      "Trust compounded, not discounted away"
    ]
  }
];

const campaignTimeline = [
  "Eligibility",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "French Household Calendar",
    "items": [
      "January sales, spring home and garden, back-to-school, Black Friday, Christmas",
      "Ranges built around household waves",
      "Stock and carrier capacity planned against peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offers with delivered-margin arithmetic",
      "Markdown by line, not blanket cuts",
      "Price monitoring across French retail during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Titles and imagery refreshed ahead of waves",
      "Seasonal lines supported inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after commission, VAT, freight and returns",
      "Return and fault rates by category",
      "Learnings fed into the next wave"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Category eligibility first, then readiness, catalogue, delivered price and fulfilment. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "French household research, competitor analysis and a margin model with commission, VAT, freight and returns."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around sales, garden, back-to-school, Black Friday and Christmas, with named owners."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, specifications and delivery information before promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns timed to household waves, within real stock."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, price position and returns watched weekly, then adjacent French channels."
  }
];

const fitRows = [
  {
    "goal": "Check if you belong here",
    "fit": "Eligibility and readiness case: non-food fit, GPSR, EPR/REP, labelling, French VAT. Acceptance never guaranteed."
  },
  {
    "goal": "Fix listings households skip",
    "fit": "Specifications, French copy, imagery and delivered-price clarity."
  },
  {
    "goal": "Improve discovery",
    "fit": "E.Leclerc SEO, category placement and complete attributes."
  },
  {
    "goal": "Hold a price position",
    "fit": "Weekly delivered-price monitoring and offer arithmetic."
  },
  {
    "goal": "Win back-to-school",
    "fit": "Stock, content and bundles prepared in summer."
  },
  {
    "goal": "Protect ratings",
    "fit": "French customer care and proper faulty-goods handling."
  },
  {
    "goal": "Clear seasonal stock",
    "fit": "Markdown cadence and bundles for aged lines."
  },
  {
    "goal": "Expand in France",
    "fit": "E.Leclerc alongside Amazon France, Cdiscount, Carrefour, Auchan and your own store."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Households, Not Traffic",
    "body": "E.Leclerc shoppers compare delivered price line by line; we build for that habit."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Limits",
    "body": "Generally non-food, curated, category restrictions real — we say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Specifications and delivery detail treated as conversion work."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "The host retailer's name is on the door; service is monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Household waves planned early, stock included."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, price position and return causes drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, VAT, freight and returns."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "One governed French catalogue across hypermarket and generalist channels."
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
    "name": "Electronics and equipment brand",
    "sub": "E.Leclerc — electronics",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Headphones, a laptop, phone and smartwatch on a white desk",
    "gallery": "Specification rebuild",
    "challenge": "Capacity and compatibility missing, delivery charge undoing the price.",
    "services": "Catalogue, French content and price architecture.",
    "strategy": "Full specifications, delivered-price logic and accessories attached.",
    "result": "Clearer comparison and larger baskets.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Specifications"
      },
      {
        "value": "Larger",
        "label": "Baskets"
      },
      {
        "value": "Higher",
        "label": "Conversion"
      }
    ]
  },
  {
    "name": "Household range seller",
    "sub": "E.Leclerc — home",
    "img": "/images/uk-ind-food.webp",
    "alt": "Rows of white and pink labelled pouches with fruit illustrations",
    "gallery": "Range focus reset",
    "challenge": "A feed-wide range with no depth or stock logic in any category.",
    "services": "Range planning, product data and seasonal planning.",
    "strategy": "Fewer, deeper household lines stocked for each wave.",
    "result": "Steadier sell-through and fewer stockouts.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Stockouts"
      },
      {
        "value": "Deeper",
        "label": "Core range"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Seasonal non-food range",
    "sub": "E.Leclerc — seasonal",
    "img": "/images/can-journey-delivery.webp",
    "alt": "A courier handing two parcels to a customer beside a delivery van",
    "gallery": "Back-to-school readiness",
    "challenge": "Seasonal lines committed during the wave, then discounted after it.",
    "services": "Forecasting, fulfilment and campaign planning.",
    "strategy": "Stock, bundles and price positions set in summer.",
    "result": "Availability when households actually shopped.",
    "metrics": [
      {
        "value": "Earlier",
        "label": "Readiness"
      },
      {
        "value": "Clearer",
        "label": "Lead times"
      },
      {
        "value": "Healthier",
        "label": "Net margin"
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
    <div className="ecl-card-head">
      <span className="ecl-tile ecl-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ecl-list-card">
      <div className="ecl-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ELeclercSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ecl-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">E.Leclerc Seller Management</Pill>
              <h1>E.Leclerc Marketplace Seller Management for Non-Food Brands in France</h1>
              <p className="lead">E.Leclerc is a name French households already trust with the weekly shop, which is exactly why its marketplace needs handling with care. Third-party selling there is generally a non-food story — home, kitchen, electronics, DIY, toys, sport and everyday equipment — while fresh grocery belongs to the stores and Drive. Sellers who arrive expecting to list food, or expecting hypermarket footfall to forgive thin listings, waste months. We check eligibility first, then build a French range that earns its place beside a retailer famous for price.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ecl-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a E.Leclerc audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ecl-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-acquisition.webp"
                  alt="A shopper in a blue jacket looking at cameras in an electronics store aisle"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ecl-hero-stats">
                {heroStats.map((s) => (
                  <div className="ecl-hero-stat" key={s.label}>
                    <span className="ecl-hero-stat-icon">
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
      <section className="section ecl-page">
        <div className="container">
          <div className="ecl-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>E.Leclerc seller challenges we solve</h2>
            <p className="lead">The first challenge is knowing what this channel is not. The second is that shoppers who trust E.Leclerc on price will check yours, delivery included, against every other French retailer.</p>
          </div>
          <div className="ecl-prob-grid">
            {problems.map((pr) => (
              <article className="ecl-prob-card" key={pr.title}>
                <span className="ecl-tile ecl-tile-orange ecl-tile-lg">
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
      <section className="section section-soft ecl-page">
        <div className="container">
          <div className="ecl-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our E.Leclerc services</h2>
            <p className="lead">Eight services for a curated non-food channel: eligibility, French catalogue, price discipline and the household calendar.</p>
          </div>
          <div className="ecl-services-grid">
            {services.map((sv) => (
              <article className="ecl-service-card" key={sv.num}>
                <p className="ecl-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ecl-closing">Selling elsewhere in France too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ecl-page">
        <div className="container">
          <div className="ecl-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">Operations are unglamorous and decisive: stock honesty, dispatch speed, French customer care and returns that do not embarrass the host retailer.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ecl-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to E.Leclerc.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ecl-page">
        <div className="container">
          <div className="ecl-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is front-loaded because a curated hypermarket marketplace judges the listing before the household does, and categories have limits a generalist feed will not respect.</p>
          </div>
          <div className="ecl-ops-grid">
            {catalogCards.map((c) => (
              <article className="ecl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ecl-closing">On many ranges we review, listings never state capacity, compatibility, energy or care detail, or what delivery costs. Households notice, and they compare.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ecl-page">
        <div className="container">
          <div className="ecl-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>E.Leclerc search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes French search, category browsing and seasonal moments, with price visible at every step. Keywords alone will not rescue a range that looks expensive delivered.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ecl-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ecl-page">
        <div className="container">
          <div className="ecl-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>E.Leclerc advertising &amp; paid growth</h2>
            <p className="lead">Promotional levers centre on sales periods, back-to-school, Black Friday and Christmas, plus sponsored visibility where eligible. In a price-led house, offer construction is arithmetic, not theatre.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ecl-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ecl-page">
        <div className="container">
          <div className="ecl-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation has to look like it belongs in a trusted household retailer: clear, honest and easy to compare. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="ecl-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ecl-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ecl-bullets-card">
            <div className="ecl-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ecl-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ecl-page ecl-navy">
        <div className="container">
          <div className="ecl-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so conversion is delivered price, clarity and confidence that the product does the household job it claims.</p>
          </div>
          <div className="ecl-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ecl-journey-item">
                <h4 className="ecl-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ecl-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ecl-conv-grid">
            {conversionCards.map((c) => (
              <article className="ecl-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ecl-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ecl-closing ecl-closing-navy">Borrowed trust cuts both ways. A sloppy listing under a famous name gets judged harder, while a clear, fairly priced range benefits from familiarity no new marketplace can offer.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ecl-page">
        <div className="container">
          <div className="ecl-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">Ratings, dispatch and returns protect your standing with a retailer whose name is on the door. We watch them weekly, category by category.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ecl-page">
        <div className="container">
          <div className="ecl-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar runs through January sales, spring home and garden, back-to-school, Black Friday and Christmas, with household replenishment underneath. Stock and price positions have to be set before each wave.</p>
          </div>
          <div className="ecl-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ecl-timeline-item">
                <h4 className="ecl-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ecl-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ecl-ops-grid">
            {campaignCards.map((c) => (
              <article className="ecl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ecl-closing">Back-to-school and Christmas are won on stock and delivered price prepared early. Treating them as normal weeks, in this house especially, is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ecl-page">
        <div className="container">
          <div className="ecl-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our E.Leclerc growth process</h2>
            <p className="lead">Six steps, with category eligibility and acceptance first — there is no point polishing a range the marketplace will not carry.</p>
          </div>
          <div className="ecl-steps-grid">
            {steps.map((st) => (
              <article className="ecl-step-card" key={st.num}>
                <p className="ecl-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ecl-closing">Promoting an ineligible or overpriced catalogue harder helps nobody. Eligibility, data and delivered price come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ecl-page">
        <div className="container">
          <div className="ecl-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>E.Leclerc services by business goal</h2>
            <p className="lead">Start from the outcome: a credible non-food launch, a price position that holds, or a seasonal wave properly stocked.</p>
          </div>
          <div className="ecl-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ecl-compare-row${i % 2 === 1 ? " ecl-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ecl-page">
        <div className="container">
          <div className="ecl-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for E.Leclerc</h2>
            <p className="lead">Eight reasons you can check rather than take on trust, starting with telling you plainly if your category does not belong here.</p>
          </div>
          <div className="ecl-why-grid">
            {whyUs.map((w) => (
              <article className="ecl-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ecl-page">
        <div className="container">
          <div className="ecl-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>E.Leclerc results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for kitchen, home equipment and seasonal non-food in France — directional outcomes, not guaranteed results, and not named client claims. Full write-ups on the case studies page.</p>
          </div>
          <div className="ecl-case-grid">
            {cases.map((c) => (
              <article className="ecl-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ecl-case-sub">{c.sub}</p>
                <Image className="ecl-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ecl-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ecl-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ecl-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ecl-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ecl-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ecl-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ecl-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ecl-case-btns">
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
      <section className="section ecl-page">
        <div className="container">
          <div className="ecl-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>E.Leclerc FAQs</h2>
            <p className="lead">Eight questions that come up in most E.Leclerc conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ecl-page final-cta-blue ecl-cta">
        <div className="container">
          <h2>Find out what your brand could do on E.Leclerc</h2>
          <p className="lead">Book an E.Leclerc audit. We will check category eligibility first, then catalogue quality, French content, delivered price, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ecl-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a E.Leclerc audit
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
