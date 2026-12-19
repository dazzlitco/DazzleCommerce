import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Zepto Seller Management Agency | Quick Commerce Growth in India",
  description: "Zepto seller and brand management for quick commerce in India: onboarding readiness, catalogue and pack-size strategy, dark-store availability, search visibility, offers and retail media.",
  alternates: { canonical: "https://dazzlecommerce.com/zepto-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/zepto-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Zepto Seller Management Agency | Quick Commerce Growth in India",
    description: "Zepto seller and brand management for quick commerce in India: onboarding readiness, catalogue and pack-size strategy, dark-store availability, search visibility, offers and retail media.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zepto Seller Management Agency | Quick Commerce Growth in India",
    description: "Zepto seller and brand management for quick commerce in India: onboarding readiness, catalogue and pack-size strategy, dark-store availability, search visibility, offers and retail media.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can any brand sell on Zepto?",
    "a": "Not by simply opening a store. Zepto is a quick-commerce retailer in India: brands and sellers are onboarded through its commercial process, assortment is ranged by city and dark store, and availability depends on supply into that network. We prepare the pitch, catalogue and supply readiness, but listing and ranging decisions sit with Zepto."
  },
  {
    "q": "How do Zepto commercial terms work?",
    "a": "Terms are generally negotiated rather than published: margins or commissions, listing and marketing costs, and offer funding vary by category and agreement. We model contribution per order — margin, delivery economics, offer funding and media included — before committing to a range or promotion."
  },
  {
    "q": "What is a dark store and why does it matter?",
    "a": "Dark stores are local fulfilment sites that serve nearby neighbourhoods in minutes. If your product is not stocked in the dark store serving a customer, it effectively does not exist for that order, so city-by-city availability is the real distribution battle."
  },
  {
    "q": "Why is our product not selling on Zepto?",
    "a": "Usually availability, pack size or search position: out of stock in key dark stores, a pack priced for monthly shopping instead of top-up missions, or buried below competitors in category search."
  },
  {
    "q": "Which categories suit quick commerce?",
    "a": "Groceries, fresh, snacks, beverages, personal care, household essentials and other top-up or urgent-need categories tend to suit minutes-level delivery. Slow, considered purchases usually belong on other channels."
  },
  {
    "q": "Who handles delivery and returns?",
    "a": "Zepto's network handles last-mile delivery from its dark stores. Your responsibility is supply quality, shelf-life, packaging integrity and keeping the agreed assortment in stock."
  },
  {
    "q": "Who owns the brand presence on Zepto?",
    "a": "You do. Your brand, catalogue content and commercial relationship sit with your business. We operate as your partner, and content, pricing history and documentation stay with you if the relationship ends."
  },
  {
    "q": "Can you manage Zepto alongside Blinkit and BigBasket?",
    "a": "Yes, and most Indian grocery brands need channel harmony: one assortment and pricing plan across quick commerce and online grocery so channels do not undercut each other."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-bolt",
    "value": "+41%",
    "label": "Search visibility"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "94%",
    "label": "Dark-store availability"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "2.8x",
    "label": "Offer conversion"
  },
  {
    "icon": "fa-solid fa-clock",
    "value": "<15 min",
    "label": "Delivery promise kept"
  }
];

