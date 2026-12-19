import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "La Redoute Seller Management Agency | French Fashion & Home Growth",
  description: "La Redoute seller management for fashion and home brands: curated marketplace onboarding, French catalogue localisation, EU compliance readiness, listing SEO, promotions and returns operations.",
  alternates: { canonical: "https://dazzlecommerce.com/la-redoute-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/la-redoute-seller-management/",
    siteName: "Dazzle Commerce",
    title: "La Redoute Seller Management Agency | French Fashion & Home Growth",
    description: "La Redoute seller management for fashion and home brands: curated marketplace onboarding, French catalogue localisation, EU compliance readiness, listing SEO, promotions and returns operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "La Redoute Seller Management Agency | French Fashion & Home Growth",
    description: "La Redoute seller management for fashion and home brands: curated marketplace onboarding, French catalogue localisation, EU compliance readiness, listing SEO, promotions and returns operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on La Redoute?",
    "a": "No. La Redoute's marketplace is curated, and acceptance, category access and brand fit sit with La Redoute. We prepare the brand case, range plan, French catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do La Redoute fees work?",
    "a": "Marketplace sellers generally pay commission on completed sales, with terms varying by category and agreement, and you carry delivery and returns costs within the model. Rates change, so we model net margin per product — commission, delivery, returns rate and promotion depth included — before any range is committed."
  },
  {
    "q": "Do listings need to be in French?",
    "a": "Yes, in practice. La Redoute's shoppers are primarily French-speaking, and titles, sizing, materials and customer service need to work in French to convert and to meet marketplace standards. We write natively rather than machine-translating."
  },
  {
    "q": "What EU compliance do we need ready?",
    "a": "Expect to evidence product safety, fibre composition and care labelling, and EU responsible-person arrangements where your category requires them, alongside French consumer-law basics. Requirements vary by product, so we map them for your range during onboarding preparation rather than discovering gaps mid-application."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually presentation and fit clarity: packshots beside styled imagery, missing size guidance, or French titles that do not match search terms. On a curated fashion and home marketplace, looking the part is part of the ranking."
  },
  {
    "q": "Who handles delivery, returns and customer service?",
    "a": "You do, within La Redoute's seller standards. Sellers dispatch, manage returns and answer shoppers, in French, to the service levels the marketplace sets. We coordinate and monitor that operation, but the obligations sit with your business."
  },
  {
    "q": "Who owns the La Redoute account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run La Redoute alongside Zalando and Fnac?",
    "a": "Yes. One localised catalogue and stock pool can serve several European marketplaces, with pricing and promotions planned so channels do not undercut each other. See our Zalando and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shirt",
    "value": "Curated",
    "label": "Marketplace onboarding"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "FR-first",
    "label": "Catalogue localisation"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Full-price sell-through"
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "value": "Fewer",
    "label": "Avoidable returns"
  }
];

