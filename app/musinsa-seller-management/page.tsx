import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Musinsa Seller Management Agency | Korea Fashion Marketplace Growth",
  description: "Musinsa seller management for fashion, beauty and lifestyle brands in Korea: curated brand onboarding readiness, Korean listing content, styling-led creative, drops and seasonal campaigns.",
  alternates: { canonical: "https://dazzlecommerce.com/musinsa-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/musinsa-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Musinsa Seller Management Agency | Korea Fashion Marketplace Growth",
    description: "Musinsa seller management for fashion, beauty and lifestyle brands in Korea: curated brand onboarding readiness, Korean listing content, styling-led creative, drops and seasonal campaigns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Musinsa Seller Management Agency | Korea Fashion Marketplace Growth",
    description: "Musinsa seller management for fashion, beauty and lifestyle brands in Korea: curated brand onboarding readiness, Korean listing content, styling-led creative, drops and seasonal campaigns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell on Musinsa?",
    "a": "No — Musinsa is a curated select shop, not an open marketplace. Brands are assessed on fit, category demand and operating readiness, and acceptance sits with Musinsa. We assess fit honestly before you spend anything, and we never guarantee acceptance."
  },
  {
    "q": "Do we need a Korean entity to sell on Musinsa?",
    "a": "In practice, selling into the Korean store generally requires Korean business arrangements, local fulfilment and returns handling, and Korean-language operations. The global storefront is a separate route. We map which route fits your structure before any application."
  },
  {
    "q": "What fees does Musinsa charge?",
    "a": "Commission and promotional costs generally vary by category and brand agreement, and coupon funding and returns sit on top. Exact terms are contractual and change, so we model contribution per order from current terms before pricing decisions."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually fit confidence: size charts Korean shoppers cannot trust, no model measurements, or imagery that never shows the garment worn. A style-literate audience compares you with brands that prove the look."
  },
  {
    "q": "How important is Korean-language content?",
    "a": "Essential. Titles, size guidance, fabric detail and review responses need to read naturally in Korean. Machine-translated listings are visible to shoppers and quietly suppress conversion."
  },
  {
    "q": "Who handles customer questions and returns?",
    "a": "You do, as the brand, to Musinsa standards. We coordinate Korean response templates, sizing FAQs and returns analysis so questions get answered quickly and fit issues get fixed at source."
  },
  {
    "q": "Who owns the Musinsa store and brand page?",
    "a": "You do, always. The brand presence, reviews and sales history sit with you. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Musinsa alongside other Korean channels?",
    "a": "Yes. Musinsa alongside your own Korean store and other marketplaces is common, provided assortment and pricing are planned so channels complement rather than undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shirt",
    "value": "Curated",
    "label": "Brand fit first"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Korean",
    "label": "Listing content"
  },
  {
    "icon": "fa-solid fa-camera",
    "value": "Styling-led",
    "label": "Imagery & snaps"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Seasonal",
    "label": "Drop planning"
  }
];