const heroChecks = [
  "Honest model first: Zepto is an Indian quick-commerce retailer — brands are onboarded and ranged by city and dark store, not self-listed overnight",
  "Availability treated as the ranking input it is: in-stock in the right dark stores before any media spend",
  "Pack sizes and prices built for top-up missions and minutes-level delivery, not copied from monthly grocery shopping"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-camera",
    "title": "Onboarding with no pitch",
    "body": "Approaching Zepto with no category story, supply plan or city priorities."
  },
  {
    "icon": "fa-solid fa-share-nodes",
    "title": "Out of stock where it matters",
    "body": "Listed nationally on paper, unavailable in the dark stores that drive orders."
  },
  {
    "icon": "fa-solid fa-shirt",
    "title": "Pack sizes wrong for the mission",
    "body": "Monthly family packs on a platform built for urgent top-up baskets."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing copied from other channels",
    "body": "Prices that ignore quick-commerce margins, offers and delivery economics."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Buried in category search",
    "body": "Weak titles and attributes while competitors own the first screen."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Offers with no contribution model",
    "body": "Discounts funded blindly, volume up and contribution per order down."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Shelf-life and quality issues",
    "body": "Short-dated or poorly packed supply creating waste and delisting risk."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Product names missing the words Indian shoppers actually type."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Festive peaks missed",
    "body": "Diwali, monsoon and wedding-season demand skipped because supply was not planned."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Ratings and complaints ignored",
    "body": "Quality feedback sitting unanswered while repeat purchase quietly falls."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No city-level view",
    "body": "National averages hiding the cities and dark stores where sales actually happen."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Managed in spare moments",
    "body": "Availability, offers and content squeezed around everything else."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Zepto Brand Management",
    "body": "Onboarding readiness, assortment planning, availability rhythm and the weekly operating routine.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalogue & Listing Management",
    "body": "Titles, pack sizes, attributes, images and compliance completed for every SKU."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Zepto SEO & Search Visibility",
    "body": "Keyword research for how Indian shoppers search grocery and essentials on Zepto.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Offers & Retail Media",
    "body": "Offer construction and sponsored placements where available, modelled on contribution.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Festive & Event Management",
    "body": "Festive, monsoon and seasonal moments planned with supply ready in the right cities."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Pack shots, lifestyle imagery and campaign creative that earn the tap at feed speed.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Pack, price and offer architecture that turns search into larger baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Quick-Commerce Strategy",
    "body": "Availability, sell-through by city and multi-channel grocery planning.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from shopper search behaviour",
      "Competitor assortment and price analysis by city",
      "Category, labelling and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and pack size clear",
      "Ingredients, nutrition and usage detail in full",
      "Shelf-life and storage information stated",
      "Copy written for shoppers deciding in seconds"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "SKU setup and category placement",
      "Pack-size ladder for top-up and family missions",
      "Image standards across the range",
      "New-launch readiness and city rollout plan"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Availability tracking by city and dark store",
      "Slow-SKU repricing and delisting cycle",
      "Search-to-order conversion reviewed weekly",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Brand management — assortment, cities and availability",
    "Supply and dark-store stock monitoring",
    "Pricing and competitor monitoring by city"
  ],
  [
    "Festive and seasonal supply planning",
    "Operational monitoring — availability, quality and ratings",
    "Inventory coordination including shelf-life management"
  ],
  [
    "Offer and campaign maintenance",
    "Performance reporting on sales, availability and contribution",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from shopper search behaviour",
    "Title optimization with brand and pack size up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Availability keeping products visible and orderable",
    "Category placement and collection presence",
    "Ratings as a standing trust input"
  ],
  [
    "Price position against comparable packs",
    "Pack-shot quality as a click-through factor",
    "Competitor tracking by city and category"
  ]
];