const heroChecks = [
  "Honest model first: La Redoute's marketplace is curated — we build the brand case, range plan and compliance file, and La Redoute decides who is accepted",
  "Catalogue written natively in French, with sizing, materials and care detail French shoppers expect, not machine-translated copy",
  "Pricing modelled after commission, delivery and the returns rate fashion and home categories actually carry, so growth is profitable growth"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No curation strategy",
    "body": "Applying with a generic range deck and no French market story, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Translated, not localised",
    "body": "Listings machine-translated into French, with sizing and fabric terms shoppers would never search for."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "EU compliance gaps",
    "body": "Missing fibre composition, care labelling or responsible-person detail stalling onboarding and listings."
  },
  {
    "icon": "fa-solid fa-shirt",
    "title": "Weak size information",
    "body": "No size guide, fit notes or model measurements, so shoppers guess — and send it back."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below the bar",
    "body": "Flat packshots beside styled editorial photography, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only during French sales periods because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Fashion and bedding returns unplanned in pricing, turning a busy season into a loss."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "English keywords in French titles, missing the terms shoppers type into La Redoute search."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Soldes missed",
    "body": "France's regulated sales periods and seasonal home refresh moments arriving with no stock plan."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow French customer care",
    "body": "Questions answered late or in English, denting ratings with shoppers who expect French service."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Delivery promises broken",
    "body": "Dispatch times and delivery options that do not match what the listing promised."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow sizes and colours never marked down or re-shot, tying up cash in the wrong variants."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "La Redoute Marketplace Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "French titles, attributes, size and colour variants and imagery completed to marketplace standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "La Redoute SEO & Discovery",
    "body": "Keyword research for how French shoppers search fashion, bedding, furniture and décor.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Sales-period offers and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Soldes Management",
    "body": "Spring fashion, autumn home refresh, Black Friday and the French soldes planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Styled fashion and room-set imagery that holds its own beside La Redoute's own ranges.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Returns Optimization",
    "body": "Size guidance, fit notes and imagery that lift conversion and cut avoidable returns.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & EU Expansion",
    "body": "Sell-through by size and colour, plus a route into other European marketplaces.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "French keyword research from shopper search behaviour",
      "Competitor range and price analysis in your category",
      "Category, compliance and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles written natively in French, brand and product clear",
      "Fibre composition, care and sizing detail in full",
      "Fit notes and model measurements where relevant",
      "Copy written for shoppers comparing against own-brand ranges"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Size and colour variants grouped the way shoppers filter",
      "Category placement matched to La Redoute's taxonomy",
      "Imagery standards for fashion and room-set shots",
      "Seasonal range architecture, core versus fashion lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by size, colour and price band",
      "Returns-reason analysis feeding listing fixes",
      "Slow variant markdown and re-photography cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Marketplace account management — onboarding file, range and brand presentation",
    "Catalogue maintenance in French, including variants and seasonal refreshes",
    "Pricing and competitor monitoring across French fashion and home retail"
  ],
  [
    "Customer service coordination in French, within marketplace response standards",
    "Operational monitoring — dispatch time, delivery performance and ratings",
    "Returns handling and root-cause tracking by size, colour and product"
  ],
  [
    "Promotion and sales-period maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "French keyword research from shopper search behaviour",
    "Title optimization with product and material terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable French retail ranges",
    "Seasonal content refreshed ahead of fashion and home peaks",
    "Competitor tracking across French marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Sales-period offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Delivery and returns offers modelled against commission"
  ],
  [
    "Campaign timing built around soldes, rentrée and gifting peaks",
    "French creative and copy for every promotion",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Channel-level budget split across La Redoute and other EU marketplaces",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and French customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch time and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by variant",
    "Stock and sell-through monitoring by size and colour",
    "Pricing monitoring across French competitors"
  ],
  [
    "EU compliance and labelling maintenance",
    "Sales-period and campaign calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Fashion flat lay"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Room-set home imagery"
  },
  {
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Clothing rails of colourful garments in a bright boutique",
    "title": "Seasonal fashion edit"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home & bedding lifestyle"
  },
  {
    "img": "/images/can-lang-french.webp",
    "alt": "Wet cobbled street of stone buildings and shopfronts in a French town",
    "title": "French market presentation"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "A jewellery display case filled with rings and necklaces",
    "title": "Accessories close-up"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded garments packed in a cardboard box",
    "title": "Packing & returns"
  },
  {
    "img": "/images/cs-lumen-hero.webp",
    "alt": "Fashion studio with a clothing rack and styled garments",
    "title": "Brand shop presentation"
  }
];

const creativeLists: string[][] = [
  [
    "Styled on-model and room-set imagery, not just packshots",
    "Size, fit and scale graphics that prevent returns",
    "Fabric and material close-ups under honest lighting",
    "French text overlays where the format allows"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Seasonal campaign and soldes creative",
    "Brand page presentation maintained to retail standard",
    "Short product clips for fit-critical lines"
  ]
];

