import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Taobao Seller Management Agency | China Marketplace Growth",
  description: "Taobao seller management for brands selling in China: Chinese-language storefronts, Taobao search and live commerce, Alimama advertising, shop ratings and 11.11 campaign growth.",
  alternates: { canonical: "https://dazzlecommerce.com/taobao-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/taobao-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Taobao Seller Management Agency | China Marketplace Growth",
    description: "Taobao seller management for brands selling in China: Chinese-language storefronts, Taobao search and live commerce, Alimama advertising, shop ratings and 11.11 campaign growth.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Taobao Seller Management Agency | China Marketplace Growth",
    description: "Taobao seller management for brands selling in China: Chinese-language storefronts, Taobao search and live commerce, Alimama advertising, shop ratings and 11.11 campaign growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign brand open a Taobao store directly?",
    "a": "Generally not on a foreign entity alone: a domestic Taobao shop typically requires a Chinese business licence, a linked Alipay account and local compliance, which is why many overseas brands enter via Tmall Global or a local partner structure instead. We map the right route for your situation before any store is built."
  },
  {
    "q": "How do Taobao fees work?",
    "a": "Taobao has historically charged little or no sales commission in many categories, with costs concentrated in category deposits where applicable, Alimama advertising, logistics, returns and campaign participation. The mix varies by category, so we model the full cost stack per product rather than quoting a headline rate."
  },
  {
    "q": "Taobao or Tmall — which fits us?",
    "a": "Taobao suits discovery-led, price-competitive and niche ranges and moves fast; Tmall suits established brands wanting flagship presentation and stronger trust signals, at higher cost and stricter entry. Many brands run both. We will recommend based on your category, price point and entity position."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually trust and content: thin Mandarin product pages, weak imagery, few reviews, slow customer-service replies or a shop rating that shoppers check and walk away from. On Taobao, the pre-sale chat and the review section sell as much as the listing."
  },
  {
    "q": "How important is Taobao Live and short video?",
    "a": "Very, in most consumer categories. Livestreams, short video and the recommendation feed drive a large share of discovery, and stores that only rely on search miss where shoppers actually spend time. We build a content rhythm sized to your category rather than chasing every format."
  },
  {
    "q": "What compliance do we need ready?",
    "a": "Expect Chinese labelling, product-standard evidence, category-specific licences (food, cosmetics and similar are stricter) and platform rules on claims, pricing and imagery. We map them for your range before applying rather than discovering gaps mid-process."
  },
  {
    "q": "Who owns the Taobao store and its ratings?",
    "a": "You do, always — provided the store is opened on your entity or a structure you control, which is exactly what we set up carefully at the start. The store, followers, ratings and trading history sit with your business."
  },
  {
    "q": "Can you run Taobao alongside Tmall and Douyin?",
    "a": "Yes. One catalogue and stock pool can serve several Chinese channels, with pricing and campaigns planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Storefront",
    "label": "Chinese-language shop"
  },
  {
    "icon": "fa-solid fa-video",
    "value": "Live",
    "label": "Taobao Live & video"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "DSR",
    "label": "Shop rating care"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "11.11 sell-through"
  }
];