const paidLists: string[][] = [
  [
    "Offer structure by margin and stock position",
    "Bundle and threshold offers that lift basket size",
    "Sponsored placements where available, tested by category"
  ],
  [
    "Offer timing built around festive and payday peaks",
    "Search and click analysis reviewed weekly",
    "Launch support separated from evergreen availability work"
  ],
  [
    "Discount funding modelled against margin",
    "Channel-level split across Zepto, Blinkit and BigBasket",
    "Promotion measured on contribution, not gross sales"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and complaint monitoring",
    "Listing status — delisted, flagged or non-compliant SKUs",
    "Availability by city and dark store"
  ],
  [
    "Quality and wastage tracking with cause analysis",
    "Inventory age and shelf-life monitoring",
    "Pricing monitoring across comparable brands"
  ],
  [
    "Labelling and policy compliance maintenance",
    "Festive and promotion calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fdb-insight-cro.webp",
    "alt": "A table covered with fresh vegetables",
    "title": "Fresh category imagery"
  },
  {
    "img": "/images/fdb-hero.webp",
    "alt": "Bags of roasted coffee lined up on a shelf",
    "title": "Pack-shot lineup"
  },
  {
    "img": "/images/cs-verdano-hero.webp",
    "alt": "Packaged food products displayed on a retail shelf",
    "title": "Shelf-ready packaging"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Personal care range"
  },
  {
    "img": "/images/fdb-subscription.webp",
    "alt": "A gourmet subscription box packed with pastries, fruit and chocolate",
    "title": "Bundle & basket building"
  },
  {
    "img": "/images/ind-journey-deliver.webp",
    "alt": "Courier delivering packages to a customer at home",
    "title": "Minutes-level delivery"
  },
  {
    "img": "/images/ind-insight-pincode.webp",
    "alt": "Customer collecting delivery boxes at the doorway",
    "title": "Doorstep top-up mission"
  },
  {
    "img": "/images/daraz-tile-video.webp",
    "alt": "A smartphone set up to film",
    "title": "App-first product content"
  }
];

const creativeLists: string[][] = [
  [
    "Pack shots that read clearly at thumbnail size",
    "Size and quantity clarity on every image",
    "Ingredient and nutrition graphics where relevant",
    "Lifestyle imagery matched to top-up missions"
  ],
  [
    "Colour-accurate packaging under consistent lighting",
    "Festive and seasonal campaign creative",
    "Brand storefront presentation maintained",
    "Short product video where the format allows"
  ]
];

