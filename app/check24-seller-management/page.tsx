import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Check24 Seller Management Agency | German Marketplace Growth",
  description: "Check24 seller management for brands selling into Germany: category-fit and merchant onboarding readiness, German catalogue content, pricing, delivery and returns.",
  alternates: { canonical: "https://dazzlecommerce.com/check24-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/check24-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Check24 Seller Management Agency | German Marketplace Growth",
    description: "Check24 seller management for brands selling into Germany: category-fit and merchant onboarding readiness, German catalogue content, pricing, delivery and returns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Check24 Seller Management Agency | German Marketplace Growth",
    description: "Check24 seller management for brands selling into Germany: category-fit and merchant onboarding readiness, German catalogue content, pricing, delivery and returns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Check24?",
    "a": "No. Merchants register and are approved for the marketplace, and the programme Check24 promotes is centred on new home and living goods — indoor, household, lighting and outdoor among them. We prepare the application and German catalogue so you present credibly, but we cannot guarantee acceptance, category access or a start date."
  },
  {
    "q": "How do Check24 fees and terms work?",
    "a": "In general terms the marketplace model is commission on sales rather than heavy fixed costs, with the exact rate and payout terms confirmed in the merchant agreement. We model net margin per product — delivery and returns included — on the actual terms offered before any range is committed."
  },
  {
    "q": "Do we need a German company or VAT registration?",
    "a": "You need a VAT ID for the country goods ship from, an EU-based business setup that can deliver to German addresses, and German packaging and product-compliance obligations handled. We map the entity, VAT and EPR position for your setup before applying, with your tax adviser confirming the final structure."
  },
  {
    "q": "Does our catalogue really need to be in German?",
    "a": "Yes. Product information is expected in German, and comparison shoppers filter and search in German. Machine-translated titles with missing attributes underperform and generate returns; we write and structure the catalogue properly."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually the comparison: a higher delivered price, slower delivery time or weaker rating than the offer beside yours, or attributes too thin to survive filtering. Check24 shoppers compare quickly, and the best-value credible offer tends to win."
  },
  {
    "q": "Who handles fulfilment, returns and customer care?",
    "a": "You do. Merchants hold their own stock, ship orders to Germany and handle returns and customer messages, in German, to marketplace standards. We coordinate dispatch, delivery performance and returns monitoring so promises on the listing are kept."
  },
  {
    "q": "Who owns the Check24 account and catalogue?",
    "a": "You do, always. The merchant account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Check24 alongside other German channels?",
    "a": "Yes. One German catalogue and stock pool can serve several channels, with pricing planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-scale-balanced",
    "value": "Comparison",
    "label": "Price-led shoppers"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "German",
    "label": "Catalogue content"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Reliable",
    "label": "Delivery into Germany"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Merchant ratings"
  }
];

