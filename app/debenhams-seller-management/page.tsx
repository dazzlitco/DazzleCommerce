import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Debenhams Seller Management Agency | UK Marketplace Growth",
  description: "Debenhams seller management for UK fashion, beauty and home brands: curated marketplace onboarding readiness, catalogue content, retail media, fulfilment and returns.",
  alternates: { canonical: "https://dazzlecommerce.com/debenhams-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/debenhams-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Debenhams Seller Management Agency | UK Marketplace Growth",
    description: "Debenhams seller management for UK fashion, beauty and home brands: curated marketplace onboarding readiness, catalogue content, retail media, fulfilment and returns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Debenhams Seller Management Agency | UK Marketplace Growth",
    description: "Debenhams seller management for UK fashion, beauty and home brands: curated marketplace onboarding readiness, catalogue content, retail media, fulfilment and returns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Debenhams?",
    "a": "No. Debenhams curates its marketplace and reviews each brand for category fit, content quality and service capability before onboarding onto its seller platform. We prepare the range case, catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Debenhams fees and terms work?",
    "a": "In general terms sellers pay commission on sales, with rates and any additional service or advertising costs agreed by category and arrangement rather than published as one flat rate. We model net margin per product on the actual terms offered before any range is committed."
  },
  {
    "q": "What categories fit Debenhams best?",
    "a": "Lines that match how UK shoppers already use Debenhams — women's, men's and kids' fashion, beauty and fragrance, footwear, home and garden among them — with a clear brand and price story. If your range does not fit the department architecture, we will tell you before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually content and comparison: thin size or shade detail, weak imagery, or price and delivery that lose against established brands. Department-store shoppers compare quickly, and listings that withhold detail get skipped — or returned."
  },
  {
    "q": "Who handles fulfilment, returns and customer care?",
    "a": "Marketplace sellers typically hold their own stock, ship orders and handle returns, to Debenhams' service standards. We coordinate dispatch, delivery performance, returns and customer care monitoring so promises made on the listing are kept."
  },
  {
    "q": "What compliance do we need ready?",
    "a": "Expect UK product safety and labelling requirements, EAN barcodes for product data, and for cosmetics a Cosmetic Product Safety Report plus SCPN notification. We map them for your range before applying rather than discovering gaps mid-process."
  },
  {
    "q": "Who owns the Debenhams account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Debenhams alongside eBay and our own store?",
    "a": "Yes. One catalogue and stock pool can serve several UK channels, with pricing and promotions planned so channels do not undercut each other. See our eBay and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-bag-shopping",
    "value": "Curated",
    "label": "Brand onboarding"
  },
  {
    "icon": "fa-solid fa-shirt",
    "value": "Seasonal",
    "label": "Fashion & beauty drops"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Full-price sell-through"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Ratings & service"
  }
];

