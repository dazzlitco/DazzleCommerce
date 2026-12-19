import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Tata CLiQ Seller Management Agency | India Fashion Marketplace Growth",
  description: "Tata CLiQ seller management for fashion brands in India: curated brand onboarding readiness, size-and-fit listing content, premium presentation, returns discipline and festive campaigns.",
  alternates: { canonical: "https://dazzlecommerce.com/tata-cliq-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/tata-cliq-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Tata CLiQ Seller Management Agency | India Fashion Marketplace Growth",
    description: "Tata CLiQ seller management for fashion brands in India: curated brand onboarding readiness, size-and-fit listing content, premium presentation, returns discipline and festive campaigns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tata CLiQ Seller Management Agency | India Fashion Marketplace Growth",
    description: "Tata CLiQ seller management for fashion brands in India: curated brand onboarding readiness, size-and-fit listing content, premium presentation, returns discipline and festive campaigns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell on Tata CLiQ?",
    "a": "No — Tata CLiQ Fashion is curated and fashion-led, so brands are assessed on fit, category demand and presentation standards. Acceptance sits with Tata CLiQ. We assess fit honestly before you spend anything, and we never guarantee acceptance."
  },
  {
    "q": "Do we need an Indian entity to sell on Tata CLiQ?",
    "a": "In practice, selling generally requires Indian business registration, GST where applicable, local fulfilment and returns handling. We map the entity or partner structure that fits before any application."
  },
  {
    "q": "What fees does Tata CLiQ charge?",
    "a": "Commission and promotional costs generally vary by category and brand agreement, with discount funding and returns on top. Exact terms are contractual, so we model contribution per order from current terms before pricing decisions."
  },
  {
    "q": "Is Tata CLiQ still a general marketplace?",
    "a": "It has repositioned as Tata CLiQ Fashion, a fashion-led destination. Assortment and content should be planned for fashion, footwear, accessories and beauty-led ranges rather than general merchandise."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually fit confidence: size charts Indian shoppers cannot trust, missing fabric detail, or imagery that never shows the garment worn for the occasion. A curated audience compares you with brands that prove the look."
  },
  {
    "q": "How important are returns?",
    "a": "Central. Size and fit returns decide profitability in Indian fashion eCommerce, so sizing content, model data and returns analysis are core operations, not afterthoughts."
  },
  {
    "q": "Who owns the Tata CLiQ store and brand page?",
    "a": "You do, always. The brand presence, reviews and sales history sit with you. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Tata CLiQ alongside other Indian marketplaces?",
    "a": "Yes, provided assortment and pricing are planned so curated positioning on Tata CLiQ is not undercut elsewhere. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-bag-shopping",
    "value": "Curated",
    "label": "Brand fit first"
  },
  {
    "icon": "fa-solid fa-ruler",
    "value": "Fit-first",
    "label": "Sizing content"
  },
  {
    "icon": "fa-solid fa-camera",
    "value": "Premium",
    "label": "Presentation bar"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Festive",
    "label": "Season planning"
  }
];