const heroChecks = [
  "Honest model first: merchant approval and category fit sit with Check24 — we build the application, German catalogue and VAT file, and Check24 decides who is accepted",
  "Catalogue written in German for comparison shoppers filtering on dimensions, material, colour and delivered price",
  "Pricing modelled after commission, delivery into Germany and returns, so winning the comparison is also profitable"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching Check24 without a category-fit case for home and living, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Catalogue not in German",
    "body": "English or machine-translated titles that German shoppers never search for."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "VAT and compliance gaps",
    "body": "Missing VAT ID, packaging registration or product-safety detail stalling setup."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Delivered price uncompetitive",
    "body": "Headline price looks fine until German delivery is added and the comparison is lost."
  },
  {
    "icon": "fa-solid fa-calculator",
    "title": "Commission not in the margin",
    "body": "Fees and cross-border delivery ignored until the first payout disappoints."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below the bar",
    "body": "Thin image sets beside complete room-set content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Attribute detail missing",
    "body": "No dimensions, material or colour data, so products vanish from filters."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Long or unreliable delivery into Germany, denting ratings with comparison shoppers."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "German return postage unplanned in pricing, turning busy weeks into losses."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow German customer care",
    "body": "Questions answered late, or not in German, while a rival offer takes the sale."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Feed out of date",
    "body": "Stock and price feeds lagging, then cancellations that hurt merchant standing."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "Black Friday arriving with no stock cover, content refresh or price plan."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Check24 Account Management",
    "href": "/ecommerce-management/",
    "body": "Merchant application, category-fit case and the weekly trading rhythm once you are live."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "German titles, attributes, dimensions and imagery completed to comparison standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Check24 SEO & Discovery",
    "href": "/ecommerce-seo/",
    "body": "Keyword research for how German shoppers search products, rooms and materials."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Deal Visibility",
    "href": "/ecommerce-ppc/",
    "body": "Deal and campaign placements where eligible, modelled against net margin."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Spring home, summer outdoor, Black Friday and Christmas planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Room-set imagery and dimension graphics that survive comparison."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Offer Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Delivered price, delivery time and rating — the levers that win the comparison."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "href": "/ecommerce-marketing/",
    "body": "Margin by line after commission, plus a route across German channels on one catalogue."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from German shopper search behaviour",
      "Competitor offer and delivered-price analysis by category",
      "Category, safety and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "German titles with brand, product and key specification clear",
      "Dimensions, material, colour and what's-in-the-box detail",
      "Delivery, returns and guarantee information stated plainly in German",
      "Copy written for shoppers comparing offers line by line"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, material",
      "Category placement matched to Check24 architecture",
      "Imagery and content standards for comparison grids",
      "Seasonal range architecture, core versus promotional lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Offer win-rate tracking by line and price band",
      "Returns-reason analysis feeding listing fixes",
      "Slow line repricing and re-presentation cycle",
      "Continuous feed updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — merchant application, catalogue and feed setup",
    "Feed, stock and price accuracy checks so offers never oversell",
    "Pricing and competitor-offer monitoring across German channels"
  ],
  [
    "German customer message handling within marketplace standards",
    "Operational monitoring — dispatch, delivery into Germany and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and deal maintenance",
    "Performance reporting on margin after commission, delivery and returns",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from German shopper search behaviour",
    "German title optimization with product and material terms up front",
    "Attribute completeness, which feeds comparison filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Delivered-price position against rival offers",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across German marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Deal visibility tested category by category",
    "Offer construction around Black Friday and seasonal events",
    "Bundle pricing that lifts basket size above delivery thresholds"
  ],
  [
    "Campaign timing built around spring, summer and Christmas",
    "German creative and copy refreshed for every event window",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Promotional cost modelled inside net margin, not on top of it",
    "Channel-level budget split across Check24 and other German channels",
    "Promotion measured against profit per order, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and German customer-message monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch time and delivery-into-Germany tracking"
  ],
  [
    "Returns and cancellation tracking with cause analysis",
    "Feed accuracy and oversell monitoring by line",
    "Delivered-price monitoring against rival offers"
  ],
  [
    "Safety, labelling, packaging and product-data maintenance",
    "Peak calendar and delivery cut-off awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "White sofa and sculptural armchairs in a bright living room",
    "title": "Living-room presentation"
  },
  {
    "img": "/images/can-ind-home.webp",
    "alt": "Light sofa, bookshelves and garden-facing windows in a living room",
    "title": "Home & living imagery"
  },
  {
    "img": "/images/ind-ind-home.webp",
    "alt": "Cream sofa, plants and an arc lamp in a calm living room",
    "title": "Furniture lifestyle content"
  },
  {
    "img": "/images/cs-kit-hero.webp",
    "alt": "Steel pans and utensils on a kitchen counter beneath storage jars",
    "title": "Household & kitchen lines"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Room-set imagery"
  },
  {
    "img": "/images/international-ecommerce-expansion-market-europe.webp",
    "alt": "Historic canal-side buildings and shops in a European city",
    "title": "European expansion"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery truck being unloaded with boxed furniture on a street",
    "title": "Furniture delivery"
  },
  {
    "img": "/images/b2b-hero.webp",
    "alt": "Forklift moving pallets in a large warehouse aisle",
    "title": "Warehouse & dispatch"
  }
];

