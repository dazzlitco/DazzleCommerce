import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Lamoda Seller Management Agency | Fashion Marketplace Growth in Russia & the CIS",
  description: "Lamoda seller management for fashion and beauty brands: curated onboarding readiness, Russian-language catalogue content, sizing and fit clarity, seasonal campaigns and returns control across Russia and the CIS.",
  alternates: { canonical: "https://dazzlecommerce.com/lamoda-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/lamoda-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Lamoda Seller Management Agency | Fashion Marketplace Growth in Russia & the CIS",
    description: "Lamoda seller management for fashion and beauty brands: curated onboarding readiness, Russian-language catalogue content, sizing and fit clarity, seasonal campaigns and returns control across Russia and the CIS.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lamoda Seller Management Agency | Fashion Marketplace Growth in Russia & the CIS",
    description: "Lamoda seller management for fashion and beauty brands: curated onboarding readiness, Russian-language catalogue content, sizing and fit clarity, seasonal campaigns and returns control across Russia and the CIS.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Lamoda?",
    "a": "No. Lamoda is a curated fashion platform, and brand acceptance, category access and assortment fit sit with Lamoda. You will generally need a workable legal entity, tax and payment setup for the markets served, plus compliant product documentation. We prepare the brand case, catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Lamoda fees and terms work?",
    "a": "Terms depend on the model and category — commission, delivery, try-on and returns handling costs vary by agreement and product type. We model net margin per style on the actual terms offered before any range is committed, rather than quoting generic rates."
  },
  {
    "q": "What categories fit Lamoda best?",
    "a": "Clothing, footwear, accessories and beauty lines that match a premium, brand-led fashion assortment, with a clear size, fabric and price story. If your range reads as undifferentiated marketplace basics, we will tell you before you spend on onboarding."
  },
  {
    "q": "Do listings need to be in Russian?",
    "a": "Yes, in practice. Shoppers search, filter and read size guidance in Russian, and machine-translated copy loses both ranking and trust. We write titles, attributes and fit guidance natively, and adapt them per market where the platform operates."
  },
  {
    "q": "What compliance do we need ready?",
    "a": "Expect EAC conformity and labelling requirements for the Eurasian market, fibre-content and care labelling in Russian, and category-specific rules for cosmetics, footwear and childrenswear to be evidenced during onboarding. We map them for your range before applying rather than discovering gaps mid-process."
  },
  {
    "q": "How do sanctions, payments and shipping affect selling?",
    "a": "They can be decisive. Banking, payment settlement, cross-border shipping and brand-authorisation restrictions change, and some routes that worked before no longer do. We check entity, payment and logistics feasibility for your situation first, and we will say plainly if a compliant route is not currently workable."
  },
  {
    "q": "Why are our products visible but returning at a high rate?",
    "a": "Usually fit and expectation: unclear size conversion, fabric that photographs richer than it feels, or colour that shifts on screen. Lamoda shoppers can return easily, so listings that withhold detail get sent back."
  },
  {
    "q": "Who owns the Lamoda account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shirt",
    "value": "Curated",
    "label": "Brand onboarding"
  },
  {
    "icon": "fa-solid fa-ruler",
    "value": "Clearer",
    "label": "Size & fit guidance"
  },
  {
    "icon": "fa-solid fa-arrow-rotate-left",
    "value": "Lower",
    "label": "Avoidable returns"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Ratings & reviews"
  }
];