const heroChecks = [
  "Honest entry advice first: Tata CLiQ is curated and fashion-led, so brand fit and category demand are assessed before any spend, and acceptance is never promised",
  "Size-and-fit-first listings — Indian sizing, fabric, model detail and care information written to prevent returns",
  "Festive and wedding-season discipline: assortment, size depth and campaigns planned around India's fashion calendar"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Curated entry underestimated",
    "body": "Applying without a clear brand story or category fit, then stalling at review."
  },
  {
    "icon": "fa-solid fa-crown",
    "title": "Size charts that mislead",
    "body": "Western sizing copied across, producing fit complaints and returns."
  },
  {
    "icon": "fa-solid fa-book-open",
    "title": "Fabric detail missing",
    "body": "Composition, weight and care unstated, so shoppers guess and send back."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Imagery below the bar",
    "body": "Flat packshots beside competitors' styled, on-model and occasion photography."
  },
  {
    "icon": "fa-solid fa-images",
    "title": "No festive or wedding rhythm",
    "body": "Assortment arriving after Diwali and wedding demand has peaked."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Hero sizes sold out",
    "body": "Depth bought evenly while the sizes Indian shoppers want disappear first."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Occasion vocabulary missing",
    "body": "Listings that never mention festive, wedding or workwear use cases shoppers search."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Discount economics ignored",
    "body": "Sale funding stacked on commission and returns until the order loses money."
  },
  {
    "icon": "fa-solid fa-percent",
    "title": "Reviews left unanswered",
    "body": "Questions about fit, fabric and delivery answered late or not at all."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Ethnic and western ranges blurred",
    "body": "One generic content standard for categories shoppers browse differently."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Returns treated as bad luck",
    "body": "Fit returns unanalysed, so the same sizing errors repeat every season."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No Indian operating base",
    "body": "No local entity, GST, fulfilment or returns route worked out before applying."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Tata CLiQ Seller Management",
    "body": "Brand-fit assessment, onboarding readiness and the weekly store rhythm once live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Product Listing Management",
    "body": "Titles, Indian sizing, fabric and occasion detail completed to platform standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Tata CLiQ SEO & Discovery",
    "body": "Keyword research for how Indian shoppers search by brand, occasion and silhouette.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Advertising & Promotions",
    "body": "Festive, wedding and end-of-season campaigns modelled on contribution after returns.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Season Planning",
    "body": "Festive, wedding and season launches planned around the Indian fashion calendar."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Creative & Content Direction",
    "body": "On-model, detail and occasion photography direction that proves fit and fabric.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "body": "Size-depth, outfit and accessory-attach optimization that lifts basket value.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sales by style, size and occasion, plus expansion into adjacent Indian channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Indian fashion shoppers who value curated brands search behaviour",
      "Competitor and category saturation analysis",
      "Gap mapping across fashion, footwear, accessories and beauty-led ranges before listing"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product type and key attribute up front, in English, with Indian sizing and occasion vocabulary",
      "Detail built on accurate Indian size charts, fabric and care detail, and honest delivery and returns terms",
      "Specifications, sizing and compatibility stated plainly",
      "Delivery and returns terms explained without small print"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Ranges grouped the way shoppers browse categories and occasions",
      "Hero lines separated from long-tail experiments",
      "Bundles and sets linked to lift basket value",
      "Seasonal lines separated from evergreen ranges"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sales and returns tracking by line and variant",
      "Review and question analysis feeding listing fixes",
      "Underperformers re-shot, re-priced or retired",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Store management — brand page, ranges and featured lines",
    "Stock and availability upkeep across fashion, footwear, accessories and beauty-led ranges",
    "Title and attribute maintenance as search trends shift"
  ],
  [
    "Customer question coordination to platform response standards",
    "Watch on size-related returns, sold-out hero sizes during festive peaks, and reviews mentioning fit or fabric",
    "Listing detail kept current with every range change"
  ],
  [
    "Promotion and event maintenance",
    "Sales reporting by line, variant and event",
    "Optimization queue prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Indian fashion shoppers who value curated brands search behaviour",
    "Title optimization with brand, silhouette, occasion, fabric and size terms Indian shoppers type up front",
    "Attribute completeness across size, colour and specification"
  ],
  [
    "Category and storefront placement done properly",
    "Imagery quality as a click-through factor",
    "Ratings and sales history as standing visibility inputs"
  ],
  [
    "Price position against comparable sellers",
    "Seasonal lines refreshed ahead of peak",
    "Competitor tracking across rival channels"
  ]
];

const paidLists: string[][] = [
  [
    "Event readiness around festive and end-of-season sales, brand promotions and occasion-led campaigns",
    "Launch campaigns built around new ranges and hero lines",
    "Off-platform traffic timed to event windows"
  ],
  [
    "Campaign creative showing products in real use",
    "Bundle and set offers that raise basket value honestly",
    "Event activity separated from everyday trading"
  ],
  [
    "Discount depth modelled against contribution after fees and returns",
    "Coupon and benefit funding factored into every decision",
    "Promotion measured on contribution, not gross revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Listing status — flagged, suppressed or removed lines",
    "Ratings, reviews and response-time monitoring",
    "Sales and returns reconciliation by line"
  ],
  [
    "Monitoring of size-related returns, sold-out hero sizes during festive peaks, and reviews mentioning fit or fabric",
    "Search visibility and price-position tracking",
    "Stock accuracy checks ahead of events"
  ],
  [
    "Competitor and counterfeit listing watch with a response process",
    "Event and season calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/bty-hero.webp",
    "alt": "Blue and white skincare bottles arranged on white shelves",
    "title": "Beauty-led ranges"
  },
  {
    "img": "/images/ecommerce-creative-content-product-images.webp",
    "alt": "A white photography studio with a chair, plant and softbox lighting",
    "title": "Studio product photography"
  },
  {
    "img": "/images/ecommerce-creative-content-marketplace-listing-images.webp",
    "alt": "A designer drawing product imagery on a tablet at a desk",
    "title": "Listing image design"
  },
  {
    "img": "/images/ecommerce-creative-content-grooming-brand.webp",
    "alt": "Grooming tools and tins arranged on a dark wooden surface",
    "title": "Grooming & accessories"
  },
  {
    "img": "/images/shopee-tile-campaign.webp",
    "alt": "A designer sketching a campaign layout on a tablet",
    "title": "Campaign creative"
  },
  {
    "img": "/images/shopee-tile-spec.webp",
    "alt": "Hands reviewing colour swatches and a tablet layout at a desk",
    "title": "Colour & specification detail"
  },
  {
    "img": "/images/shopee-tile-variation.webp",
    "alt": "A circular colour wheel showing many shade variations",
    "title": "Colour variation ranges"
  },
  {
    "img": "/images/shopee-tile-live.webp",
    "alt": "A live broadcast studio with cameras and blue stage lighting",
    "title": "Live & video content"
  }
];