const creativeLists: string[][] = [
  [
    "Room-set hero imagery, not just packshots",
    "Dimension and material graphics that prevent returns",
    "What's-in-the-box and assembly visuals",
    "Lifestyle context for indoor, household and outdoor lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Peak-season campaign and deal-event creative",
    "German on-image text where graphics carry information",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Comparison search",
  "Product page",
  "Offer comparison",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Delivered price against rival offers, not headline price",
      "Range architecture, core lines beside seasonal heroes",
      "Promotion depth planned around deal events"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives comparison grids",
      "Dimension and material clarity in German",
      "Stock and delivery times kept honest"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Merchant rating and German customer care",
      "Delivery promises into Germany kept",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal home ranges shoppers return for",
      "Accessory and consumable replenishment",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Merchant & VAT setup",
  "German catalogue ready",
  "Season launch",
  "Peak event",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "German Retail Calendar",
    "items": [
      "Spring home, summer outdoor, Black Friday and Christmas planned ahead",
      "Ranges built around seasonal demand",
      "Stock and delivery planning against peak order volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin after commission",
      "Markdown cadence by line, not blanket cuts",
      "Delivered-price monitoring across German channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Deal visibility scaled for event windows",
      "German imagery and title refresh ahead of peak",
      "New-line support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after commission, delivery and returns",
      "Offer win-rate quality from event buyers",
      "Learnings fed into the next peak plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Category fit, German catalogue quality, pricing, imagery, delivery into Germany and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "German keyword research, competitor offer analysis, plus a margin model with commission, delivery and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the German retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix German catalogue, attributes and imagery before spending on visibility."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Deal visibility and promotions timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent German channels."
  }
];

const fitRows = [
  {
    "goal": "Get approved and launch",
    "fit": "Merchant readiness — category-fit case, German catalogue and VAT file."
  },
  {
    "goal": "Fix offers that do not win",
    "fit": "German catalogue work plus delivered-price and delivery-time fixes."
  },
  {
    "goal": "Improve comparison discovery",
    "fit": "Check24 SEO plus attribute completeness and filter readiness."
  },
  {
    "goal": "Increase profitable sales",
    "fit": "Offer optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for Black Friday and Christmas."
  },
  {
    "goal": "Protect merchant ratings",
    "fit": "German customer care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Repricing cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across German channels",
    "fit": "Multi-channel strategy on one German catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Comparison Focus",
    "body": "Check24 shoppers compare offers line by line, and we build catalogue and pricing that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Approval",
    "body": "Acceptance and category fit sit with Check24; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "German Catalogue Discipline",
    "body": "Native-quality German product data treated as conversion work, not translation admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Delivery, messages and returns monitored weekly, because trust gates the comparison."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Black Friday and Christmas planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Offer win rate, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, delivery and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Check24 alongside other German channels, with catalogue and pricing kept in harmony."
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
    "name": "Hartfield Home Living",
    "sub": "Check24 — furniture & living",
    "img": "/images/fur-acquisition.webp",
    "alt": "Furnished living room with a sofa, armchairs and framed artwork",
    "gallery": "Hartfield German catalogue rebuild",
    "challenge": "Strong range behind machine-translated listings with missing dimensions, invisible in filters.",
    "services": "German catalogue, pricing and peak planning.",
    "strategy": "Rewrite the catalogue in German with full attributes and room-set imagery, then reprice to a margin floor ahead of Black Friday.",
    "result": "Filter visibility and peak sell-through up, with returns down on core lines.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Visibility"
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
    "name": "Brightpath Kitchen Co.",
    "sub": "Check24 — household & kitchen",
    "img": "/images/uk-case-kitchenary.webp",
    "alt": "Kitchen with red cookware on a hob and wooden shelving",
    "gallery": "Brightpath seasonal range edit",
    "challenge": "Slow variants tying up cash and spring home demand missed because the feed was never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level repricing cadence, seasonal ranges planned ahead, and bundle offers on aged stock.",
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
    "name": "Meadowbrook Outdoor",
    "sub": "Check24 — garden & outdoor",
    "img": "/images/dub-ind-home.webp",
    "alt": "Light sofa and coffee table beside garden-facing glass doors",
    "gallery": "Meadowbrook delivery fix",
    "challenge": "Sales only on deal events, with delivery times losing the comparison and hero lines out of stock in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Delivery-time improvement, peak availability planning, and promotion timing matched to the German calendar.",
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
    <div className="c24-card-head">
      <span className="c24-tile c24-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="c24-list-card">
      <div className="c24-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function Check24SellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero c24-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-scale-balanced">Check24 Seller Management</Pill>
              <h1>Check24 Seller Management for Brands Selling into Germany</h1>
              <p className="lead">Check24 is Germany's best-known comparison portal, and its shopping marketplace lets approved merchants sell directly to shoppers who arrived to compare — with the promoted merchant programme centred on home and living ranges. Product information is expected in German, delivered price and delivery time are compared line by line, and EU entity, VAT and delivery setup decide who can trade at all. We prepare brands for that bar and run the German catalogue week to week, peak season included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row c24-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Check24 audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="c24-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-ind-home.webp"
                  alt="Living room with a grey corner sofa, arc lamp and garden-facing windows"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="c24-hero-stats">
                {heroStats.map((s) => (
                  <div className="c24-hero-stat" key={s.label}>
                    <span className="c24-hero-stat-icon">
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
      <section className="section c24-page">
        <div className="container">
          <div className="c24-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Check24 seller challenges we solve</h2>
            <p className="lead">Check24 shoppers arrive in comparison mode: they have already decided to compare, so German product data, delivered price, delivery time and seller ratings decide the sale. Most stalled merchants have a data, language or margin problem long before demand is the issue.</p>
          </div>
          <div className="c24-prob-grid">
            {problems.map((pr) => (
              <article className="c24-prob-card" key={pr.title}>
                <span className="c24-tile c24-tile-orange c24-tile-lg">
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
      <section className="section section-soft c24-page">
        <div className="container">
          <div className="c24-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Check24 services</h2>
            <p className="lead">Eight services covering the whole German marketplace operation. Category fit, German catalogue quality and EU VAT and delivery setup gate everything else, so that is where the work starts.</p>
          </div>
          <div className="c24-services-grid">
            {services.map((sv) => (
              <article className="c24-service-card" key={sv.num}>
                <p className="c24-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="c24-closing">Selling into Germany on other channels too? See <Link href="/ebay-store-management/">eBay</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft c24-page">
        <div className="container">
          <div className="c24-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Feed accuracy and delivery performance into Germany are the two things that most often hold a merchant back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="c24-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Check24.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section c24-page">
        <div className="container">
          <div className="c24-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because comparison shoppers and Check24's own data standards both judge the listing before the shopper does — in German.</p>
          </div>
          <div className="c24-ops-grid">
            {catalogCards.map((c) => (
              <article className="c24-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="c24-closing">Most merchant feeds we audit are machine-translated titles with missing attributes. Rewriting them properly in German is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft c24-page">
        <div className="container">
          <div className="c24-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Check24 search &amp; organic visibility</h2>
            <p className="lead">Check24 discovery mixes comparison search, category browsing, filters and price-led sorting. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="c24-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  c24-page">
        <div className="container">
          <div className="c24-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Check24 advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Check24 centre on deal visibility and campaign placements where eligible, inside a comparison environment. Price competitiveness usually matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="c24-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft c24-page">
        <div className="container">
          <div className="c24-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the comparison table made visual. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="c24-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="c24-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="c24-bullets-card">
            <div className="c24-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="c24-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section c24-page c24-navy">
        <div className="container">
          <div className="c24-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Check24, delivered price, delivery time and rating do much of the selling.</p>
          </div>
          <div className="c24-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="c24-journey-item">
                <h4 className="c24-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right c24-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="c24-conv-grid">
            {conversionCards.map((c) => (
              <article className="c24-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list c24-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="c24-closing c24-closing-navy">Winning a comparison on price while losing money after commission and German delivery costs is the classic trap. Price to a margin floor, then compete on service.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  c24-page">
        <div className="container">
          <div className="c24-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance, cancellations and returns outcomes affect buyer trust and merchant standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section c24-page">
        <div className="container">
          <div className="c24-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The German retail calendar concentrates around spring home and garden, summer outdoor living, Black Friday and Christmas. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="c24-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="c24-timeline-item">
                <h4 className="c24-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right c24-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="c24-ops-grid">
            {campaignCards.map((c) => (
              <article className="c24-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="c24-closing">Peak moments are won on feed accuracy, stock and delivery preparation, not last-minute price cuts. Treating Black Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft c24-page">
        <div className="container">
          <div className="c24-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Check24 growth process</h2>
            <p className="lead">Six steps. Category fit, German catalogue quality and EU VAT and delivery setup sit at the front, because nothing else can start until the merchant is approved and products are shoppable.</p>
          </div>
          <div className="c24-steps-grid">
            {steps.map((st) => (
              <article className="c24-step-card" key={st.num}>
                <p className="c24-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="c24-closing">Promoting an English-language feed harder is the most common wasted effort on this platform. The German catalogue comes first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section c24-page">
        <div className="container">
          <div className="c24-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Check24 services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most merchants need two of these, not eight.</p>
          </div>
          <div className="c24-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`c24-compare-row${i % 2 === 1 ? " c24-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft c24-page">
        <div className="container">
          <div className="c24-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Check24</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="c24-why-grid">
            {whyUs.map((w) => (
              <article className="c24-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section c24-page">
        <div className="container">
          <div className="c24-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Check24 results &amp; case studies</h2>
            <p className="lead">Three home and living brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="c24-case-grid">
            {cases.map((c) => (
              <article className="c24-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="c24-case-sub">{c.sub}</p>
                <Image className="c24-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="c24-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="c24-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="c24-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="c24-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="c24-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="c24-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="c24-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row c24-case-btns">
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
      <section className="section c24-page">
        <div className="container">
          <div className="c24-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Check24 FAQs</h2>
            <p className="lead">Eight questions that come up in most Check24 conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section c24-page final-cta-blue c24-cta">
        <div className="container">
          <h2>Find out what your range could do on Check24</h2>
          <p className="lead">Book a Check24 audit. We will review category fit, German catalogue quality, pricing against commission, imagery, delivery into Germany and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row c24-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Check24 audit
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