const heroChecks = [
  "Honest model first: Lamoda onboarding is curated and entity, tax, payment and shipping routes into Russia and the CIS must be workable under current sanctions and banking restrictions — we test that before promising a launch, and acceptance is never guaranteed",
  "Russian-language listings written for how shoppers search by category, brand, size and occasion, with fit, fabric and care detail that prevents returns",
  "Pricing modelled after commission, delivery, try-on and returns costs, so a strong season is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching Lamoda with a generic deck and no assortment-fit case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance gaps",
    "body": "Missing EAC, labelling or product-data detail stalling brand setup and listings."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Listings not in Russian",
    "body": "Translated titles shoppers cannot search, and size guidance nobody trusts."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Sizing confusion",
    "body": "International size charts pasted in without conversion, driving avoidable returns."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below premium bar",
    "body": "Thin image sets beside editorial-grade content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Sale dependence",
    "body": "Sales only on discount events because full-price listings never earned desirability."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Dispatch and delivery times that do not match what the listing promised."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Season missed",
    "body": "New collection arriving after the seasonal edit it was meant to join."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Try-on and fit returns unplanned in pricing, turning a strong season into a loss."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Fit and delivery questions answered late, denting ratings with fashion shoppers."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Broken size runs",
    "body": "Core sizes out of stock in season while fringe sizes tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow styles never marked down or re-presented, cash stuck in last season's stock."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Lamoda Account Management",
    "body": "Onboarding case, assortment planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Russian titles, attributes, size guidance and imagery completed to premium standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Lamoda SEO & Discovery",
    "body": "Keyword research for how shoppers search category, brand, size and occasion in Russian.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Seasonal sales and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Season & Collection Management",
    "body": "Spring, autumn, sale periods and New Year gifting planned with size runs ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Editorial-grade imagery and fit content that holds its own beside established labels.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Fit confidence, complete-the-look merchandising and availability that finish baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by style and size, plus a route across CIS fashion channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Russian shopper search behaviour",
      "Competitor assortment and price analysis in your category",
      "Category, EAC and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Russian titles with brand, category and key detail clear",
      "Size conversion, fit notes, fabric and care stated plainly",
      "Model measurements and styling context where relevant",
      "Copy written for shoppers comparing premium labels"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, fit",
      "Category placement matched to Lamoda assortment architecture",
      "Imagery and content standards for editorial comparison",
      "Seasonal range architecture, core versus fashion lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by style, size and price band",
      "Returns-reason analysis feeding listing and sizing fixes",
      "Slow style markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, brand and assortment presentation",
    "Catalogue maintenance, size data and seasonal refreshes included",
    "Pricing and competitor monitoring across CIS fashion retail"
  ],
  [
    "Customer service coordination in Russian within platform standards",
    "Operational monitoring — dispatch, delivery performance and ratings",
    "Returns handling and root-cause tracking by style and size"
  ],
  [
    "Promotion and seasonal sale maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Russian shopper search behaviour",
    "Title optimization with category and occasion terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category and brand placement done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable premium ranges",
    "Seasonal content refreshed ahead of collection drops",
    "Competitor tracking across CIS fashion platforms"
  ]
];

const paidLists: string[][] = [
  [
    "Seasonal sale offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Complete-the-look bundles that lift basket value"
  ],
  [
    "Campaign timing built around collection drops and sale periods",
    "Editorial-grade creative and Russian copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Channel-level budget split across Lamoda and other CIS channels",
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
    "Returns tracking with cause analysis by style and size",
    "Stock and sell-through monitoring by size run and season",
    "Pricing monitoring across CIS fashion competitors"
  ],
  [
    "EAC, labelling and product-data maintenance",
    "Seasonal sale and collection calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of a folded shirt, wallet, glasses, watch and shoe",
    "title": "Accessories flat lays"
  },
  {
    "img": "/images/ecommerce-creative-content-aurelia-studio.webp",
    "alt": "Model in striped trousers and a white top against a teal wall",
    "title": "Editorial fashion imagery"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tubes, jars and a perfume bottle laid out on striped fabric",
    "title": "Beauty assortment"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold bracelets displayed on stands in a jewellery store",
    "title": "Jewellery presentation"
  },
  {
    "img": "/images/dub-ind-fashion.webp",
    "alt": "Rails of orange and red dresses in a clothing boutique",
    "title": "Seasonal collection edit"
  },
  {
    "img": "/images/uk-ind-beauty.webp",
    "alt": "Skincare bottles and jars arranged on white bathroom shelves",
    "title": "Beauty shelf presentation"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded shirts packed inside an open cardboard box",
    "title": "Returns-ready packing"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Fast home delivery"
  }
];

const creativeLists: string[][] = [
  [
    "Editorial hero imagery, not just packshots",
    "Fit, drape and fabric close-ups that prevent returns",
    "Size and model-measurement graphics in Russian",
    "Lifestyle context for occasion-led lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Seasonal campaign and sale-event creative",
    "Brand presentation maintained to premium standard",
    "Short styling clips for fashion-led lines"
  ]
];

