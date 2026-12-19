import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Superdrug Seller Management Agency | UK Beauty Marketplace",
  description: "Superdrug Marketplace seller management for UK health and beauty brands: curated onboarding readiness, cosmetics compliance, catalogue content, fulfilment and returns.",
  alternates: { canonical: "https://dazzlecommerce.com/superdrug-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/superdrug-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Superdrug Seller Management Agency | UK Beauty Marketplace",
    description: "Superdrug Marketplace seller management for UK health and beauty brands: curated onboarding readiness, cosmetics compliance, catalogue content, fulfilment and returns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Superdrug Seller Management Agency | UK Beauty Marketplace",
    description: "Superdrug Marketplace seller management for UK health and beauty brands: curated onboarding readiness, cosmetics compliance, catalogue content, fulfilment and returns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Superdrug Marketplace?",
    "a": "No. Superdrug reviews and onboards each brand for category fit, content quality and service capability before it can sell. We prepare the range case, catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Superdrug fees and terms work?",
    "a": "In general terms the model is commission on sales plus a fixed monthly fee, with exact rates agreed with the marketplace team rather than published as one flat rate. We model net margin per product on the actual terms offered before any range is committed."
  },
  {
    "q": "What categories fit Superdrug best?",
    "a": "Lines that match how UK shoppers already use Superdrug — skincare, haircare, makeup, fragrance, health, wellbeing and baby among them, with newer adjacent categories added selectively. If your range does not fit the health and beauty architecture, we will tell you before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually content and comparison: missing shade or ingredient detail, weak imagery, or price and delivery that lose against established brands. Beauty shoppers compare quickly, and listings that withhold detail get skipped — or returned unopened."
  },
  {
    "q": "Who handles fulfilment, returns and customer care?",
    "a": "Marketplace sellers hold their own stock, ship directly to customers and handle returns — marketplace items do not simply come back through stores. We coordinate dispatch, delivery performance, returns and care monitoring so promises on the listing are kept."
  },
  {
    "q": "What compliance do we need ready?",
    "a": "For cosmetics, a Cosmetic Product Safety Report and SCPN notification are UK legal requirements in any channel, alongside labelling, ingredient and claims discipline. We map them for your range before applying rather than discovering gaps mid-process."
  },
  {
    "q": "Who owns the Superdrug account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Superdrug alongside eBay and our own store?",
    "a": "Yes. One catalogue and stock pool can serve several UK channels, with pricing and promotions planned so channels do not undercut each other. See our eBay and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-star",
    "value": "Curated",
    "label": "Brand onboarding"
  },
  {
    "icon": "fa-solid fa-pump-soap",
    "value": "Beauty-first",
    "label": "Health & wellbeing range"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Full-price sell-through"
  },
  {
    "icon": "fa-solid fa-rotate",
    "value": "Steadier",
    "label": "Repeat & replenishment"
  }
];