const creativeLists: string[][] = [
  [
    "Hero imagery that proves accurate Indian size charts, fabric and care detail, and honest delivery and returns terms",
    "In-use and lifestyle shots for every hero line",
    "Detail close-ups answering specification doubts",
    "Size, scale and comparison graphics where shoppers hesitate"
  ],
  [
    "Event campaign creative for each major window",
    "Social-first crops for off-platform traffic",
    "Brand story content for the storefront",
    "Seasonal refreshes that keep the range looking current"
  ]
];

const journeyLabels = [
  "Search or browse",
  "Product page",
  "Basket & checkout",
  "Delivery & returns"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable sellers",
      "Fees and returns economics modelled",
      "Discounting planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Trust detail up front: accurate Indian size charts, fabric and care detail, and honest delivery and returns terms",
      "In-use examples proving real quality"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Responsive, helpful answers to questions",
      "Delivery and returns terms stated plainly",
      "Reviews answered, not ignored"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Ranges shoppers return for each season",
      "Bundles that complete the basket",
      "Quality that earns the second order"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Prepare",
  "List & launch",
  "Event window",
  "Peak trading",
  "Review & refine"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Marketplace Calendar",
    "items": [
      "Peaks planned ahead: Diwali and festive season, wedding season, and end-of-season sales",
      "Ranges built around seasonal demand",
      "Stock and content deadlines set before demand, not during it"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Mechanics planned across festive and end-of-season sales, brand promotions and occasion-led campaigns",
      "Discount cadence by line, not blanket cuts",
      "Price monitoring across rival channels"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Off-platform traffic scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-range support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Event",
    "items": [
      "Contribution after fees, discounts and returns",
      "Ratings and returns from event cohorts",
      "Learnings fed into the next season plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Fit, assortment, listing quality, pricing and curated brand review and Indian operating readiness. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Shopper keyword research, category analysis, plus a contribution model after fees and returns."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month trading and campaign plan with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix listings, imagery and operations before pushing promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Events and campaigns timed to demand, scaled into it."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, returns and visibility monitored weekly, then scaling — more categories, or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Brand-fit assessment, assortment plan and Indian onboarding readiness."
  },
  {
    "goal": "Fix styles that do not convert",
    "fit": "Imagery, fit guidance and fabric detail rebuilt around shopper doubts."
  },
  {
    "goal": "Improve discovery",
    "fit": "Tata CLiQ SEO plus category, brand and occasion-edit placement."
  },
  {
    "goal": "Reduce size returns",
    "fit": "Indian size charts, model data and fit reviews used properly."
  },
  {
    "goal": "Win festive sales",
    "fit": "Hero styles, size depth and discount maths planned for Diwali windows."
  },
  {
    "goal": "Grow wedding-season demand",
    "fit": "Occasion assortment and content built for wedding calendars."
  },
  {
    "goal": "Launch a premium range",
    "fit": "Department-store-standard presentation for higher price points."
  },
  {
    "goal": "Expand across India",
    "fit": "Other Indian channels planned alongside Tata CLiQ without price conflict."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-handshake",
    "title": "India-Focused Operation",
    "body": "A curated fashion audience buys the look, and we present brands as labels, not listings."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Honest About Entry",
    "body": "Acceptance sits with Tata CLiQ; we assess brand fit and Indian readiness before you spend anything."
  },
  {
    "icon": "fa-solid fa-calculator",
    "title": "Fee & Returns Maths",
    "body": "Commission, discount funding and size returns modelled per order before sales are agreed."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Reviews and fit complaints monitored weekly, because they gate future visibility."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Season Calendar Discipline",
    "body": "Festive, wedding and season launches planned to the Indian calendar, not reacted to."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sales by style, size and occasion drive assortment decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Contribution after commission, discounts and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Tata CLiQ alongside your own store and other Indian channels, kept in harmony."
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
    "name": "Aurelia Ethnic Studio",
    "sub": "Tata CLiQ — ethnic fashion",
    "img": "/images/shopee-hero.webp",
    "alt": "A crowded illuminated night market seen from above",
    "gallery": "Aurelia festive range rebuild",
    "challenge": "Strong festive designs with Western size charts and returns erasing margin.",
    "services": "Indian sizing, fabric detail and occasion content.",
    "strategy": "Rebuild size guidance for Indian fit, publish fabric and care detail, and merchandise by occasion.",
    "result": "Conversion rose and fit-related returns fell through the festive season.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Size returns"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Metro Formal Co.",
    "sub": "Tata CLiQ — western formalwear",
    "img": "/images/ebay-tile-swatches.webp",
    "alt": "Fans of blue, purple and red fabric swatch cards",
    "gallery": "Metro Formal colour-range rebuild",
    "challenge": "Colour variants photographed inconsistently, so shoppers ordered two and returned one.",
    "services": "Colour-accurate creative and variant content.",
    "strategy": "Reshoot variants under consistent light and state fabric composition per colourway.",
    "result": "Variant returns fell and basket value improved.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Variant returns"
      },
      {
        "value": "Larger",
        "label": "Basket value"
      },
      {
        "value": "Higher",
        "label": "Review scores"
      }
    ]
  },
  {
    "name": "SoleStory Footwear",
    "sub": "Tata CLiQ — footwear",
    "img": "/images/etsy-tile-variation.webp",
    "alt": "Hands holding a fan of colour swatches over a craft table",
    "gallery": "SoleStory size-depth plan",
    "challenge": "Hero sizes sold out every sale event while fringe sizes accumulated.",
    "services": "Size-depth buying and sale planning.",
    "strategy": "Weight stock to proven Indian sizes and plan end-of-season depth ahead.",
    "result": "Sale events sold through at fuller price with fewer stock-outs.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Sell-through"
      },
      {
        "value": "Fewer",
        "label": "Stock-outs"
      },
      {
        "value": "Higher",
        "label": "Full-price share"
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
    <div className="tct-card-head">
      <span className="tct-tile tct-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="tct-list-card">
      <div className="tct-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TataCliqSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero tct-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-bag-shopping">Tata CLiQ Seller Management</Pill>
              <h1>Tata CLiQ Seller Management for Fashion Brands in India</h1>
              <p className="lead">Tata CLiQ — now Tata CLiQ Fashion — is the Tata group's fashion-led online destination in India, built around curated brands, Tata retail labels and shoppers who expect department-store standards online. It is not an open bazaar: brand fit, presentation, sizing accuracy and returns handling decide whether a label thrives. We help fashion brands prepare for Tata CLiQ properly and run the store once live.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row tct-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Tata CLiQ audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="tct-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-conversion.webp"
                  alt="Two women looking at a phone together while shopping online"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="tct-hero-stats">
                {heroStats.map((s) => (
                  <div className="tct-hero-stat" key={s.label}>
                    <span className="tct-hero-stat-icon">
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
      <section className="section tct-page">
        <div className="container">
          <div className="tct-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Tata CLiQ seller challenges we solve</h2>
            <p className="lead">Most brands stall on fit and presentation: they treat Tata CLiQ like an open marketplace, copy size charts from other markets, and underestimate how much fabric detail and returns handling drive repeat purchases.</p>
          </div>
          <div className="tct-prob-grid">
            {problems.map((pr) => (
              <article className="tct-prob-card" key={pr.title}>
                <span className="tct-tile tct-tile-orange tct-tile-lg">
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
      <section className="section section-soft tct-page">
        <div className="container">
          <div className="tct-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Tata CLiQ services</h2>
            <p className="lead">Eight services covering the whole Tata CLiQ operation. Because entry is curated and the audience is fashion-led, brand presentation and fit content come before promotion.</p>
          </div>
          <div className="tct-services-grid">
            {services.map((sv) => (
              <article className="tct-service-card" key={sv.num}>
                <p className="tct-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="tct-closing">Selling in India through other channels too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft tct-page">
        <div className="container">
          <div className="tct-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily work behind a Tata CLiQ store: stock by size, customer questions, returns analysis and review care.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="tct-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Tata CLiQ.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section tct-page">
        <div className="container">
          <div className="tct-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is front-loaded — a curated fashion audience judges the whole brand page, not just one product photo.</p>
          </div>
          <div className="tct-ops-grid">
            {catalogCards.map((c) => (
              <article className="tct-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tct-closing">On the last few fashion catalogues we reviewed for India, size guidance was copied from a Western chart. Rebuilding it for Indian fit expectations is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft tct-page">
        <div className="container">
          <div className="tct-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Tata CLiQ search &amp; organic visibility</h2>
            <p className="lead">Discovery on Tata CLiQ mixes search, category and brand browsing, occasion edits and sale pages. Keywords alone address only part of it.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="tct-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  tct-page">
        <div className="container">
          <div className="tct-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Tata CLiQ advertising &amp; paid growth</h2>
            <p className="lead">Promotion centres on festive and end-of-season sales, brand campaigns and occasion edits. Spend is modelled after commission, discount funding and returns, not headline revenue.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="tct-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft tct-page">
        <div className="container">
          <div className="tct-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Imagery is the fitting room. Eight asset types below, in the order they usually matter for Indian fashion shoppers.</p>
          </div>
          <div className="tct-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="tct-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="tct-bullets-card">
            <div className="tct-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="tct-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section tct-page tct-navy">
        <div className="container">
          <div className="tct-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Tata CLiQ, fit confidence and fabric proof do much of the selling.</p>
          </div>
          <div className="tct-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="tct-journey-item">
                <h4 className="tct-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tct-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tct-conv-grid">
            {conversionCards.map((c) => (
              <article className="tct-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list tct-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="tct-closing tct-closing-navy">A brand that only sells during Tata CLiQ sale events has a presentation and fit-confidence problem, not a pricing problem. Full-price credibility is worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  tct-page">
        <div className="container">
          <div className="tct-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Size availability, delivery performance and reviews affect both conversion and brand standing.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section tct-page">
        <div className="container">
          <div className="tct-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Tata CLiQ calendar concentrates around Diwali and the festive season, wedding demand and end-of-season sales. Assortment and size depth ready ahead of those moments decide a large share of the year.</p>
          </div>
          <div className="tct-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="tct-timeline-item">
                <h4 className="tct-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tct-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tct-ops-grid">
            {campaignCards.map((c) => (
              <article className="tct-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tct-closing">Festive sales are won on assortment, size depth and occasion content prepared weeks ahead, not event-week discounting. Treating Diwali as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft tct-page">
        <div className="container">
          <div className="tct-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Tata CLiQ growth process</h2>
            <p className="lead">Six steps. Brand-fit assessment and Indian readiness sit at the front, because nothing else can start until the brand is accepted and presentable.</p>
          </div>
          <div className="tct-steps-grid">
            {steps.map((st) => (
              <article className="tct-step-card" key={st.num}>
                <p className="tct-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="tct-closing">Promoting a poorly presented brand page harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section tct-page">
        <div className="container">
          <div className="tct-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Tata CLiQ services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="tct-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`tct-compare-row${i % 2 === 1 ? " tct-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft tct-page">
        <div className="container">
          <div className="tct-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Tata CLiQ</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="tct-why-grid">
            {whyUs.map((w) => (
              <article className="tct-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section tct-page">
        <div className="container">
          <div className="tct-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Tata CLiQ results &amp; case studies</h2>
            <p className="lead">Three fashion brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="tct-case-grid">
            {cases.map((c) => (
              <article className="tct-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="tct-case-sub">{c.sub}</p>
                <Image className="tct-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="tct-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="tct-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="tct-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="tct-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="tct-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="tct-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="tct-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row tct-case-btns">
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
      <section className="section tct-page">
        <div className="container">
          <div className="tct-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Tata CLiQ FAQs</h2>
            <p className="lead">Eight questions that come up in most Tata CLiQ conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section tct-page final-cta-blue tct-cta">
        <div className="container">
          <h2>Find out what your brand could do on Tata CLiQ</h2>
          <p className="lead">Book a Tata CLiQ audit. We will review brand fit, assortment, sizing and fabric content, imagery and unit economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row tct-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Tata CLiQ audit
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