const heroChecks = [
  "Honest entry advice first: Musinsa is curated, so brand fit and category demand are assessed before any spend, and acceptance is never promised",
  "Korean-first listings — titles, size guidance and styling content written for how Korean shoppers actually browse and compare",
  "Drop and season discipline: new-season launches, restocks and sale windows planned around Korean fashion demand, not reacted to"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Curated entry underestimated",
    "body": "Applying without a clear brand story, category fit or Korean operating plan, then stalling at review."
  },
  {
    "icon": "fa-solid fa-crown",
    "title": "Listings translated, not localised",
    "body": "Literal translations that miss Korean fashion vocabulary, styling terms and how shoppers filter."
  },
  {
    "icon": "fa-solid fa-book-open",
    "title": "Size charts that mislead",
    "body": "Western sizing copied across, producing fit complaints, returns and poor Korean reviews."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Imagery below the bar",
    "body": "Flat packshots beside competitors' styled, on-model and detail photography."
  },
  {
    "icon": "fa-solid fa-images",
    "title": "No drop or season rhythm",
    "body": "New arrivals drip-fed with no launch moment, restock plan or sale-event preparation."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Hero sizes sold out",
    "body": "Depth bought evenly across sizes while the sizes Korean shoppers want disappear first."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Reviews left unanswered",
    "body": "Korean questions about fit, fabric and delivery answered late or in English."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Coupon economics ignored",
    "body": "Discounts stacked on commission and returns until the order loses money."
  },
  {
    "icon": "fa-solid fa-percent",
    "title": "Beauty and lifestyle afterthoughts",
    "body": "Adjacent categories added without the content standards those shoppers expect."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "No styling content",
    "body": "Products shown alone, never in outfits, so shoppers cannot picture the look."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Global store confusion",
    "body": "Assuming the Korean store and global storefront are the same route to market."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No local operating base",
    "body": "No Korean entity, partner or returns route worked out before applying."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Musinsa Seller Management",
    "body": "Brand-fit assessment, onboarding readiness and the weekly store rhythm once live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Product Listing Management",
    "body": "Korean titles, size guidance, fabric detail and styling content completed to platform standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Musinsa SEO & Discovery",
    "body": "Keyword research for how Korean shoppers search by brand, silhouette and season.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Advertising & Promotions",
    "body": "Sale-event, coupon and drop campaigns modelled on contribution after returns.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Season Planning",
    "body": "Season launches, restocks and collaboration drops planned around Korean demand."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Creative & Content Direction",
    "body": "On-model, detail and outfit photography direction that proves fit and fabric.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "body": "Size-depth, bundle and outfit-building optimization that lifts basket value.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sales by style, size and season, plus expansion into adjacent Korean channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Korean fashion shoppers search behaviour",
      "Competitor and category saturation analysis",
      "Gap mapping across streetwear, sneakers, designer fashion, beauty and lifestyle before listing"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product type and key attribute up front, in Korean",
      "Detail built on accurate Korean size charts, model measurements, fabric detail and honest delivery dates",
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
    "Stock and availability upkeep across streetwear, sneakers, designer fashion, beauty and lifestyle",
    "Title and attribute maintenance as search trends shift"
  ],
  [
    "Customer question coordination to platform response standards",
    "Watch on size-related returns, sold-out hero sizes, and reviews mentioning fit or fabric quality",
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
    "Keyword research from Korean fashion shoppers search behaviour",
    "Title optimization with brand, silhouette, colour, season and styling terms Korean shoppers type up front",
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
    "Event readiness around season sales, brand promotions, coupons and limited drops",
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
    "Monitoring of size-related returns, sold-out hero sizes, and reviews mentioning fit or fabric quality",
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
    "img": "/images/ecommerce-creative-content-aurelia-studio.webp",
    "alt": "A model in a white top and striped trousers against a green wall",
    "title": "On-model styling shots"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Folded knitwear, sunglasses, a cap and sneakers laid out flat",
    "title": "Flat-lay outfit sets"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "A shirt, wallet, glasses and sandals arranged on linen",
    "title": "Detail & fabric close-ups"
  },
  {
    "img": "/images/ecommerce-creative-content-aurelia-studio-product.webp",
    "alt": "A woman wearing a black blazer, cropped at the shoulders",
    "title": "Tailoring & fit proof"
  },
  {
    "img": "/images/aliexpress-tile-scale.webp",
    "alt": "Colourful tailor measuring tapes coiled together",
    "title": "Korean size guidance"
  },
  {
    "img": "/images/shopee-tile-main.webp",
    "alt": "A white photography studio with lighting stands and plants",
    "title": "Studio product photography"
  },
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "A creator smiling beside a camera on a tripod at home",
    "title": "Creator & snap content"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded garments packed neatly inside an open cardboard box",
    "title": "Packaging & returns care"
  }
];