const heroChecks = [
  "Honest model first: a domestic Taobao store generally needs a Chinese business licence and local setup — we map the entity, Alipay and compliance route before you commit, and flag when Tmall or Tmall Global fits better",
  "Mandarin listings, product pages and customer service written for how Chinese shoppers search, compare and ask questions before buying",
  "Pricing modelled after advertising, logistics, returns and platform activity costs, so a big 11.11 is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-building",
    "title": "No local entity route",
    "body": "Trying to open a domestic store without a Chinese licence, Alipay setup or compliance plan."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Machine-translated listings",
    "body": "Titles and product pages translated word-for-word, missing how Chinese shoppers actually search."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Keywords nobody types",
    "body": "English or pinyin terms in titles while shoppers search in Mandarin product and style words."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Thin product pages",
    "body": "Few images and no detail sections beside rich local competitors, losing every comparison."
  },
  {
    "icon": "fa-solid fa-video",
    "title": "No live or video presence",
    "body": "Search-only trading while discovery happens in Taobao Live, short video and recommendation feeds."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer service",
    "body": "Pre-sale questions answered late, when Chinese shoppers expect fast, helpful chat before buying."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Weak shop rating",
    "body": "DSR scores and reviews unmanaged, quietly suppressing conversion and search placement."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "11.11 missed",
    "body": "The year's biggest event arriving with no stock, content or advertising plan."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price-war dependence",
    "body": "Competing on headline price against local sellers with lower cost bases and faster logistics."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Logistics promises broken",
    "body": "Dispatch and delivery times that do not match what the listing promised."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Size and quality returns unplanned in pricing, turning campaign volume into a loss."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No data rhythm",
    "body": "Alimama spend and campaign results never reviewed, budget leaking into the wrong keywords."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Taobao Account Management",
    "body": "Onboarding readiness, range planning and the weekly trading rhythm once you are live in China.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, specifications, attributes and imagery completed to Taobao standard in Mandarin Chinese."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Taobao SEO & Discovery",
    "body": "Keyword research for the Mandarin product, material, style and use-case terms Chinese shoppers type into Taobao.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaign events and Alimama search and display advertising (including Zhitongche), modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "618, 11.11, 12.12 and chinese new year planned with stock, content and offers ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Retail-grade imagery and content that holds its own beside established Chinese brands.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Specification clarity, attachment and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across adjacent channels in China.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Chinese shopper search behaviour",
      "Competitor range and price analysis in fashion, beauty, home, electronics, food and lifestyle lines",
      "Category, compliance and attribute requirement mapping for Taobao"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key specification clear in Mandarin Chinese",
      "Full specifications, compatibility and what's-in-the-box detail",
      "Warranty, care and safety information stated plainly",
      "Copy written for Chinese shoppers on Taobao and the Taobao app comparing options"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, capacity",
      "Category placement matched to Taobao range architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal range architecture, core versus promotional lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "Slow line markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, range and brand presentation for Taobao",
    "Catalogue maintenance, specifications and seasonal refreshes included",
    "Pricing and competitor monitoring across China"
  ],
  [
    "Customer service coordination within platform response standards",
    "Operational monitoring — domestic Chinese logistics with fast dispatch expectations and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and campaign-event maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Chinese shopper search behaviour",
    "Title optimization with product and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable ranges in China",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across Taobao and adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign-event offer construction by margin and stock position",
    "Sponsored placements via Alimama search and display advertising (including Zhitongche), tested by category",
    "Bundle pricing that attaches accessories and consumables"
  ],
  [
    "Campaign timing built around 618, 11.11, 12.12 and Chinese New Year",
    "Retail-grade creative and copy in Mandarin Chinese for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Channel-level budget split across Taobao and other channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch time and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across competitors in China"
  ],
  [
    "Compliance maintenance — Chinese product standards, labelling in Chinese, category licences and platform rules on claims and imagery",
    "Campaign-event and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Fashion flat-lay styling"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Beauty shelf presentation"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A laptop, mouse and phone laid out on a desk for comparison",
    "title": "Electronics comparison pages"
  },
  {
    "img": "/images/jwl-acquisition.webp",
    "alt": "A diamond necklace displayed on a mannequin bust",
    "title": "Jewellery detail imagery"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "title": "Kitchen & home lines"
  },
  {
    "img": "/images/sft-acquisition-2.webp",
    "alt": "A pair of running shoes on a plain background",
    "title": "Footwear product shots"
  },
  {
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Rail of neutral-toned garments in a bright clothing studio",
    "title": "Apparel range edit"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "title": "Warehouse dispatch readiness"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Specification and scale graphics that prevent returns",
    "What's-in-the-box and compatibility visuals",
    "Lifestyle context for fashion, beauty, home, electronics, food and lifestyle lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Peak-season campaign and deal-event creative",
    "Brand presentation maintained to Taobao standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search & feed",
  "Product page",
  "Pre-sale chat",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ranges in China",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Specification and compatibility clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Delivery promises kept, in full",
      "Returns process explained before purchase"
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
  "Entity & store setup",
  "Catalogue ready",
  "Campaign launch",
  "11.11 peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Chinese Retail Calendar",
    "items": [
      "618, 11.11, 12.12 and chinese new year planned ahead",
      "Ranges built around seasonal demand",
      "Stock and fulfilment planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across channels in China during events"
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
      "Net margin after fees, fulfilment and returns",
      "Sell-through quality from event buyers",
      "Learnings fed into the next peak plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns for Taobao. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Chinese keyword research, competitor range analysis, plus a margin model with fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the retail calendar in China, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and specification detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaign events and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent channels in China."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — range-fit case, catalogue and compliance file, noting that a domestic store generally requires a Chinese entity and local compliance setup."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, imagery, titles and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Taobao SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for 618, 11.11, 12.12 and Chinese New Year."
  },
  {
    "goal": "Protect ratings",
    "fit": "Customer care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across China",
    "fit": "Multi-channel strategy across Taobao, Tmall Global and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "China Market Focus",
    "body": "Taobao shoppers compare on reviews, ratings, chat responsiveness and detail pages, and we build stores that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Entry",
    "body": "We say plainly that a domestic store generally requires a Chinese entity and local compliance setup, and prepare you properly before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Specification Discipline",
    "body": "Product data treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "618, 11.11, 12.12 and chinese new year planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Taobao alongside Tmall Global and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Northline Apparel",
    "sub": "Taobao — fashion & streetwear",
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Sneakers beside a folded hoodie on a plain background",
    "gallery": "Northline Mandarin listing rebuild",
    "challenge": "Good product, invisible store: translated titles, thin pages and no video presence in a feed-led category.",
    "services": "Storefront, Mandarin content and short video.",
    "strategy": "Rebuild titles around Mandarin search terms, rich detail pages, and a weekly short-video rhythm tied to new drops.",
    "result": "Search visibility and conversion up, with followers compounding between campaigns.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "More",
        "label": "Followers"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
      }
    ]
  },
  {
    "name": "Lumière Skin Lab",
    "sub": "Taobao — beauty & skincare",
    "img": "/images/bty-acquisition.webp",
    "alt": "Beauty shopper holding an open compact",
    "gallery": "Lumière review and rating recovery",
    "challenge": "Few reviews, slow chat replies and a drifting shop rating were suppressing an otherwise strong range.",
    "services": "Customer service, reviews and Alimama.",
    "strategy": "Mandarin customer-service cover, review generation within platform rules, and keyword advertising rebuilt around ingredient terms.",
    "result": "Rating recovered and advertising cost per order fell on core lines.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Shop rating"
      },
      {
        "value": "Lower",
        "label": "Ad cost/order"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "VoltEdge Accessories",
    "sub": "Taobao — consumer electronics",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop",
    "gallery": "VoltEdge 11.11 campaign build",
    "challenge": "Sales only on discount days, with hero lines out of stock during 11.11 and accessories unattached.",
    "services": "Campaigns, availability and merchandising.",
    "strategy": "11.11 stock and content planned a quarter out, accessory bundles, and live sessions for launch lines.",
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
        "label": "Peak availability"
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
    <div className="tbo-card-head">
      <span className="tbo-tile tbo-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="tbo-list-card">
      <div className="tbo-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TaobaoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero tbo-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Taobao Seller Management</Pill>
              <h1>Taobao Seller Management for Brands Selling in China</h1>
              <p className="lead">Taobao is Alibaba's vast consumer marketplace and still the discovery engine of Chinese eCommerce — a place where small sellers, indie labels and big brands compete in the same search results, livestreams and recommendation feeds. Winning there is a language, content and trust game: Mandarin listings, rich product pages, responsive customer service and a shop rating that shoppers actually check. We run Taobao stores end to end, from storefront build to 11.11.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row tbo-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Taobao audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="tbo-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-ind-fashion.webp"
                  alt="Colourful clothing rails inside a bright fashion store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="tbo-hero-stats">
                {heroStats.map((s) => (
                  <div className="tbo-hero-stat" key={s.label}>
                    <span className="tbo-hero-stat-icon">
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
      <section className="section tbo-page">
        <div className="container">
          <div className="tbo-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Taobao seller challenges we solve</h2>
            <p className="lead">Taobao rewards stores that speak the shopper's language, answer fast and earn trust in public. Most stalled sellers have a content, service or rating problem long before price is the issue.</p>
          </div>
          <div className="tbo-prob-grid">
            {problems.map((pr) => (
              <article className="tbo-prob-card" key={pr.title}>
                <span className="tbo-tile tbo-tile-orange tbo-tile-lg">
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
      <section className="section section-soft tbo-page">
        <div className="container">
          <div className="tbo-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Taobao services</h2>
            <p className="lead">Eight services covering the whole Taobao operation. Entity route, Mandarin content and shop trust gate everything else, so that is where the work starts.</p>
          </div>
          <div className="tbo-services-grid">
            {services.map((sv) => (
              <article className="tbo-service-card" key={sv.num}>
                <p className="tbo-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="tbo-closing">Selling elsewhere in China too? See <Link href="/tmall-global-seller-management/">Tmall Global</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft tbo-page">
        <div className="container">
          <div className="tbo-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Customer-service speed and dispatch discipline are the two things that most often hold a Taobao store back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="tbo-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Taobao.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section tbo-page">
        <div className="container">
          <div className="tbo-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because Mandarin search, rich product pages and platform rules judge the listing before the shopper does.</p>
          </div>
          <div className="tbo-ops-grid">
            {catalogCards.map((c) => (
              <article className="tbo-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tbo-closing">On the last few stores we took on, most product pages had no proper detail section. Adding one is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft tbo-page">
        <div className="container">
          <div className="tbo-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Taobao search &amp; organic visibility</h2>
            <p className="lead">Discovery on Taobao mixes search, recommendation feeds, live commerce and campaign pages. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="tbo-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  tbo-page">
        <div className="container">
          <div className="tbo-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Taobao advertising &amp; paid growth</h2>
            <p className="lead">Paid levers centre on Alimama search and display advertising, timed to 618, 11.11 and 12.12. Keyword quality and landing-page trust matter more than raw spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="tbo-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft tbo-page">
        <div className="container">
          <div className="tbo-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in feed-led discovery. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="tbo-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="tbo-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="tbo-bullets-card">
            <div className="tbo-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="tbo-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section tbo-page tbo-navy">
        <div className="container">
          <div className="tbo-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Taobao, reviews, ratings, chat speed and detail pages do much of the selling.</p>
          </div>
          <div className="tbo-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="tbo-journey-item">
                <h4 className="tbo-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tbo-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tbo-conv-grid">
            {conversionCards.map((c) => (
              <article className="tbo-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list tbo-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="tbo-closing tbo-closing-navy">A store that only trades on campaign days quietly trains shoppers to wait. Building everyday visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  tbo-page">
        <div className="container">
          <div className="tbo-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Shop ratings, dispatch performance and returns outcomes affect buyer trust and search placement directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section tbo-page">
        <div className="container">
          <div className="tbo-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Taobao calendar concentrates around 618, 11.11, 12.12 and Chinese New Year. Planning range, content and stock around them decides a large share of the year.</p>
          </div>
          <div className="tbo-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="tbo-timeline-item">
                <h4 className="tbo-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tbo-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tbo-ops-grid">
            {campaignCards.map((c) => (
              <article className="tbo-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tbo-closing">Peak moments are won on catalogue, content and stock preparation, not last-minute price cuts. Treating 11.11 as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft tbo-page">
        <div className="container">
          <div className="tbo-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Taobao growth process</h2>
            <p className="lead">Six steps. Entity route, Mandarin catalogue and shop trust sit at the front, because nothing else can start until the store can trade compliantly.</p>
          </div>
          <div className="tbo-steps-grid">
            {steps.map((st) => (
              <article className="tbo-step-card" key={st.num}>
                <p className="tbo-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="tbo-closing">Advertising a thin Mandarin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section tbo-page">
        <div className="container">
          <div className="tbo-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Taobao services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="tbo-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`tbo-compare-row${i % 2 === 1 ? " tbo-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft tbo-page">
        <div className="container">
          <div className="tbo-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Taobao</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="tbo-why-grid">
            {whyUs.map((w) => (
              <article className="tbo-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section tbo-page">
        <div className="container">
          <div className="tbo-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Taobao results &amp; case studies</h2>
            <p className="lead">Three brands selling in China with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="tbo-case-grid">
            {cases.map((c) => (
              <article className="tbo-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="tbo-case-sub">{c.sub}</p>
                <Image className="tbo-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="tbo-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="tbo-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="tbo-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="tbo-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="tbo-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="tbo-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="tbo-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row tbo-case-btns">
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
      <section className="section tbo-page">
        <div className="container">
          <div className="tbo-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Taobao FAQs</h2>
            <p className="lead">Eight questions that come up in most Taobao conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section tbo-page final-cta-blue tbo-cta">
        <div className="container">
          <h2>Find out what your brand could do on Taobao</h2>
          <p className="lead">Book a Taobao audit. We will review entity route, storefront, Mandarin catalogue quality, pricing, imagery, customer service and ratings, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row tbo-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Taobao audit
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