const heroChecks = [
  "Honest model first: Superdrug reviews brands for category fit — we build the application, range plan and cosmetics compliance file, and Superdrug decides who is accepted",
  "Catalogue written for beauty shoppers comparing shade, ingredients and price, with delivery and returns promises kept honest",
  "Pricing modelled after commission, monthly fees, fulfilment and returns, so a busy gifting season is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching Superdrug with a generic deck and no category-fit case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Cosmetics compliance gaps",
    "body": "Missing safety reports, notifications or labelling detail stalling brand setup."
  },
  {
    "icon": "fa-solid fa-palette",
    "title": "Shade data incomplete",
    "body": "Missing shade, size or variant data keeping products out of filters."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below retail bar",
    "body": "Thin image sets beside rich beauty content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-flask",
    "title": "Ingredient detail missing",
    "body": "No ingredients, usage or suitability detail, so shoppers guess — or buy a rival."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Offer dependence",
    "body": "Sales only on promotion because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Fulfilment promises broken",
    "body": "Dispatch and delivery times that do not match what the listing promised."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Season moments missed",
    "body": "Suncare, gifting or January wellbeing arriving with no range or stock plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Returns unplanned in pricing, turning a strong season into a loss."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Shade and usage questions answered late, denting ratings with beauty shoppers."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero shades out of stock in peak while slow variants tie up the warehouse."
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
    "title": "Superdrug Account Management",
    "href": "/ecommerce-management/",
    "body": "Brand application, range planning and the weekly trading rhythm once you are live."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, shade and ingredient data, attributes and imagery completed to retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Superdrug SEO & Discovery",
    "href": "/ecommerce-seo/",
    "body": "Keyword research for how UK shoppers search brands, concerns and ingredients."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "href": "/ecommerce-ppc/",
    "body": "Seasonal offers and sponsored visibility where eligible, modelled against net margin."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Season & Gifting Management",
    "body": "Suncare, Black Friday, Christmas gifting and January wellbeing planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Shelf-ready imagery, swatches and content that holds its own beside established labels."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Shade clarity, routine building and availability that complete baskets."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "href": "/ecommerce-marketing/",
    "body": "Sell-through by line and season, plus a route across UK beauty channels."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from UK beauty-shopper search behaviour",
      "Competitor range and price analysis in your category",
      "Category, cosmetics and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key benefit clear",
      "Shade, size, ingredients and usage detail in full",
      "Suitability, warnings and safety information stated plainly",
      "Copy written for shoppers comparing across UK beauty retail"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — shade, size, scent",
      "Category placement matched to Superdrug architecture",
      "Imagery and swatch standards for retail comparison",
      "Seasonal range architecture, core versus promotional lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, shade and price band",
      "Returns-reason analysis feeding listing fixes",
      "Slow line markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — brand application, range and presentation",
    "Catalogue maintenance, shade data and seasonal refreshes",
    "Pricing and competitor monitoring across UK beauty retail"
  ],
  [
    "Customer service coordination within retail response standards",
    "Operational monitoring — dispatch, delivery performance and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Offer and promotion maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from UK beauty-shopper search behaviour",
    "Title optimization with product, concern and ingredient terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery and swatch quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable UK beauty ranges",
    "Seasonal content refreshed ahead of beauty events",
    "Competitor tracking across UK marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Routine and gift-set bundles that lift basket size"
  ],
  [
    "Campaign timing built around suncare, Black Friday and Christmas",
    "Shelf-ready creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Channel-level budget split across Superdrug and other UK channels",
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
    "Stock and sell-through monitoring by shade and season",
    "Pricing monitoring across UK beauty competitors"
  ],
  [
    "Cosmetics documentation, labelling and claims maintenance",
    "Seasonal beauty calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products, a jade roller and fragrance laid out flat",
    "title": "Skincare flat-lay content"
  },
  {
    "img": "/images/bty-acquisition.webp",
    "alt": "Hands holding an open powder compact with a mirror",
    "title": "Makeup shade presentation"
  },
  {
    "img": "/images/bty-socialproof.webp",
    "alt": "A makeup application filmed through a ring light",
    "title": "Creator-led beauty content"
  },
  {
    "img": "/images/hlt-hero.webp",
    "alt": "White and amber supplement bottles lined up on a shelf",
    "title": "Health & wellbeing lines"
  },
  {
    "img": "/images/uk-ind-health.webp",
    "alt": "Supplement bottles lined up on a shelf against a green wall",
    "title": "Vitamins & supplements"
  },
  {
    "img": "/images/ebay-case-grooming.webp",
    "alt": "Amber dropper bottle and balm tin on a dark surface",
    "title": "Grooming & self-care"
  },
  {
    "img": "/images/hlt-subscription.webp",
    "alt": "Fruit bowl, coffee, honey and avocado on a breakfast table",
    "title": "Wellbeing & nutrition"
  },
  {
    "img": "/images/bty-conversion.webp",
    "alt": "Skincare tube, dropper bottle and jade roller laid out flat",
    "title": "Routine-building content"
  }
];

const creativeLists: string[][] = [
  [
    "Shelf-ready hero imagery, not just packshots",
    "Shade swatches and texture graphics that prevent returns",
    "Ingredient, usage and routine visuals",
    "Lifestyle context for beauty and wellbeing lines"
  ],
  [
    "Colour-accurate swatches across every shade",
    "Seasonal campaign and gifting creative",
    "Brand presentation maintained to retail standard",
    "Short product clips for application-led lines"
  ]
];