const creativeLists: string[][] = [
  [
    "Hero imagery that proves accurate Korean size charts, model measurements, fabric detail and honest delivery dates",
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
      "Trust detail up front: accurate Korean size charts, model measurements, fabric detail and honest delivery dates",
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
      "Peaks planned ahead: spring and autumn season launches, summer and winter sales, and sneaker or collaboration drop dates",
      "Ranges built around seasonal demand",
      "Stock and content deadlines set before demand, not during it"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Mechanics planned across season sales, brand promotions, coupons and limited drops",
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
    "body": "Fit, assortment, listing quality, pricing and curated brand review and Korean operating readiness. You keep the document either way."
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
    "fit": "Brand-fit assessment, assortment plan and Korean onboarding readiness."
  },
  {
    "goal": "Fix styles that do not convert",
    "fit": "Imagery, fit guidance and Korean copy rebuilt around shopper doubts."
  },
  {
    "goal": "Improve discovery",
    "fit": "Musinsa SEO plus category, ranking and styling-content placement."
  },
  {
    "goal": "Reduce size returns",
    "fit": "Korean size charts, model data and fit reviews used properly."
  },
  {
    "goal": "Win sale events",
    "fit": "Hero styles, size depth and coupon maths planned for event windows."
  },
  {
    "goal": "Launch a drop properly",
    "fit": "Teaser, launch and restock rhythm built around the drop date."
  },
  {
    "goal": "Grow beauty or lifestyle",
    "fit": "Category-specific content standards for adjacent ranges."
  },
  {
    "goal": "Expand beyond Korea",
    "fit": "Global storefront and other channels planned alongside the Korean store."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-handshake",
    "title": "South Korea-Focused Operation",
    "body": "A curated fashion audience buys the look, and we present brands as labels, not listings."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Honest About Entry",
    "body": "Acceptance sits with Musinsa; we assess brand fit and Korean readiness before you spend anything."
  },
  {
    "icon": "fa-solid fa-calculator",
    "title": "Fee & Returns Maths",
    "body": "Commission, coupon funding and size returns modelled per order before discounts are agreed."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Korean reviews and fit complaints monitored weekly, because they gate future visibility."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Season Calendar Discipline",
    "body": "Season launches and drops planned to the Korean calendar, not reacted to."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sales by style, size and season drive assortment decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Contribution after commission, coupons and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Musinsa alongside your own store and other Korean channels, kept in harmony."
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
    "name": "Han River Streetwear",
    "sub": "Musinsa — streetwear label",
    "img": "/images/can-ind-fashion.webp",
    "alt": "Colourful patterned garments on rails in a fashion boutique",
    "gallery": "Han River brand page rebuild",
    "challenge": "Strong designs, English-first listings and size returns erasing margin.",
    "services": "Korean localisation, size guidance and styling imagery.",
    "strategy": "Rebuild the brand page in Korean, publish model measurements, and reshoot hero styles on-model.",
    "result": "Conversion rose and fit-related returns fell on the same core range.",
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
    "name": "Seoul Glow Beauty",
    "sub": "Musinsa — K-beauty range",
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Patterned dresses on rails beneath a staircase in a clothing store",
    "gallery": "Seoul Glow category entry",
    "challenge": "A beauty range added to a fashion store with no category-specific content.",
    "services": "Category content, routine-led listings and review care.",
    "strategy": "Build routine-based product pages, ingredient detail in Korean, and a review response rhythm.",
    "result": "The beauty range earned repeat orders instead of one-off sale purchases.",
    "metrics": [
      {
        "value": "More",
        "label": "Repeat orders"
      },
      {
        "value": "Higher",
        "label": "Review scores"
      },
      {
        "value": "Broader",
        "label": "Basket mix"
      }
    ]
  },
  {
    "name": "North Peak Outdoor",
    "sub": "Musinsa — sports & lifestyle",
    "img": "/images/usa-ind-fashion.webp",
    "alt": "Rails of colourful clothing in a retail store",
    "gallery": "North Peak season launch",
    "challenge": "Season launches arriving after demand peaked, with hero sizes sold out in days.",
    "services": "Season planning, size-depth buying and drop campaigns.",
    "strategy": "Plan launches to the Korean season calendar and weight stock to proven sizes.",
    "result": "Launches sold through at fuller price with fewer stock-outs.",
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
    <div className="mus-card-head">
      <span className="mus-tile mus-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mus-list-card">
      <div className="mus-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MusinsaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mus-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-shirt">Musinsa Seller Management</Pill>
              <h1>Musinsa Seller Management for Fashion Brands in Korea</h1>
              <p className="lead">Musinsa is South Korea's defining online fashion select shop, where streetwear, designer labels, sneakers, beauty, sports and lifestyle brands compete for a style-literate, mobile-first audience. It is a curated retail environment rather than an open bazaar: brand fit, presentation and Korean-language content matter as much as price. We help brands prepare for Musinsa properly — assortment, sizing, styling imagery and drop timing — and run the store once live.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mus-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Musinsa audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mus-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-ind-fashion.webp"
                  alt="Rails of orange and red garments in a bright fashion store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mus-hero-stats">
                {heroStats.map((s) => (
                  <div className="mus-hero-stat" key={s.label}>
                    <span className="mus-hero-stat-icon">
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
      <section className="section mus-page">
        <div className="container">
          <div className="mus-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Musinsa seller challenges we solve</h2>
            <p className="lead">Most brands stall before they start: they treat Musinsa like an open marketplace, translate listings literally, and underestimate how much fit, styling and Korean reviews drive conversion.</p>
          </div>
          <div className="mus-prob-grid">
            {problems.map((pr) => (
              <article className="mus-prob-card" key={pr.title}>
                <span className="mus-tile mus-tile-orange mus-tile-lg">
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
      <section className="section section-soft mus-page">
        <div className="container">
          <div className="mus-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Musinsa services</h2>
            <p className="lead">Eight services covering the whole Musinsa operation. Because entry is curated and the audience is style-led, brand presentation and Korean content come before promotion.</p>
          </div>
          <div className="mus-services-grid">
            {services.map((sv) => (
              <article className="mus-service-card" key={sv.num}>
                <p className="mus-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mus-closing">Selling in South Korea through other channels too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mus-page">
        <div className="container">
          <div className="mus-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily work behind a Musinsa store: stock by size, Korean customer questions, restock timing and review care.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mus-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Musinsa.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mus-page">
        <div className="container">
          <div className="mus-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is front-loaded — a curated fashion audience judges the whole brand page, not just one product photo.</p>
          </div>
          <div className="mus-ops-grid">
            {catalogCards.map((c) => (
              <article className="mus-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mus-closing">On the last few fashion catalogues we reviewed for Korea, size guidance was copied from a Western size chart. Rebuilding it for Korean fit expectations is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mus-page">
        <div className="container">
          <div className="mus-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Musinsa search &amp; organic visibility</h2>
            <p className="lead">Discovery on Musinsa mixes search, category and brand browsing, ranking pages and styling content. Keywords alone address only part of it.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mus-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mus-page">
        <div className="container">
          <div className="mus-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Musinsa advertising &amp; paid growth</h2>
            <p className="lead">Promotion on and around Musinsa centres on sale events, coupons, drops and traffic from social and creator content. Spend is modelled after commission, coupon cost and returns, not headline revenue.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mus-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mus-page">
        <div className="container">
          <div className="mus-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Imagery is the fitting room. Eight asset types below, in the order they usually matter for Korean fashion shoppers.</p>
          </div>
          <div className="mus-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mus-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mus-bullets-card">
            <div className="mus-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mus-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mus-page mus-navy">
        <div className="container">
          <div className="mus-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Musinsa, fit confidence and styling proof do much of the selling.</p>
          </div>
          <div className="mus-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mus-journey-item">
                <h4 className="mus-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mus-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mus-conv-grid">
            {conversionCards.map((c) => (
              <article className="mus-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mus-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mus-closing mus-closing-navy">A brand that only sells during Musinsa sale events has a presentation and fit-confidence problem, not a pricing problem. Full-price credibility is worth more than deeper cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  mus-page">
        <div className="container">
          <div className="mus-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Size availability, delivery promises and Korean reviews affect both conversion and brand standing.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section mus-page">
        <div className="container">
          <div className="mus-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Musinsa calendar concentrates around season launches, major sale periods and drop culture. Assortment and content ready ahead of those moments decide a large share of the year.</p>
          </div>
          <div className="mus-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mus-timeline-item">
                <h4 className="mus-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mus-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mus-ops-grid">
            {campaignCards.map((c) => (
              <article className="mus-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mus-closing">Drops are won on assortment, sizing depth and styling content prepared weeks ahead, not launch-day posting. Treating a season launch as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mus-page">
        <div className="container">
          <div className="mus-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Musinsa growth process</h2>
            <p className="lead">Six steps. Brand-fit assessment and Korean readiness sit at the front, because nothing else can start until the brand is accepted and presentable.</p>
          </div>
          <div className="mus-steps-grid">
            {steps.map((st) => (
              <article className="mus-step-card" key={st.num}>
                <p className="mus-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mus-closing">Promoting a poorly localised brand page harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mus-page">
        <div className="container">
          <div className="mus-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Musinsa services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="mus-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mus-compare-row${i % 2 === 1 ? " mus-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mus-page">
        <div className="container">
          <div className="mus-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Musinsa</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="mus-why-grid">
            {whyUs.map((w) => (
              <article className="mus-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mus-page">
        <div className="container">
          <div className="mus-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Musinsa results &amp; case studies</h2>
            <p className="lead">Three fashion brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="mus-case-grid">
            {cases.map((c) => (
              <article className="mus-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mus-case-sub">{c.sub}</p>
                <Image className="mus-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mus-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mus-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mus-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mus-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mus-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mus-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mus-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mus-case-btns">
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
      <section className="section mus-page">
        <div className="container">
          <div className="mus-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Musinsa FAQs</h2>
            <p className="lead">Eight questions that come up in most Musinsa conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mus-page final-cta-blue mus-cta">
        <div className="container">
          <h2>Find out what your brand could do on Musinsa</h2>
          <p className="lead">Book a Musinsa audit. We will review brand fit, assortment, Korean listing quality, sizing, imagery and unit economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row mus-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Musinsa audit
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
