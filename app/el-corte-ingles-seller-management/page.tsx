import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "El Corte Inglés Seller Management Agency | Spain Retail & Marketplace Growth",
  description: "El Corte Inglés seller management for brands in Spain: curated supplier and marketplace onboarding readiness, Spanish catalogue content, rebajas campaigns and premium service standards.",
  alternates: { canonical: "https://dazzlecommerce.com/el-corte-ingles-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/el-corte-ingles-seller-management/",
    siteName: "Dazzle Commerce",
    title: "El Corte Inglés Seller Management Agency | Spain Retail & Marketplace Growth",
    description: "El Corte Inglés seller management for brands in Spain: curated supplier and marketplace onboarding readiness, Spanish catalogue content, rebajas campaigns and premium service standards.",
  },
  twitter: {
    card: "summary_large_image",
    title: "El Corte Inglés Seller Management Agency | Spain Retail & Marketplace Growth",
    description: "El Corte Inglés seller management for brands in Spain: curated supplier and marketplace onboarding readiness, Spanish catalogue content, rebajas campaigns and premium service standards.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on El Corte Inglés?",
    "a": "No. El Corte Inglés is a curated department-store retailer, and supplier or marketplace acceptance, category access and range fit sit with its buying teams. A Spanish or EU entity and VAT setup are generally part of the picture. We prepare the range case, catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do El Corte Inglés fees and terms work?",
    "a": "Terms depend on the route — supplier arrangements and marketplace models differ, and commission, fulfilment and returns costs vary by category and agreement. We model net margin per product on the actual terms offered, including rebajas markdown exposure, before any range is committed."
  },
  {
    "q": "What categories fit El Corte Inglés best?",
    "a": "Lines that match how Spanish shoppers already use the store — fashion, beauty, home, technology, jewellery and gourmet — with a quality and service story that holds up on a premium shelf. If your range does not fit the architecture, we will tell you before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually content and comparison: thin specifications, weak imagery, or price and availability that lose against established brands. El Corte Inglés shoppers compare carefully and trust the house standard, so listings below it get skipped."
  },
  {
    "q": "Who handles fulfilment, returns and customer care?",
    "a": "That depends on the model agreed, but service standards are department-store grade either way. We coordinate dispatch, delivery performance, returns and customer care monitoring so promises made on the listing are kept."
  },
  {
    "q": "What compliance do we need ready?",
    "a": "Expect EU product safety, Spanish labelling, and category-specific requirements — cosmetics, electrical, toys and similar — to be evidenced during onboarding, alongside accurate product data and VAT documentation. We map them for your range before applying."
  },
  {
    "q": "Who owns the account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run El Corte Inglés alongside Amazon.es and Fnac?",
    "a": "Yes. One Spanish catalogue and stock pool can serve several channels, with pricing and promotions planned so channels do not undercut each other — and so rebajas timing does not collide with other channels' events. See our Fnac and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Supplier onboarding"
  },
  {
    "icon": "fa-solid fa-gem",
    "value": "Premium",
    "label": "Department-store shelf"
  },
  {
    "icon": "fa-solid fa-bag-shopping",
    "value": "Omnichannel",
    "label": "Web, app & stores"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Ratings & service"
  }
];