const journeyLabels = [
  "Search",
  "Product page",
  "Shade check",
  "Replenishment"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable UK beauty ranges",
      "Range architecture, core lines beside seasonal heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery and swatches that survive grid comparison",
      "Shade, ingredient and usage clarity",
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
      "Replenishment cycles shoppers return on",
      "Routine and gift-set building",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Brand & compliance",
  "Catalogue ready",
  "Season launch",
  "Gifting peak",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "UK Beauty Calendar",
    "items": [
      "Suncare, Black Friday, Christmas gifting and January wellbeing planned ahead",
      "Ranges built around seasonal demand",
      "Stock and fulfilment planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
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
      "Net margin after commission, fees and returns",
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
    "body": "Brand-acceptance readiness, cosmetics compliance, catalogue quality, pricing, imagery, fulfilment and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "UK keyword research, competitor range analysis, plus a margin model with commission, fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the beauty and gifting calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and shade detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Offers and visibility timed to season, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent UK channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — category-fit case, catalogue and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — shade detail, imagery, titles and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Superdrug SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win gifting season",
    "fit": "Stock, content and offer planning for Black Friday and Christmas."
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
    "goal": "Expand across UK beauty retail",
    "fit": "Multi-channel strategy across Superdrug, eBay and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-star",
    "title": "Beauty Retail Focus",
    "body": "Superdrug shoppers compare on shade, ingredients and price, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Superdrug; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-flask",
    "title": "Compliance Discipline",
    "body": "Cosmetics documentation and claims treated as launch work, not admin."
  },
  {
    "icon": "fa-solid fa-heart",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Season Calendar Discipline",
    "body": "Suncare and Christmas planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, fees and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Superdrug alongside eBay and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Lumière Skincare UK",
    "sub": "Superdrug — skincare",
    "img": "/images/can-ind-health.webp",
    "alt": "Orange and white supplement bottles lined up on a wooden shelf",
    "gallery": "Lumière routine-content rebuild",
    "challenge": "Strong product, thin content: no ingredient or routine guidance and imagery that lost every grid comparison.",
    "services": "Catalogue, imagery and season planning.",
    "strategy": "Rebuild listings with full ingredient and usage detail and shelf-ready imagery, then plan gifting stock a quarter out.",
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
    "name": "Hartfield Wellbeing",
    "sub": "Superdrug — vitamins & health",
    "img": "/images/usa-ind-health.webp",
    "alt": "Amber and white bottles lined up on a wooden shelf by a window",
    "gallery": "Hartfield replenishment edit",
    "challenge": "Slow variants tying up cash and January wellbeing demand missed because ranges were never ready.",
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
    "name": "Brightpath Beauty Co.",
    "sub": "Superdrug — makeup & gifting",
    "img": "/images/uk-case-nutriblend.webp",
    "alt": "A customer paying by phone at a bright retail counter",
    "gallery": "Brightpath gifting creative",
    "challenge": "Sales only on offer, with gift sets unattached and hero shades out of stock in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Gift-set attachment, peak availability planning, and promotion timing matched to the beauty calendar.",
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
    <div className="spd-card-head">
      <span className="spd-tile spd-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="spd-list-card">
      <div className="spd-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SuperdrugSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero spd-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-star">Superdrug Seller Management</Pill>
              <h1>Superdrug Seller Management for UK Health &amp; Beauty Brands</h1>
              <p className="lead">Superdrug Marketplace puts selected third-party brands on superdrug.com alongside the retailer's own health and beauty range — the first marketplace from a UK high-street health and beauty retailer, and still a reviewed, curated route in rather than open self-registration. Shoppers compare shade, ingredients, price and delivery beside familiar names, so brand fit, cosmetics compliance and catalogue quality decide who trades and who sells. We prepare brands for that bar and run the range like a beauty concession, gifting season included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row spd-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Superdrug audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="spd-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/uk-ind-beauty.webp"
                  alt="Skincare bottles and jars arranged on white bathroom shelves"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="spd-hero-stats">
                {heroStats.map((s) => (
                  <div className="spd-hero-stat" key={s.label}>
                    <span className="spd-hero-stat-icon">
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
      <section className="section spd-page">
        <div className="container">
          <div className="spd-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Superdrug seller challenges we solve</h2>
            <p className="lead">Superdrug Marketplace is a curated health and beauty channel inside a high-street retailer's website: brands are reviewed before they trade, then judged beside Superdrug's own range on shade, ingredients, price and delivery.</p>
          </div>
          <div className="spd-prob-grid">
            {problems.map((pr) => (
              <article className="spd-prob-card" key={pr.title}>
                <span className="spd-tile spd-tile-orange spd-tile-lg">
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
      <section className="section section-soft spd-page">
        <div className="container">
          <div className="spd-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Superdrug services</h2>
            <p className="lead">Eight services covering the whole health and beauty operation. Brand acceptance, cosmetics compliance and catalogue quality gate everything else, so that is where the work starts.</p>
          </div>
          <div className="spd-services-grid">
            {services.map((sv) => (
              <article className="spd-service-card" key={sv.num}>
                <p className="spd-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="spd-closing">Selling beauty and wellbeing elsewhere too? See <Link href="/ebay-store-management/">eBay</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft spd-page">
        <div className="container">
          <div className="spd-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Shade and variant availability and service speed are the two things that most often hold a brand back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="spd-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Superdrug.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section spd-page">
        <div className="container">
          <div className="spd-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance, cosmetics compliance and shade-led comparison all judge the listing before the shopper does.</p>
          </div>
          <div className="spd-ops-grid">
            {catalogCards.map((c) => (
              <article className="spd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="spd-closing">Most beauty listings we audit are missing the shade, ingredient and usage detail shoppers need. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft spd-page">
        <div className="container">
          <div className="spd-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Superdrug search &amp; organic visibility</h2>
            <p className="lead">Superdrug discovery mixes site search, category browsing, brand pages and seasonal beauty campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="spd-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  spd-page">
        <div className="container">
          <div className="spd-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Superdrug advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Superdrug centre on seasonal beauty events, offers and sponsored visibility where eligible. Timing them to the beauty calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="spd-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft spd-page">
        <div className="container">
          <div className="spd-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the shelf edge in beauty comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="spd-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="spd-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="spd-bullets-card">
            <div className="spd-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="spd-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section spd-page spd-navy">
        <div className="container">
          <div className="spd-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Superdrug, shade clarity, ingredient transparency and delivery promise do much of the selling.</p>
          </div>
          <div className="spd-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="spd-journey-item">
                <h4 className="spd-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right spd-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="spd-conv-grid">
            {conversionCards.map((c) => (
              <article className="spd-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list spd-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="spd-closing spd-closing-navy">A brand that only trades on offer quietly trains shoppers to wait for the next promotion. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  spd-page">
        <div className="container">
          <div className="spd-head">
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
      <section className="section spd-page">
        <div className="container">
          <div className="spd-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The beauty calendar concentrates around spring skincare, summer suncare, Black Friday, Christmas gifting and January wellbeing. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="spd-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="spd-timeline-item">
                <h4 className="spd-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right spd-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="spd-ops-grid">
            {campaignCards.map((c) => (
              <article className="spd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="spd-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Black Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft spd-page">
        <div className="container">
          <div className="spd-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Superdrug growth process</h2>
            <p className="lead">Six steps. Brand acceptance, cosmetics compliance and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="spd-steps-grid">
            {steps.map((st) => (
              <article className="spd-step-card" key={st.num}>
                <p className="spd-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="spd-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section spd-page">
        <div className="container">
          <div className="spd-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Superdrug services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="spd-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`spd-compare-row${i % 2 === 1 ? " spd-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft spd-page">
        <div className="container">
          <div className="spd-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Superdrug</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="spd-why-grid">
            {whyUs.map((w) => (
              <article className="spd-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section spd-page">
        <div className="container">
          <div className="spd-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Superdrug results &amp; case studies</h2>
            <p className="lead">Three UK health and beauty brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="spd-case-grid">
            {cases.map((c) => (
              <article className="spd-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="spd-case-sub">{c.sub}</p>
                <Image className="spd-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="spd-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="spd-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="spd-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="spd-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="spd-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="spd-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="spd-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row spd-case-btns">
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
      <section className="section spd-page">
        <div className="container">
          <div className="spd-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Superdrug FAQs</h2>
            <p className="lead">Eight questions that come up in most Superdrug conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section spd-page final-cta-blue spd-cta">
        <div className="container">
          <h2>Find out what your brand could do on Superdrug</h2>
          <p className="lead">Book a Superdrug audit. We will review brand-acceptance readiness, cosmetics compliance, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row spd-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Superdrug audit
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