const heroChecks = [
  "Honest model first: Debenhams reviews brands for category fit — we build the application, range plan and compliance file, and Debenhams decides who is accepted",
  "Catalogue written for department-store shoppers comparing fit, fabric, shade and price, with delivery and returns promises kept honest",
  "Pricing modelled after commission, fulfilment and fashion returns, so a busy sale season is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching Debenhams with a generic deck and no category-fit case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance gaps",
    "body": "Missing safety, labelling or cosmetics documentation stalling brand setup and listings."
  },
  {
    "icon": "fa-solid fa-barcode",
    "title": "Product data incomplete",
    "body": "Missing EANs, attributes or shade and size data keeping products out of filters."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below retail bar",
    "body": "Thin image sets beside rich department-store content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Fit detail missing",
    "body": "No size guidance or fabric detail, so shoppers guess — and return."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Sale dependence",
    "body": "Sales only in sale events because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Fulfilment promises broken",
    "body": "Dispatch and delivery times that do not match what the listing promised."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Season drops missed",
    "body": "Spring fashion or Christmas gifting arriving with no range, content or stock plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Fashion returns unplanned in pricing, turning a strong season into a loss."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Questions and issues answered late, denting ratings with shoppers used to retail service."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero sizes and shades out of stock in peak while slow variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow lines never marked down or re-presented, cash stuck in the wrong stock."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Debenhams Account Management",
    "href": "/ecommerce-management/",
    "body": "Brand application, range planning and the weekly trading rhythm once you are live."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, size and shade data, attributes and imagery completed to department-store standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Debenhams SEO & Discovery",
    "href": "/ecommerce-seo/",
    "body": "Keyword research for how UK shoppers search brands, products and occasions."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Retail Media & Promotions",
    "href": "/ecommerce-ppc/",
    "body": "Sponsored visibility where eligible and sale-event offers, modelled against net margin."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Season & Sale Management",
    "body": "Fashion drops, beauty events, Black Friday and January sale planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Editorial-grade imagery and content that holds its own beside established labels."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Fit clarity, shade guidance and availability that complete baskets."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "href": "/ecommerce-marketing/",
    "body": "Sell-through by line and season, plus a route across UK retail channels."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from UK shopper search behaviour",
      "Competitor range and price analysis in your department",
      "Category, safety and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key detail clear",
      "Size, fit, fabric, shade and ingredient detail in full",
      "Care, warranty and safety information stated plainly",
      "Copy written for shoppers comparing across UK retail"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, shade",
      "Department placement matched to Debenhams architecture",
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
    "Account management — brand application, range and presentation",
    "Catalogue maintenance, size and shade data and seasonal refreshes",
    "Pricing and competitor monitoring across UK retail"
  ],
  [
    "Customer service coordination within retail response standards",
    "Operational monitoring — dispatch, delivery performance and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Sale-event and promotion maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from UK shopper search behaviour",
    "Title optimization with product and occasion terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Department placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable UK retail ranges",
    "Seasonal content refreshed ahead of fashion and beauty events",
    "Competitor tracking across UK marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Sale-event offer construction by margin and stock position",
    "Retail-media placements where eligible, tested by department",
    "Bundle and gift-set pricing that lifts basket size"
  ],
  [
    "Campaign timing built around fashion drops, Black Friday and Christmas",
    "Editorial-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Channel-level budget split across Debenhams and other UK channels",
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
    "Pricing monitoring across UK retail competitors"
  ],
  [
    "Safety, labelling and cosmetics documentation maintenance",
    "Sale-event and season calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/bty-hero.webp",
    "alt": "Skincare tubes, bottles and jars arranged on white shelves",
    "title": "Beauty department presentation"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Patterned dresses and shirts on rails in a fashion studio",
    "title": "Fashion range imagery"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "White sofa and sculptural armchairs in a bright living room",
    "title": "Home & furniture imagery"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold bracelets displayed on stands in a jewellery shop",
    "title": "Jewellery & accessories"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products, a jade roller and fragrance laid out flat",
    "title": "Beauty flat-lay content"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Folded shirt, wallet, glasses and shoe laid out flat",
    "title": "Menswear & accessories"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home lifestyle imagery"
  },
  {
    "img": "/images/uk-land-peak.webp",
    "alt": "Festive shopping street with decorated historic storefronts at dusk",
    "title": "Christmas gifting season"
  }
];