const journeyLabels = [
  "Discovery",
  "Product page",
  "Size & fit check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable French retail ranges",
      "Range architecture, core lines beside fashion pieces",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Styled imagery that survives grid comparison",
      "Fit, fabric and care clarity in French",
      "Variant availability kept honest"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and French-language service",
      "Delivery promises kept",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal range drops shoppers return for",
      "Home and fashion cross-sell where relevant",
      "Quality that earns the second order"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Soldes / peak",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "French Retail Calendar",
    "items": [
      "Soldes, rentrée and seasonal moments planned ahead",
      "Fashion and home drops built around category peaks",
      "Stock and imagery planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Markdown cadence by variant, not blanket cuts",
      "Price monitoring across EU channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for campaign windows",
      "Imagery and title refresh in French",
      "New-season support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Net margin after commission and returns",
      "Sell-through quality from campaign buyers",
      "Learnings fed into the next season's range"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Curation readiness, French catalogue quality, compliance file, pricing, imagery, delivery and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "French keyword research, competitor range analysis, plus a margin model with commission and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the French retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and size guidance before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Offers and visibility timed to soldes and seasonal peaks, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, dispatch and returns monitored weekly, then scaling — more categories, or adjacent European marketplaces."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Curation readiness — brand case, range plan, French catalogue and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — French copy, imagery, size guidance and variants."
  },
  {
    "goal": "Improve marketplace discovery",
    "fit": "La Redoute SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Reduce returns",
    "fit": "Fit guidance, honest imagery and returns-reason analysis by variant."
  },
  {
    "goal": "Protect ratings",
    "fit": "French customer service, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear slow variants",
    "fit": "Markdown cadence, re-photography and bundle offers for aged sizes and colours."
  },
  {
    "goal": "Expand across Europe",
    "fit": "Multi-marketplace strategy across La Redoute, Zalando and Fnac on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-shirt",
    "title": "Fashion & Home Focus",
    "body": "La Redoute shoppers compare you with styled own-brand ranges, and we present you to that standard."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with La Redoute; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Native French Catalogue",
    "body": "Titles, sizing and care detail written for French shoppers, not translated at them."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "French service, dispatch and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "French Calendar Discipline",
    "body": "Soldes and seasonal peaks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through by variant, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "La Redoute alongside Zalando and Fnac, with catalogue and pricing kept in harmony."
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
    "name": "Atelier Nord Textiles",
    "sub": "La Redoute — bedding & home linen",
    "img": "/images/dub-ind-fashion.webp",
    "alt": "Rails of rust and orange garments in a boutique",
    "gallery": "Atelier Nord seasonal edit",
    "challenge": "Strong product, weak French presentation: translated listings and no size guidance meant shoppers compared and left.",
    "services": "Localisation, catalogue and imagery.",
    "strategy": "Rewrite the catalogue natively in French, add dimension and care graphics, and re-shoot room sets to retail standard.",
    "result": "Conversion and full-price sell-through up, with returns down on the core bedding lines.",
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
    "name": "Maison Verre Living",
    "sub": "La Redoute — home décor",
    "img": "/images/portfolio-luxury-comforts.webp",
    "alt": "Green sofa in a living room with red curtains",
    "gallery": "Maison Verre room-set creative",
    "challenge": "Slow variants tying up cash and seasonal home moments missed because drops were never ready in time.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence, autumn refresh planned a season out, and bundle offers on aged stock.",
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
    "name": "Rue Céleste Apparel",
    "sub": "La Redoute — womenswear",
    "img": "/images/can-ind-fashion.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "gallery": "Rue Céleste new-season creative",
    "challenge": "New-season lines launched with packshots only, so good pieces sat while discounted lines sold first.",
    "services": "Creative, discovery and promotions.",
    "strategy": "On-model imagery standards, French keyword rebuild, and promotion timing matched to the soldes calendar.",
    "result": "New-season pieces selling through at full price rather than waiting for markdown.",
    "metrics": [
      {
        "value": "Higher",
        "label": "New-season sales"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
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
    <div className="lrd-card-head">
      <span className="lrd-tile lrd-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="lrd-list-card">
      <div className="lrd-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function LaRedouteSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero lrd-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">La Redoute Seller Management</Pill>
              <h1>La Redoute Seller Management for Fashion & Home Brands</h1>
              <p className="lead">La Redoute is a French fashion and home retailer with a curated marketplace sitting alongside its own ranges, so third-party sellers are judged against a department-store standard rather than an open bazaar. French-language content, EU product compliance and a credible brand story matter before a single listing goes live. We prepare brands for that bar and then run the catalogue like a French retail concession, not a translated afterthought.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row lrd-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a La Redoute audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lrd-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Clothing rails with colourful garments inside a fashion studio showroom"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="lrd-hero-stats">
                {heroStats.map((s) => (
                  <div className="lrd-hero-stat" key={s.label}>
                    <span className="lrd-hero-stat-icon">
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
      <section className="section lrd-page">
        <div className="container">
          <div className="lrd-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>La Redoute seller challenges we solve</h2>
            <p className="lead">La Redoute rewards brands that look at home next to its own fashion and home ranges. Most stalled sellers have a localisation, compliance or presentation problem long before price is the issue.</p>
          </div>
          <div className="lrd-prob-grid">
            {problems.map((pr) => (
              <article className="lrd-prob-card" key={pr.title}>
                <span className="lrd-tile lrd-tile-orange lrd-tile-lg">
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
      <section className="section section-soft lrd-page">
        <div className="container">
          <div className="lrd-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our La Redoute services</h2>
            <p className="lead">Eight services covering the whole French marketplace operation. On La Redoute, acceptance, localisation and compliance gate everything else, so that is where the work starts.</p>
          </div>
          <div className="lrd-services-grid">
            {services.map((sv) => (
              <article className="lrd-service-card" key={sv.num}>
                <p className="lrd-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="lrd-closing">Selling fashion or home elsewhere in Europe too? See <Link href="/zalando-seller-management/">Zalando</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft lrd-page">
        <div className="container">
          <div className="lrd-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. French-language service levels and dispatch reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="lrd-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to La Redoute.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section lrd-page">
        <div className="container">
          <div className="lrd-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and French search both judge the listing before the shopper does.</p>
          </div>
          <div className="lrd-ops-grid">
            {catalogCards.map((c) => (
              <article className="lrd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="lrd-closing">On the last few brands we took on, most listings had no proper French size guide. Adding one is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft lrd-page">
        <div className="container">
          <div className="lrd-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>La Redoute search &amp; organic visibility</h2>
            <p className="lead">La Redoute discovery mixes marketplace search, category browsing, curated edits and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="lrd-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  lrd-page">
        <div className="container">
          <div className="lrd-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>La Redoute advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on La Redoute centre on sales periods, offers and sponsored visibility where eligible. Timing them to the French retail calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="lrd-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft lrd-page">
        <div className="container">
          <div className="lrd-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront on a curated marketplace. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="lrd-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="lrd-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="lrd-bullets-card">
            <div className="lrd-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="lrd-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section lrd-page lrd-navy">
        <div className="container">
          <div className="lrd-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on La Redoute, presentation and fit clarity do much of the selling.</p>
          </div>
          <div className="lrd-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="lrd-journey-item">
                <h4 className="lrd-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right lrd-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="lrd-conv-grid">
            {conversionCards.map((c) => (
              <article className="lrd-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list lrd-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="lrd-closing lrd-closing-navy">A brand that only trades during the soldes quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  lrd-page">
        <div className="container">
          <div className="lrd-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, dispatch performance and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section lrd-page">
        <div className="container">
          <div className="lrd-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The French retail calendar concentrates around the soldes, spring fashion, the rentrée, autumn home refresh and gifting peaks. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="lrd-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="lrd-timeline-item">
                <h4 className="lrd-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right lrd-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="lrd-ops-grid">
            {campaignCards.map((c) => (
              <article className="lrd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="lrd-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating the soldes as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft lrd-page">
        <div className="container">
          <div className="lrd-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our La Redoute growth process</h2>
            <p className="lead">Six steps. Acceptance, localisation and compliance sit at the front, because nothing else can start until the brand is approved and the catalogue is shoppable in French.</p>
          </div>
          <div className="lrd-steps-grid">
            {steps.map((st) => (
              <article className="lrd-step-card" key={st.num}>
                <p className="lrd-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="lrd-closing">Promoting a poorly localised catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section lrd-page">
        <div className="container">
          <div className="lrd-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>La Redoute services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="lrd-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`lrd-compare-row${i % 2 === 1 ? " lrd-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft lrd-page">
        <div className="container">
          <div className="lrd-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for La Redoute</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="lrd-why-grid">
            {whyUs.map((w) => (
              <article className="lrd-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section lrd-page">
        <div className="container">
          <div className="lrd-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>La Redoute results &amp; case studies</h2>
            <p className="lead">Three fashion and home brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="lrd-case-grid">
            {cases.map((c) => (
              <article className="lrd-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="lrd-case-sub">{c.sub}</p>
                <Image className="lrd-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="lrd-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="lrd-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="lrd-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="lrd-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="lrd-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="lrd-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="lrd-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row lrd-case-btns">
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
      <section className="section lrd-page">
        <div className="container">
          <div className="lrd-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>La Redoute FAQs</h2>
            <p className="lead">Eight questions that come up in most La Redoute conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section lrd-page final-cta-blue lrd-cta">
        <div className="container">
          <h2>Find out what your brand could do on La Redoute</h2>
          <p className="lead">Book a La Redoute audit. We will review curation readiness, French catalogue quality, compliance, pricing, imagery, delivery and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row lrd-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a La Redoute audit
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