const journeyLabels = [
  "Search",
  "Product page",
  "Offer / basket",
  "Repeat order"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Pack and price against comparable SKUs",
      "Titles aligned to shopper search intent",
      "Assortment matched to city demand"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Pack-shot sequence and legibility",
      "Quantity, shelf-life and usage clarity",
      "Offer and threshold framing"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and quality feedback answered",
      "Honest pack and quantity information",
      "Consistent dark-store availability"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Repeat-purchase pack architecture",
      "Festive and seasonal range planning",
      "Supply matched to proven city demand"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Supply ready",
  "Catalogue live",
  "Availability push",
  "Festive / peak",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Quick-Commerce Calendar",
    "items": [
      "Festive and seasonal moments planned ahead",
      "Assortment built around peak missions",
      "Supply planning against city-level demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled contribution",
      "Threshold and bundle design",
      "Price monitoring across channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Media intensity scaled for peak windows",
      "Creative and pack-shot refresh",
      "New-launch support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Contribution after margin, offers and media",
      "Repeat-purchase quality from event buyers",
      "Learnings fed into the next festive cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, assortment, availability, search visibility, pricing, offers and ratings. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Shopper keyword research, competitor analysis by city, plus a contribution model with margin and offer funding in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the festive calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, pack architecture and availability before pushing media."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Offers and placements timed to peaks, scaled into festive windows."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Availability, quality and sell-through monitored weekly, then scaling — more cities, more categories, or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Get onboarded and ranged",
    "fit": "Onboarding readiness — category pitch, supply plan and city priorities."
  },
  {
    "goal": "Fix products that do not sell",
    "fit": "Catalogue management — titles, pack sizes, images and attributes."
  },
  {
    "goal": "Improve search visibility",
    "fit": "Zepto SEO plus availability and category placement."
  },
  {
    "goal": "Increase sales",
    "fit": "Availability plus catalogue plus offers, in that order."
  },
  {
    "goal": "Grow repeat orders",
    "fit": "Pack architecture, quality discipline and festive planning."
  },
  {
    "goal": "Protect ratings",
    "fit": "Shelf-life, packaging quality and complaint management."
  },
  {
    "goal": "Clear slow SKUs",
    "fit": "Repricing, bundling and delisting discipline for aged stock."
  },
  {
    "goal": "Expand across Indian grocery",
    "fit": "Multi-channel strategy across Zepto, Blinkit and BigBasket on one plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-shirt",
    "title": "Quick-Commerce Focus",
    "body": "Zepto shoppers decide in seconds on a phone, and we build listings that win that moment."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Onboarding",
    "body": "Ranging sits with Zepto; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-share-nodes",
    "title": "Availability as the Engine",
    "body": "Dark-store in-stock treated as distribution work, not a supply-chain footnote."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Quality, shelf-life and complaints monitored weekly, because trust gates repeat orders."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Festive Calendar Discipline",
    "body": "Peak missions planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Availability, sell-through and contribution drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Contribution after margin, offers and media — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Zepto alongside Blinkit and BigBasket, with assortment kept in harmony."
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
    "name": "Verdano Foods",
    "sub": "Zepto — packaged foods",
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Shelves of jars and pouches of pantry foods in a shop",
    "gallery": "Verdano pack-shot refresh",
    "challenge": "Good product, invisible range: out of stock in key dark stores and buried in category search.",
    "services": "Brand management, catalogue and availability.",
    "strategy": "Rebuild titles and pack ladder, fix city-level supply, and sequence offers around payday peaks.",
    "result": "Search visibility and repeat orders up across core cities.",
    "metrics": [
      {
        "value": "+41%",
        "label": "Search visibility"
      },
      {
        "value": "94%",
        "label": "Availability"
      },
      {
        "value": "+27%",
        "label": "Repeat orders"
      }
    ]
  },
  {
    "name": "Nutriblend",
    "sub": "Zepto — nutrition",
    "img": "/images/daraz-case-nutriblend.webp",
    "alt": "A black jar with a plain white label",
    "gallery": "Nutriblend launch creative",
    "challenge": "Monthly tubs on a top-up platform, so trial never happened and stock aged in dark stores.",
    "services": "Pack architecture, offers and analytics.",
    "strategy": "Introduce trial and top-up pack sizes, model offer funding on contribution, and prune slow SKUs.",
    "result": "Trial conversion up and waste down on the same range.",
    "metrics": [
      {
        "value": "2.8x",
        "label": "Offer conversion"
      },
      {
        "value": "-33%",
        "label": "Stock age"
      },
      {
        "value": "+18%",
        "label": "Contribution/order"
      }
    ]
  },
  {
    "name": "Harvest Pantry",
    "sub": "Zepto — staples",
    "img": "/images/ind-ind-food.webp",
    "alt": "Bags of roasted coffee lined up on a shelf",
    "gallery": "Harvest festive range",
    "challenge": "Festive demand missed because supply and creative were planned after competitors.",
    "services": "Festive planning, creative and media.",
    "strategy": "Festive assortment and supply locked a month out, with threshold offers built for family baskets.",
    "result": "Peak-week sales captured instead of conceded to competitors.",
    "metrics": [
      {
        "value": "+52%",
        "label": "Festive sales"
      },
      {
        "value": "63%",
        "label": "Sales in peaks"
      },
      {
        "value": "+24%",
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
    <div className="zep-card-head">
      <span className="zep-tile zep-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="zep-list-card">
      <div className="zep-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ZeptoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero zep-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Zepto Seller Management</Pill>
              <h1>Zepto Seller Management for Quick Commerce in India</h1>
              <p className="lead">Zepto is an Indian quick-commerce retailer, not a conventional web store: onboarded brands are ranged by city and dark store, and orders arrive in minutes. Visibility comes from availability, search position and pack architecture as much as from offers. We run quick commerce like a business, with that availability engine worked deliberately.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row zep-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Zepto audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="zep-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fdb-freshness.webp"
                  alt="A courier carrying a cardboard box of fresh vegetables"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="zep-hero-stats">
                {heroStats.map((s) => (
                  <div className="zep-hero-stat" key={s.label}>
                    <span className="zep-hero-stat-icon">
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
      <section className="section zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Zepto seller challenges we solve</h2>
            <p className="lead">Zepto rewards available, well-packed ranges priced for top-up missions. Most stalled brands are out of stock or hard to find long before price is the problem.</p>
          </div>
          <div className="zep-prob-grid">
            {problems.map((pr) => (
              <article className="zep-prob-card" key={pr.title}>
                <span className="zep-tile zep-tile-orange zep-tile-lg">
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
      <section className="section section-soft zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Zepto services</h2>
            <p className="lead">Eight services covering the whole brand operation. On Zepto, onboarding and availability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="zep-services-grid">
            {services.map((sv) => (
              <article className="zep-service-card" key={sv.num}>
                <p className="zep-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="zep-closing">Selling grocery elsewhere too? See <Link href="/blinkit-seller-management/">Blinkit</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Dark-store availability and shelf-life discipline are the two things that most often hold a brand back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="zep-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Zepto.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because a quick-commerce SKU sells on its pack shot, size clarity and search title.</p>
          </div>
          <div className="zep-ops-grid">
            {catalogCards.map((c) => (
              <article className="zep-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="zep-closing">On the last few brands we took on, most SKUs had no pack-size ladder. Adding one is usually free conversion and fewer wasted offers.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Zepto search &amp; organic visibility</h2>
            <p className="lead">Zepto discovery mixes search, availability, category placement and ratings. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="zep-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Zepto advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on Zepto are offers and sponsored placements where available. Timing them to availability and peaks matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="zep-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">The pack shot is the storefront on Zepto. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="zep-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="zep-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="zep-bullets-card">
            <div className="zep-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="zep-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section zep-page zep-navy">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout or delivery, so optimization means everything upstream — and on Zepto, availability and trust do much of the selling.</p>
          </div>
          <div className="zep-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="zep-journey-item">
                <h4 className="zep-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right zep-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="zep-conv-grid">
            {conversionCards.map((c) => (
              <article className="zep-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list zep-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="zep-closing zep-closing-navy">A brand that is out of stock in key dark stores quietly caps its own sales no matter how good the offers are. Fixing availability is often worth more than new SKUs.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Availability, shelf-life, quality and ratings affect repeat purchase and ranging directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The quick-commerce calendar concentrates around festive, monsoon, wedding-season and payday peaks. Planning supply and offers around them decides a large share of the year.</p>
          </div>
          <div className="zep-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="zep-timeline-item">
                <h4 className="zep-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right zep-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="zep-ops-grid">
            {campaignCards.map((c) => (
              <article className="zep-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="zep-closing">Peak moments are won on supply and catalogue preparation, not last-minute discounts. Treating festive weeks as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Zepto growth process</h2>
            <p className="lead">Six steps. Onboarding, catalogue and availability sit at the front, because nothing else can start until products are ranged and in stock.</p>
          </div>
          <div className="zep-steps-grid">
            {steps.map((st) => (
              <article className="zep-step-card" key={st.num}>
                <p className="zep-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="zep-closing">Running offers on unavailable products is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Zepto services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="zep-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`zep-compare-row${i % 2 === 1 ? " zep-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Zepto</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="zep-why-grid">
            {whyUs.map((w) => (
              <article className="zep-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Zepto results &amp; case studies</h2>
            <p className="lead">Three brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="zep-case-grid">
            {cases.map((c) => (
              <article className="zep-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="zep-case-sub">{c.sub}</p>
                <Image className="zep-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="zep-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="zep-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="zep-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="zep-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="zep-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="zep-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="zep-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row zep-case-btns">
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
      <section className="section zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Zepto FAQs</h2>
            <p className="lead">Eight questions that come up in most Zepto conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section zep-page final-cta-blue zep-cta">
        <div className="container">
          <h2>Find out what your Zepto range is actually capable of</h2>
          <p className="lead">Book a Zepto audit. We will review onboarding readiness, assortment, availability, search visibility, pricing, offers and ratings, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row zep-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Zepto audit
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