const creativeLists: string[][] = [
  [
    "Editorial hero imagery, not just packshots",
    "Size, fit and shade guidance graphics that prevent returns",
    "Fabric, finish and what's-in-the-box detail visuals",
    "Lifestyle context for fashion, beauty and home lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Seasonal campaign and sale-event creative",
    "Brand presentation maintained to department-store standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search",
  "Product page",
  "Size & shade check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable UK department-store ranges",
      "Range architecture, core lines beside seasonal heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Fit, fabric and shade clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Delivery promises kept",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal drops shoppers return for",
      "Beauty replenishment and gift occasions",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Brand & compliance",
  "Catalogue ready",
  "Season launch",
  "Sale event",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "UK Retail Calendar",
    "items": [
      "Fashion drops, Black Friday, Christmas and January sale planned ahead",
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
      "Price monitoring across UK channels during events"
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
      "Net margin after commission, fulfilment and returns",
      "Sell-through quality from event buyers",
      "Learnings fed into the next season plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Brand-acceptance readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "UK keyword research, competitor range analysis, plus a margin model with commission and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the fashion, beauty and sale calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and fit detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Retail media and sale events timed to season, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more departments, or adjacent UK channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — category-fit case, catalogue and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — fit detail, imagery, titles and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Debenhams SEO plus department placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win the sale season",
    "fit": "Stock, content and deal planning for Black Friday and January sale."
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
    "goal": "Expand across UK retail",
    "fit": "Multi-channel strategy across Debenhams, eBay and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-bag-shopping",
    "title": "Department-Store Focus",
    "body": "Debenhams shoppers compare on brand, fit and price, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Debenhams; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Size, shade and product data treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Season Calendar Discipline",
    "body": "Fashion drops and Christmas planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Debenhams alongside eBay and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Lumière Beauty UK",
    "sub": "Debenhams — beauty & fragrance",
    "img": "/images/bty-acquisition.webp",
    "alt": "Hands holding an open powder compact with a mirror",
    "gallery": "Lumière shade-content rebuild",
    "challenge": "Strong product, thin content: no shade guidance and imagery that lost every grid comparison.",
    "services": "Catalogue, imagery and season planning.",
    "strategy": "Rebuild listings with full shade and ingredient detail and editorial imagery, then plan Christmas gifting stock a quarter out.",
    "result": "Conversion and gifting sell-through up, with returns down on core lines.",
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
    "name": "Hartfield Womenswear",
    "sub": "Debenhams — fashion",
    "img": "/images/fsh-conversion.webp",
    "alt": "Two shoppers looking at a phone together in a café",
    "gallery": "Hartfield seasonal range edit",
    "challenge": "Slow variants tying up cash and spring drops missed because ranges were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence, seasonal ranges planned ahead, and bundle offers on aged stock.",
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
    "name": "Brightpath Home Living",
    "sub": "Debenhams — home & furniture",
    "img": "/images/fur-acquisition.webp",
    "alt": "Furnished living room with a sofa, armchairs and framed artwork",
    "gallery": "Brightpath sale-event creative",
    "challenge": "Sales only in sale events, with accessories unattached and hero lines out of stock in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Accessory attachment, peak availability planning, and promotion timing matched to the retail calendar.",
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
    <div className="deb-card-head">
      <span className="deb-tile deb-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="deb-list-card">
      <div className="deb-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function DebenhamsSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero deb-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-bag-shopping">Debenhams Seller Management</Pill>
              <h1>Debenhams Seller Management for UK Fashion, Beauty &amp; Home Brands</h1>
              <p className="lead">Debenhams today is a digital-first online department store and marketplace — a heritage British name relaunched online, with third-party brands reviewed and onboarded rather than simply self-registered. Fashion, beauty, fragrance and home shoppers compare you beside established labels, so range fit, catalogue quality and service standards decide who trades and who sells. We prepare brands for that bar and run the range like a department-store concession, sale season included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row deb-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Debenhams audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="deb-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Clothing rails with colourful garments inside a fashion studio"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="deb-hero-stats">
                {heroStats.map((s) => (
                  <div className="deb-hero-stat" key={s.label}>
                    <span className="deb-hero-stat-icon">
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
      <section className="section deb-page">
        <div className="container">
          <div className="deb-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Debenhams seller challenges we solve</h2>
            <p className="lead">Debenhams is a curated online department store: brands are reviewed for fit before they trade, then judged beside established fashion, beauty and home names. Most stalled applicants have a range, content or service problem long before price is the issue.</p>
          </div>
          <div className="deb-prob-grid">
            {problems.map((pr) => (
              <article className="deb-prob-card" key={pr.title}>
                <span className="deb-tile deb-tile-orange deb-tile-lg">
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
      <section className="section section-soft deb-page">
        <div className="container">
          <div className="deb-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Debenhams services</h2>
            <p className="lead">Eight services covering the whole department-store operation. Brand acceptance, catalogue quality and returns handling gate everything else, so that is where the work starts.</p>
          </div>
          <div className="deb-services-grid">
            {services.map((sv) => (
              <article className="deb-service-card" key={sv.num}>
                <p className="deb-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="deb-closing">Selling in UK fashion and beauty elsewhere too? See <Link href="/ebay-store-management/">eBay</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft deb-page">
        <div className="container">
          <div className="deb-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Seasonal range timing and service speed are the two things that most often hold a brand back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="deb-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Debenhams.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section deb-page">
        <div className="container">
          <div className="deb-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and department-store comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="deb-ops-grid">
            {catalogCards.map((c) => (
              <article className="deb-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="deb-closing">Most fashion listings we audit are missing the size, fabric and fit detail shoppers need. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft deb-page">
        <div className="container">
          <div className="deb-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Debenhams search &amp; organic visibility</h2>
            <p className="lead">Debenhams discovery mixes site search, department browsing, brand pages and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="deb-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  deb-page">
        <div className="container">
          <div className="deb-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Debenhams advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Debenhams centre on retail-media placements where eligible, sale events and seasonal campaigns. Timing them to the fashion and beauty calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="deb-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft deb-page">
        <div className="container">
          <div className="deb-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the shop window in department-store comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="deb-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="deb-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="deb-bullets-card">
            <div className="deb-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="deb-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section deb-page deb-navy">
        <div className="container">
          <div className="deb-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Debenhams, imagery, fit clarity and delivery promise do much of the selling.</p>
          </div>
          <div className="deb-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="deb-journey-item">
                <h4 className="deb-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right deb-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="deb-conv-grid">
            {conversionCards.map((c) => (
              <article className="deb-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list deb-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="deb-closing deb-closing-navy">A brand that only trades in the sale quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  deb-page">
        <div className="container">
          <div className="deb-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns outcomes affect buyer trust and brand standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section deb-page">
        <div className="container">
          <div className="deb-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Debenhams calendar concentrates around spring fashion drops, summer beauty, Black Friday, Christmas gifting and January sale. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="deb-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="deb-timeline-item">
                <h4 className="deb-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right deb-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="deb-ops-grid">
            {campaignCards.map((c) => (
              <article className="deb-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="deb-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Black Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft deb-page">
        <div className="container">
          <div className="deb-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Debenhams growth process</h2>
            <p className="lead">Six steps. Brand acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="deb-steps-grid">
            {steps.map((st) => (
              <article className="deb-step-card" key={st.num}>
                <p className="deb-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="deb-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section deb-page">
        <div className="container">
          <div className="deb-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Debenhams services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="deb-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`deb-compare-row${i % 2 === 1 ? " deb-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft deb-page">
        <div className="container">
          <div className="deb-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Debenhams</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="deb-why-grid">
            {whyUs.map((w) => (
              <article className="deb-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section deb-page">
        <div className="container">
          <div className="deb-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Debenhams results &amp; case studies</h2>
            <p className="lead">Three UK brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="deb-case-grid">
            {cases.map((c) => (
              <article className="deb-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="deb-case-sub">{c.sub}</p>
                <Image className="deb-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="deb-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="deb-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="deb-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="deb-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="deb-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="deb-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="deb-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row deb-case-btns">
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
      <section className="section deb-page">
        <div className="container">
          <div className="deb-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Debenhams FAQs</h2>
            <p className="lead">Eight questions that come up in most Debenhams conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section deb-page final-cta-blue deb-cta">
        <div className="container">
          <h2>Find out what your brand could do on Debenhams</h2>
          <p className="lead">Book a Debenhams audit. We will review brand-acceptance readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row deb-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Debenhams audit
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