const heroChecks = [
  "Honest model first: routes onto El Corte Inglés are curated — we build the supplier or marketplace case and range plan, and El Corte Inglés decides who is accepted",
  "Spanish catalogue content written to department-store standard, so your products sit comfortably beside established premium brands",
  "Pricing modelled after fees, fulfilment, returns and rebajas markdowns, so a busy sales season is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching El Corte Inglés with a generic deck and no range-fit case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance gaps",
    "body": "Missing safety, Spanish labelling or product-data detail stalling supplier setup and listings."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Brand jargon instead of the Spanish product and specification terms shoppers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below department-store bar",
    "body": "Thin image sets beside rich premium content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Rebajas dependence",
    "body": "Sales only in the January and July sales because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Fulfilment promises broken",
    "body": "Dispatch and delivery times that do not match what the listing promised."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Navidad missed",
    "body": "The Christmas season arriving with no stock, content or promotion plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Fashion and home returns unplanned in pricing, turning rebajas into a loss."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Questions answered late, denting ratings with shoppers used to department-store service."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero lines out of stock in peak while slow variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow lines never marked down or re-presented, cash stuck in the wrong stock."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Assortment without a story",
    "body": "Styles listed as isolated SKUs instead of a department-ready range shoppers can browse."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "El Corte Inglés Account Management",
    "body": "Onboarding readiness, range planning and the weekly trading rhythm once you are live in Spain.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, specifications, attributes and imagery completed to El Corte Inglés standard in Spanish."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "El Corte Inglés SEO & Discovery",
    "body": "Keyword research for the Spanish product, brand, material and specification terms shoppers type into elcorteingles.es.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaign events and El Corte Inglés retail media and campaign placements where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "The january and july rebajas, black friday and navidad planned with stock, content and offers ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Retail-grade imagery and content that holds its own beside established Spanish brands.",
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
    "body": "Sell-through by line and season, plus a route across adjacent channels in Spain.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Spanish shopper search behaviour",
      "Competitor range and price analysis in fashion, beauty, home, technology, jewellery and gourmet lines",
      "Category, compliance and attribute requirement mapping for El Corte Inglés"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key specification clear in Spanish",
      "Full specifications, compatibility and what's-in-the-box detail",
      "Warranty, care and safety information stated plainly",
      "Copy written for Spanish shoppers on elcorteingles.es and the El Corte Inglés app comparing options"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, capacity",
      "Category placement matched to El Corte Inglés range architecture",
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
    "Account management — onboarding file, range and brand presentation for El Corte Inglés",
    "Catalogue maintenance, specifications and seasonal refreshes included",
    "Pricing and competitor monitoring across Spain"
  ],
  [
    "Customer service coordination within platform response standards",
    "Operational monitoring — premium delivery and returns standards, with store services where the model allows and ratings",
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
    "Keyword research from Spanish shopper search behaviour",
    "Title optimization with product and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable ranges in Spain",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across El Corte Inglés and adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign-event offer construction by margin and stock position",
    "Sponsored placements via El Corte Inglés retail media and campaign placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and consumables"
  ],
  [
    "Campaign timing built around the January and July rebajas, Black Friday and Navidad",
    "Retail-grade creative and copy in Spanish for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Channel-level budget split across El Corte Inglés and other channels",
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
    "Pricing monitoring across competitors in Spain"
  ],
  [
    "Compliance maintenance — EU and Spanish product safety, Spanish labelling, category requirements and VAT documentation",
    "Campaign-event and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "title": "Fashion department presentation"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Home & furniture imagery"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Beauty hall presentation"
  },
  {
    "img": "/images/jwl-gifting.webp",
    "alt": "A gift box lined with white tissue paper",
    "title": "Gifting and occasion sets"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "title": "Kitchen & gourmet lines"
  },
  {
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Rail of neutral-toned garments in a bright clothing studio",
    "title": "Seasonal collection rail"
  },
  {
    "img": "/images/case-studies-sabaa-beauty.webp",
    "alt": "Skincare oil bottles and a cream jar among dried leaves",
    "title": "Premium skincare edit"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery driver unloading furniture from the back of a truck",
    "title": "Home delivery service"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Specification and scale graphics that prevent returns",
    "What's-in-the-box and compatibility visuals",
    "Lifestyle context for fashion, beauty, home, technology, jewellery and gourmet lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Peak-season campaign and deal-event creative",
    "Brand presentation maintained to El Corte Inglés standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search",
  "Product page",
  "Availability check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ranges in Spain",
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
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Rebajas peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Spanish Retail Calendar",
    "items": [
      "The january and july rebajas, black friday and navidad planned ahead",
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
      "Price monitoring across channels in Spain during events"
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
    "body": "Onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns for El Corte Inglés. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Spanish keyword research, competitor range analysis, plus a margin model with fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the retail calendar in Spain, with named owners and target metrics."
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
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent channels in Spain."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — range-fit case, catalogue and compliance file, noting that acceptance is curated and sits entirely with El Corte Inglés."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, imagery, titles and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "El Corte Inglés SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for the January and July rebajas, Black Friday and Navidad."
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
    "goal": "Expand across Spain",
    "fit": "Multi-channel strategy across El Corte Inglés, Fnac and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Spain Retail Focus",
    "body": "El Corte Inglés shoppers compare on quality, service and availability, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Entry",
    "body": "We say plainly that acceptance is curated and sits entirely with El Corte Inglés, and prepare you properly before you spend anything."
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
    "body": "The january and july rebajas, black friday and navidad planned well ahead rather than reactively."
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
    "body": "El Corte Inglés alongside Fnac and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Atelier Maré",
    "sub": "El Corte Inglés — women's fashion",
    "img": "/images/jwl-acquisition.webp",
    "alt": "A diamond necklace displayed on a mannequin bust",
    "gallery": "Atelier Maré seasonal collection rebuild",
    "challenge": "Beautiful product, weak presentation: no fit guidance, flat imagery and drops landing after demand peaked.",
    "services": "Catalogue, imagery and rebajas planning.",
    "strategy": "Styled imagery, Spanish fit and fabric content, and collection drops timed to the Spanish season and rebajas calendar.",
    "result": "Full-price sell-through up and returns down on core styles.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Sell-through"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
      }
    ]
  },
  {
    "name": "Casa Serena Living",
    "sub": "El Corte Inglés — home & furniture",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Casa Serena seasonal range edit",
    "challenge": "Slow variants tying up cash and spring home-refresh moments missed because drops were never ready.",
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
    "name": "GlowLab Cosméticos",
    "sub": "El Corte Inglés — beauty & skincare",
    "img": "/images/bty-conversion.webp",
    "alt": "Three skincare products arranged on a white table",
    "gallery": "GlowLab routine-led content",
    "challenge": "Sales only on campaign days, with hero lines out of stock in peak and routines unexplained.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Routine-led Spanish content, peak availability planning, and promotion timing matched to the retail calendar.",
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
    <div className="eci-card-head">
      <span className="eci-tile eci-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="eci-list-card">
      <div className="eci-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ElCorteInglesSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero eci-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">El Corte Inglés Seller Management</Pill>
              <h1>El Corte Inglés Seller Management for Premium Brands in Spain</h1>
              <p className="lead">El Corte Inglés is Spain's department-store institution — the green pennant, the service reputation and a customer base that trusts it for fashion, beauty, home and technology. Third-party routes onto elcorteingles.es are curated rather than open: supplier and marketplace acceptance, range fit and service standards decide who trades. We prepare brands for that bar and run the catalogue like a department-store concession, rebajas included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row eci-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your El Corte Inglés audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="eci-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/jwl-hero.webp"
                  alt="A jewellery display case filled with rings and necklaces"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="eci-hero-stats">
                {heroStats.map((s) => (
                  <div className="eci-hero-stat" key={s.label}>
                    <span className="eci-hero-stat-icon">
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
      <section className="section eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>El Corte Inglés seller challenges we solve</h2>
            <p className="lead">El Corte Inglés rewards brands that fit its department architecture and can service Spanish shoppers at premium standard. Most stalled sellers have an onboarding, content or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="eci-prob-grid">
            {problems.map((pr) => (
              <article className="eci-prob-card" key={pr.title}>
                <span className="eci-tile eci-tile-orange eci-tile-lg">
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
      <section className="section section-soft eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our El Corte Inglés services</h2>
            <p className="lead">Eight services covering the whole El Corte Inglés operation. Acceptance, range fit and service capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="eci-services-grid">
            {services.map((sv) => (
              <article className="eci-service-card" key={sv.num}>
                <p className="eci-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="eci-closing">Selling in Spanish retail elsewhere too? See <Link href="/fnac-seller-management/">Fnac</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and service speed are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="eci-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to El Corte Inglés.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and premium comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="eci-ops-grid">
            {catalogCards.map((c) => (
              <article className="eci-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="eci-closing">On the last few brands we took on, most listings had no proper specification table. Adding one is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>El Corte Inglés search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes site search, category browsing, campaign edits and the rebajas. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="eci-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>El Corte Inglés advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on rebajas, Black Friday, Navidad and sponsored visibility where eligible. Timing them to the Spanish retail calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="eci-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront on a premium shelf. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="eci-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="eci-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="eci-bullets-card">
            <div className="eci-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="eci-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section eci-page eci-navy">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on El Corte Inglés, imagery, specification clarity and availability do much of the selling.</p>
          </div>
          <div className="eci-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="eci-journey-item">
                <h4 className="eci-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right eci-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="eci-conv-grid">
            {conversionCards.map((c) => (
              <article className="eci-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list eci-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="eci-closing eci-closing-navy">A brand that only trades in rebajas quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  eci-page">
        <div className="container">
          <div className="eci-head">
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
      <section className="section eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Spanish calendar concentrates around the January and July rebajas, Black Friday and Navidad. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="eci-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="eci-timeline-item">
                <h4 className="eci-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right eci-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="eci-ops-grid">
            {campaignCards.map((c) => (
              <article className="eci-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="eci-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating rebajas as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our El Corte Inglés growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="eci-steps-grid">
            {steps.map((st) => (
              <article className="eci-step-card" key={st.num}>
                <p className="eci-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="eci-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>El Corte Inglés services by business goal</h2>
            <p className="lead">Start from the outcome you need this season. Most brands need two of these, not eight.</p>
          </div>
          <div className="eci-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`eci-compare-row${i % 2 === 1 ? " eci-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for El Corte Inglés</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="eci-why-grid">
            {whyUs.map((w) => (
              <article className="eci-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>El Corte Inglés results &amp; case studies</h2>
            <p className="lead">Three brands selling in Spain with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="eci-case-grid">
            {cases.map((c) => (
              <article className="eci-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="eci-case-sub">{c.sub}</p>
                <Image className="eci-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="eci-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="eci-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="eci-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="eci-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="eci-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="eci-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="eci-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row eci-case-btns">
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
      <section className="section eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>El Corte Inglés FAQs</h2>
            <p className="lead">Eight questions that come up in most El Corte Inglés conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section eci-page final-cta-blue eci-cta">
        <div className="container">
          <h2>Find out what your brand could do on El Corte Inglés</h2>
          <p className="lead">Book an El Corte Inglés audit. We will review onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row eci-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your El Corte Inglés audit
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