const journeyLabels = [
  "Search",
  "Product page",
  "Size & fit check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable premium fashion ranges",
      "Range architecture, core lines beside fashion heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Size, fit and fabric clarity in Russian",
      "Size-run availability kept honest in season"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive Russian-language care",
      "Delivery and returns promises kept",
      "EAC and labelling information stated before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal drops shoppers return for",
      "Complete-the-look replenishment",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Collection launch",
  "Sale event",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Fashion Calendar",
    "items": [
      "Spring, autumn, sale periods and New Year planned ahead",
      "Ranges built around seasonal demand and climate",
      "Stock and size-run planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Sale construction with modelled net margin",
      "Markdown cadence by style, not blanket cuts",
      "Price monitoring across CIS channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for collection and sale windows",
      "Imagery and title refresh ahead of season",
      "New-line support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Net margin after commission, delivery and returns",
      "Sell-through quality from sale buyers",
      "Learnings fed into the next collection plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, entity and payment feasibility, assortment fit, catalogue quality, sizing, pricing, imagery and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Russian keyword research, competitor assortment analysis, plus a margin model with commission and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the fashion calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and size guidance before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal sales and visibility timed to collection drops, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent CIS channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — brand case, catalogue, EAC and compliance file, entity and payment route checked."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — Russian copy, sizing, imagery, titles and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Lamoda SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win the season",
    "fit": "Size-run, content and sale planning for collection drops and sale periods."
  },
  {
    "goal": "Protect ratings",
    "fit": "Russian-language care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear slow styles",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across the CIS",
    "fit": "Multi-channel strategy across Lamoda, Avito and VK Market on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-shirt",
    "title": "Fashion-First Focus",
    "body": "Lamoda shoppers compare on fit, fabric and brand, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Lamoda; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Native Russian Copy",
    "body": "Listings written for Russian search and sizing habits, not machine-translated."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Fit Discipline",
    "body": "Size data treated as conversion and returns work, not admin."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Season Calendar Discipline",
    "body": "Collection drops and sale periods planned well ahead rather than reactively."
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
    "body": "Lamoda alongside Avito and VK Market, with catalogue and pricing kept in harmony."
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
    "name": "Velora Atelier",
    "sub": "Lamoda — womenswear",
    "img": "/images/fsh-conversion.webp",
    "alt": "Two women looking at a phone and payment card at a cafe table",
    "gallery": "Velora sizing rebuild",
    "challenge": "Strong designs, thin content: no Russian size guidance and imagery that lost every grid comparison.",
    "services": "Catalogue, imagery and season planning.",
    "strategy": "Rebuild listings with native Russian copy, fit notes and editorial imagery, then plan the autumn size run a season out.",
    "result": "Conversion and in-season sell-through up, with fit returns down on core styles.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Fit returns"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Nordhaus Beauty",
    "sub": "Lamoda — skincare & beauty",
    "img": "/images/bty-acquisition.webp",
    "alt": "Hands holding an open powder compact with a mirror",
    "gallery": "Nordhaus beauty edit",
    "challenge": "Slow variants tying up cash and gifting moments missed because sets were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence, gifting sets planned ahead, and bundle offers on aged stock.",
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
    "name": "Aurelia Accessories",
    "sub": "Lamoda — jewellery & accessories",
    "img": "/images/jwl-acquisition.webp",
    "alt": "A necklace on a black display bust beside a perfume bottle",
    "gallery": "Aurelia sale-event creative",
    "challenge": "Sales only on sale events, with matching pieces unattached and hero lines out of stock in season.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Complete-the-look attachment, seasonal availability planning, and promotion timing matched to the fashion calendar.",
    "result": "Steadier full-price sales and larger baskets through the season.",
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
        "label": "In-season availability"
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
    <div className="lmd-card-head">
      <span className="lmd-tile lmd-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="lmd-list-card">
      <div className="lmd-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function LamodaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero lmd-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-shirt">Lamoda Seller Management</Pill>
              <h1>Lamoda Seller Management for Fashion Brands in Russia & the CIS</h1>
              <p className="lead">Lamoda is where fashion-conscious shoppers in Russia and neighbouring CIS markets go for clothing, footwear, accessories and beauty with a premium feel — a curated platform, not an open bazaar. Brand acceptance, assortment fit and presentation standards decide who trades, and size-and-fit clarity decides who keeps the sale after delivery. We prepare labels for that bar and run the catalogue like a fashion concession, season by season.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row lmd-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Lamoda audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lmd-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Rails of colourful clothing inside a fashion boutique with a mezzanine staircase"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="lmd-hero-stats">
                {heroStats.map((s) => (
                  <div className="lmd-hero-stat" key={s.label}>
                    <span className="lmd-hero-stat-icon">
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
      <section className="section lmd-page">
        <div className="container">
          <div className="lmd-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Lamoda seller challenges we solve</h2>
            <p className="lead">Lamoda rewards brands that fit its fashion positioning and can service shoppers who expect to try, compare and return easily. Most stalled labels have an onboarding, content or sizing problem long before price is the issue.</p>
          </div>
          <div className="lmd-prob-grid">
            {problems.map((pr) => (
              <article className="lmd-prob-card" key={pr.title}>
                <span className="lmd-tile lmd-tile-orange lmd-tile-lg">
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
      <section className="section section-soft lmd-page">
        <div className="container">
          <div className="lmd-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Lamoda services</h2>
            <p className="lead">Eight services covering the whole fashion operation. On Lamoda, brand acceptance, assortment fit and presentation quality gate everything else, so that is where the work starts.</p>
          </div>
          <div className="lmd-services-grid">
            {services.map((sv) => (
              <article className="lmd-service-card" key={sv.num}>
                <p className="lmd-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="lmd-closing">Selling fashion elsewhere in the region too? See <Link href="/avito-seller-management/">Avito</Link>, <Link href="/vk-market-seller-management/">VK Market</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft lmd-page">
        <div className="container">
          <div className="lmd-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in size runs and returns handling are the two things that most often hold a fashion seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="lmd-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Lamoda.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section lmd-page">
        <div className="container">
          <div className="lmd-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and fit-led comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="lmd-ops-grid">
            {catalogCards.map((c) => (
              <article className="lmd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="lmd-closing">On the last few labels we reviewed, most listings had no usable size guidance in Russian. Adding one is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft lmd-page">
        <div className="container">
          <div className="lmd-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Lamoda search &amp; organic visibility</h2>
            <p className="lead">Lamoda discovery mixes site search, category and brand browsing, editorial edits and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="lmd-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  lmd-page">
        <div className="container">
          <div className="lmd-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Lamoda advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Lamoda centre on seasonal sales, brand campaigns and sponsored visibility where eligible. Timing them to the fashion calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="lmd-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft lmd-page">
        <div className="container">
          <div className="lmd-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in premium fashion comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="lmd-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="lmd-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="lmd-bullets-card">
            <div className="lmd-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="lmd-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section lmd-page lmd-navy">
        <div className="container">
          <div className="lmd-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Lamoda, fit confidence, imagery and delivery-and-returns clarity do much of the selling.</p>
          </div>
          <div className="lmd-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="lmd-journey-item">
                <h4 className="lmd-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right lmd-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="lmd-conv-grid">
            {conversionCards.map((c) => (
              <article className="lmd-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list lmd-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="lmd-closing lmd-closing-navy">A label that only trades on sale events quietly trains shoppers to wait. Building full-price desirability is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  lmd-page">
        <div className="container">
          <div className="lmd-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section lmd-page">
        <div className="container">
          <div className="lmd-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The fashion calendar concentrates around spring and autumn collections, summer and winter sales, back-to-school and New Year gifting. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="lmd-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="lmd-timeline-item">
                <h4 className="lmd-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right lmd-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="lmd-ops-grid">
            {campaignCards.map((c) => (
              <article className="lmd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="lmd-closing">Seasonal moments are won on catalogue and size-run preparation, not last-minute price cuts. Treating a new collection drop as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft lmd-page">
        <div className="container">
          <div className="lmd-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Lamoda growth process</h2>
            <p className="lead">Six steps. Acceptance, assortment fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="lmd-steps-grid">
            {steps.map((st) => (
              <article className="lmd-step-card" key={st.num}>
                <p className="lmd-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="lmd-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section lmd-page">
        <div className="container">
          <div className="lmd-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Lamoda services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="lmd-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`lmd-compare-row${i % 2 === 1 ? " lmd-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft lmd-page">
        <div className="container">
          <div className="lmd-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Lamoda</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="lmd-why-grid">
            {whyUs.map((w) => (
              <article className="lmd-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section lmd-page">
        <div className="container">
          <div className="lmd-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Lamoda results &amp; case studies</h2>
            <p className="lead">Three fashion and beauty brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="lmd-case-grid">
            {cases.map((c) => (
              <article className="lmd-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="lmd-case-sub">{c.sub}</p>
                <Image className="lmd-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="lmd-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="lmd-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="lmd-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="lmd-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="lmd-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="lmd-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="lmd-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row lmd-case-btns">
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
      <section className="section lmd-page">
        <div className="container">
          <div className="lmd-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Lamoda FAQs</h2>
            <p className="lead">Eight questions that come up in most Lamoda conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section lmd-page final-cta-blue lmd-cta">
        <div className="container">
          <h2>Find out what your brand could do on Lamoda</h2>
          <p className="lead">Book a Lamoda audit. We will review onboarding readiness, assortment fit, Russian-language catalogue quality, sizing, pricing, imagery, delivery and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row lmd-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Lamoda audit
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
