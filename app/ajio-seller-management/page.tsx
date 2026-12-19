import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Ajio Seller Management Agency | Fashion Growth in India",
  description: "Ajio seller management for fashion brands in India: Reliance-platform onboarding readiness, catalogue and size content, search visibility, sale-event campaigns, returns and repeat-purchase operations.",
  alternates: { canonical: "https://dazzlecommerce.com/ajio-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ajio-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Ajio Seller Management Agency | Fashion Growth in India",
    description: "Ajio seller management for fashion brands in India: Reliance-platform onboarding readiness, catalogue and size content, search visibility, sale-event campaigns, returns and repeat-purchase operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ajio Seller Management Agency | Fashion Growth in India",
    description: "Ajio seller management for fashion brands in India: Reliance-platform onboarding readiness, catalogue and size content, search visibility, sale-event campaigns, returns and repeat-purchase operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Ajio an open marketplace anyone can join?",
    "a": "Ajio is Reliance Retail’s fashion platform, and brands typically come on through a commercial and category onboarding process rather than instant self-serve signup. The exact seller or vendor model depends on the brand and category, so we confirm eligibility and terms before building a launch plan around it."
  },
  {
    "q": "How do Ajio fees and margins work?",
    "a": "Expect negotiated commercial terms that vary by category and brand, with campaign funding, logistics and return costs shaping the real number. There is no single public rate we would quote as fact, so we model net realisation per style from your actual agreement before committing spend."
  },
  {
    "q": "What does Ajio need before listing fashion products?",
    "a": "Complete style data, size charts, fabric and care content, compliant imagery, pricing, and stock commitments by size. Fashion onboarding stalls most often on incomplete size runs and inconsistent product data."
  },
  {
    "q": "Why are our Ajio styles not selling?",
    "a": "Usually size availability, weak model imagery, thin fabric detail, or price sitting awkwardly against Myntra and Amazon. Ajio shoppers are value-conscious and compare quickly, so the value story has to be obvious."
  },
  {
    "q": "How important are Ajio sale events?",
    "a": "Very. Big sale moments and category promotions drive a large share of Indian fashion demand, but they only pay when size cover, margin and return rates are planned. We build the event calendar around contribution after returns, not headline sales."
  },
  {
    "q": "Who handles fulfilment and returns?",
    "a": "That depends on the model agreed with Ajio, which can involve brand dispatch or platform logistics arrangements. Either way, size-related returns are the cost to watch, and accurate size charts are the cheapest prevention."
  },
  {
    "q": "Who owns the Ajio brand presence?",
    "a": "You do. The brand relationship, product content, pricing history and performance insight belong to your business. We operate as your partner with the access you grant, and everything stays documented and yours."
  },
  {
    "q": "Can you manage Ajio alongside Myntra and Amazon?",
    "a": "Yes, and most Indian fashion brands need it: one assortment and price architecture across Ajio, Myntra, Amazon and D2C so channels do not undercut each other during sale events."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shirt",
    "value": "+34%",
    "label": "Style conversion"
  },
  {
    "icon": "fa-solid fa-ruler",
    "value": "-21%",
    "label": "Size returns"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "3.0x",
    "label": "Sale-event sell-through"
  },
  {
    "icon": "fa-solid fa-box",
    "value": "<48h",
    "label": "Dispatch readiness"
  }
];

const heroChecks = [
  "Honest model first: Ajio is Reliance Retail’s fashion platform, so onboarding is a commercial and category process — eligibility and terms confirmed before launch promises",
  "Catalogue built for fashion decisions: size charts, fabric, fit and model imagery completed for every style and size run",
  "Margin modelled per style after negotiated terms, campaign funding, logistics and size returns, so sale events never quietly erase profit"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Onboarding not ready",
    "body": "Style data, imagery and pricing sent piecemeal, so category onboarding stalls before launch."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Size charts missing",
    "body": "Generic or absent size guidance, and returns following from shoppers guessing their size."
  },
  {
    "icon": "fa-solid fa-shirt",
    "title": "Broken size runs",
    "body": "Core sizes sold out while fringe sizes sit, so styles look available but cannot convert."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Flat imagery only",
    "body": "Pack shots with no model, drape or fabric-detail photography to justify the price."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price out of line",
    "body": "The same style cheaper on Myntra or Amazon, training Ajio shoppers to buy elsewhere."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns unmanaged",
    "body": "Size and quality returns accepted as weather instead of traced to chart, fabric or imagery causes."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Sale events missed",
    "body": "Big sale moments skipped because size cover and creatives were not ready in time."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles shoppers cannot find",
    "body": "Brand-led titles with no garment type, fabric or occasion terms Indian shoppers search."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Assortment too thin",
    "body": "A handful of styles with no depth, so the brand page never looks like a destination."
  },
  {
    "icon": "fa-solid fa-star-half-stroke",
    "title": "Too few ratings",
    "body": "New styles with no ratings or reviews, so value-conscious shoppers choose safer brands."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow styles never repriced or bundled, tying up cash in stock that stopped moving."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Managed between other channels",
    "body": "Ajio squeezed around Myntra and D2C work, so content, sizes and campaigns drift."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Ajio Brand Management",
    "href": "/ecommerce-management/",
    "body": "Onboarding readiness, category communication, assortment planning and the weekly operating rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalogue & Size Management",
    "body": "Style data, size charts, fabric content and attributes completed for every product."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Ajio SEO & Listing Optimization",
    "href": "/ecommerce-seo/",
    "body": "Keyword research for how Indian shoppers search garment, fabric and occasion."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Sale Event & Promotion Management",
    "href": "/ecommerce-ppc/",
    "body": "Sale moments, category promotions and bundles planned against margin after returns."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Launch & Season Management",
    "body": "Season drops, festive ranges and event moments planned with size cover ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Fashion Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Model, drape and fabric-detail imagery that answers fit and value questions."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Returns Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Size guidance, reviews and price architecture that turn visits into kept orders."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Fashion Strategy",
    "href": "/ecommerce-marketing/",
    "body": "Sell-through by style and size, return-cause analysis and multi-channel planning."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from shopper search behaviour",
      "Competitor assortment and price analysis by category",
      "Category, imagery and data requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with garment type, fabric and occasion clear",
      "Size charts and model measurements in full",
      "Fabric, care and fit described precisely",
      "Copy written for shoppers comparing value"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Style, colour and size architecture set up cleanly",
      "Occasion, fit and fabric attributes completed",
      "Hero-image standards across the range",
      "Season launch readiness and size-cover plan"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by style and size",
      "Slow-style repricing and bundle cycle",
      "Return reasons reviewed weekly",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Brand management — onboarding, assortment and category liaison",
    "Pricing and promotion monitoring across Indian channels",
    "Size-run and stock-cover monitoring"
  ],
  [
    "Sale-event and season calendar management",
    "Operational monitoring — dispatch, returns and ratings",
    "Inventory coordination including festive cover"
  ],
  [
    "Review and rating maintenance",
    "Performance reporting on sales, margin and returns",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from shopper search behaviour",
    "Title optimization with garment and fabric up front",
    "Attribute completeness, which feeds filtering"
  ],
  [
    "Category placement and browse visibility",
    "Ratings volume as a standing trust input",
    "Brand page and collection presentation"
  ],
  [
    "Price position against comparable brands",
    "Model-image quality as a click-through factor",
    "Competitor tracking by category and occasion"
  ]
];

const paidLists: string[][] = [
  [
    "Event funding structured by margin and stock age",
    "Bundle and threshold offers that lift basket size",
    "Sponsored visibility where offered, tested by category"
  ],
  [
    "Promotion timing built around sale events and paydays",
    "Offer and discount analysis reviewed weekly",
    "Season-drop support separated from evergreen styles"
  ],
  [
    "Discount depth modelled against negotiated terms",
    "Channel budget split across Ajio, Myntra and Amazon",
    "Promotion measured on contribution after returns"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and question monitoring",
    "Listing status — suppressed or non-compliant styles",
    "Dispatch and delivery performance"
  ],
  [
    "Return tracking with size and quality cause analysis",
    "Size-run and stock-age monitoring",
    "Pricing monitoring across Indian channels"
  ],
  [
    "Imagery and data compliance maintenance",
    "Sale-event and season calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of a shirt, wallet, glasses and shoe",
    "title": "Flat lay & styling"
  },
  {
    "img": "/images/lazada-case-aurelia.webp",
    "alt": "Model wearing a white tailored blazer in black and white",
    "title": "Model fit shot"
  },
  {
    "img": "/images/shopee-case-aurelia.webp",
    "alt": "Model in a silver strapless gown in profile",
    "title": "Occasion styling"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded garments packed in a cardboard box",
    "title": "Returns handling"
  },
  {
    "img": "/images/daraz-tile-scale.webp",
    "alt": "Colourful tape measures coiled together",
    "title": "Size guidance"
  },
  {
    "img": "/images/etsy-tile-variation.webp",
    "alt": "Hands holding a fan of colour swatches",
    "title": "Colour accuracy"
  },
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "Seller filming herself with a camera on a tripod",
    "title": "Video content"
  },
  {
    "img": "/images/cs-lumen-hero.webp",
    "alt": "White t-shirt on a rail against a mood board",
    "title": "Brand presentation"
  }
];

const creativeLists: string[][] = [
  [
    "Hero images that read clearly at thumbnail size",
    "Model imagery showing true fit and drape",
    "Fabric-detail and construction close-ups",
    "Size-chart graphics shoppers can trust"
  ],
  [
    "Consistent lighting so colours stay true",
    "Sale-event and festive creative refreshes",
    "Brand page presentation maintained",
    "Short video and styling support where formats allow"
  ]
];

const journeyLabels = [
  "Discovery",
  "Style page",
  "Size / fit check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable brands",
      "Titles aligned to occasion-led search",
      "Collection and bundle presentation"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Model and drape clarity",
      "Size chart and fabric completeness",
      "Offer and event framing"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings, reviews and answered questions",
      "Honest fabric and fit description",
      "Reliable dispatch and easy returns"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Season-drop communication",
      "Size-profile aware recommendations",
      "Loyalty offers for proven buyers"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range ready",
  "Listings live",
  "Event push",
  "Sale peak",
  "Post-event"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Fashion Calendar",
    "items": [
      "Sale events and festive peaks planned ahead",
      "Season drops built around category moments",
      "Size-cover planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Discount and bundle construction with modelled margin",
      "Threshold-offer design that lifts baskets",
      "Price monitoring across channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Brand page and collection refresh",
      "Creative scaled for event windows",
      "New-season support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Contribution after terms, logistics and returns",
      "Return quality from event buyers",
      "Learnings fed into the next event cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, catalogue quality, search visibility, pricing, size cover, returns and ratings. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Shopper keyword research, competitor assortment analysis, plus a margin model with your actual commercial terms in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around seasons, sale events and festive peaks, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix size charts, fabric content and model imagery before pushing traffic or discounts."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Events, bundles and collections timed to sale moments and season drops, scaled into peaks."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, returns and sell-through monitored weekly, then scaling — more categories, exclusives, or adjacent Indian channels."
  }
];

const fitRows = [
  {
    "goal": "Get onboarded properly",
    "fit": "Onboarding readiness — assortment, data, pricing and imagery pack."
  },
  {
    "goal": "Fix styles that do not sell",
    "fit": "Catalogue management — size charts, fabric content and model imagery."
  },
  {
    "goal": "Improve category visibility",
    "fit": "Ajio SEO plus brand page and collection strategy."
  },
  {
    "goal": "Increase sales",
    "fit": "Listing optimization plus events plus bundles, in that order."
  },
  {
    "goal": "Cut size returns",
    "fit": "Size guidance, fit content and return-cause fixes."
  },
  {
    "goal": "Protect ratings",
    "fit": "Review generation, dispatch discipline and quality control."
  },
  {
    "goal": "Clear slow styles",
    "fit": "Repricing, bundles and event placement for aged stock."
  },
  {
    "goal": "Expand across Indian fashion",
    "fit": "Multi-channel strategy across Ajio, Myntra and Amazon on one price plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-shirt",
    "title": "Fashion-Native Focus",
    "body": "Ajio shoppers compare fit, fabric and value at speed, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Onboarding",
    "body": "Ajio entry is a commercial process, not a signup form; we confirm eligibility before promising a launch."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Size Discipline",
    "body": "Charts, model measurements and size cover treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Reviews, returns and dispatch monitored weekly, because trust gates fashion conversion."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Event Calendar Discipline",
    "body": "Sale moments and festive peaks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through by size, return causes and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Contribution after terms, logistics and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Ajio alongside Myntra, Amazon and D2C, with pricing kept in harmony."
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
    "name": "Atelier Street Co.",
    "sub": "Ajio — contemporary fashion",
    "img": "/images/can-ind-fashion.webp",
    "alt": "Boutique rails of patterned garments under warm lighting",
    "gallery": "Atelier season creative",
    "challenge": "Good styles, broken size runs and no size charts, so conversion and returns suffered together.",
    "services": "Catalogue, size content and operations.",
    "strategy": "Rebuild size guidance, fix size cover on core styles, and refresh model imagery.",
    "result": "Conversion up and size returns down across the core range.",
    "metrics": [
      {
        "value": "+34%",
        "label": "Conversion"
      },
      {
        "value": "-21%",
        "label": "Size returns"
      },
      {
        "value": "4.5",
        "label": "Avg. rating"
      }
    ]
  },
  {
    "name": "Northline Apparel",
    "sub": "Ajio — value fashion",
    "img": "/images/dub-ind-fashion.webp",
    "alt": "Rails of rust and orange garments in a boutique",
    "gallery": "Northline event collection",
    "challenge": "Sale events planned too late, with fringe sizes overstocked and core sizes gone by day two.",
    "services": "Inventory operations, events and analytics.",
    "strategy": "Size-cover planning by event, aged-style bundles, and a season calendar set a quarter out.",
    "result": "Event sell-through improved on the same stock investment.",
    "metrics": [
      {
        "value": "3.0x",
        "label": "Event sell-through"
      },
      {
        "value": "-26%",
        "label": "Stock age"
      },
      {
        "value": "+15%",
        "label": "Margin/order"
      }
    ]
  },
  {
    "name": "Marlowe Basics",
    "sub": "Ajio — everyday essentials",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Neutral garments on a rail beside a steamer",
    "gallery": "Marlowe basics presentation",
    "challenge": "Thin assortment and pack-shot imagery made the brand page easy to skip.",
    "services": "Assortment, creative and promotions.",
    "strategy": "Deepen core styles, add model and fabric imagery, and build bundle offers.",
    "result": "Basket size and repeat purchase up on a similar range.",
    "metrics": [
      {
        "value": "+29%",
        "label": "Basket size"
      },
      {
        "value": "+24%",
        "label": "Repeat buyers"
      },
      {
        "value": "58%",
        "label": "Sales in events"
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
    <div className="aji-card-head">
      <span className="aji-tile aji-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="aji-list-card">
      <div className="aji-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function AjioSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero aji-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Ajio Seller Management</Pill>
              <h1>Ajio Seller Management for Fashion Brands</h1>
              <p className="lead">Ajio is Reliance Retail’s fashion platform for India, not an open marketplace anyone can join overnight: brands onboard through a commercial process, then win on size availability, fit content, value pricing and sale-event execution. We run that whole motion deliberately.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row aji-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Ajio audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="aji-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ind-ind-fashion.webp"
                  alt="Rails of brightly coloured garments in a fashion store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="aji-hero-stats">
                {heroStats.map((s) => (
                  <div className="aji-hero-stat" key={s.label}>
                    <span className="aji-hero-stat-icon">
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
      <section className="section aji-page">
        <div className="container">
          <div className="aji-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Ajio seller challenges we solve</h2>
            <p className="lead">Ajio rewards brands whose sizes, fabric and value story are effortless to shop. Most stalled ranges are hard to compare long before price is the problem.</p>
          </div>
          <div className="aji-prob-grid">
            {problems.map((pr) => (
              <article className="aji-prob-card" key={pr.title}>
                <span className="aji-tile aji-tile-orange aji-tile-lg">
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
      <section className="section section-soft aji-page">
        <div className="container">
          <div className="aji-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Ajio services</h2>
            <p className="lead">Eight services covering the whole brand presence. On Ajio, size cover and fit content gate everything else, so that is where the work starts.</p>
          </div>
          <div className="aji-services-grid">
            {services.map((sv) => (
              <article className="aji-service-card" key={sv.num}>
                <p className="aji-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="aji-closing">Selling fashion elsewhere in India too? See <Link href="/myntra-seller-management/">Myntra</Link>, <Link href="/flipkart-seller-management/">Flipkart</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft aji-page">
        <div className="container">
          <div className="aji-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Size cover and event readiness are the two things that most often hold a fashion brand back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="aji-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Ajio.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section aji-page">
        <div className="container">
          <div className="aji-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because a garment sells on its size guidance, fabric honesty and model imagery.</p>
          </div>
          <div className="aji-ops-grid">
            {catalogCards.map((c) => (
              <article className="aji-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="aji-closing">On the last few fashion ranges we took on, most styles had no usable size chart. Adding one is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft aji-page">
        <div className="container">
          <div className="aji-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Ajio search &amp; organic visibility</h2>
            <p className="lead">Ajio discovery mixes search, category browsing, brand pages and sale events. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="aji-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  aji-page">
        <div className="container">
          <div className="aji-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Ajio advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Ajio are mostly sale events, category promotions and bundles rather than classic ads. Timing them to seasons and paydays matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="aji-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft aji-page">
        <div className="container">
          <div className="aji-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Imagery is the fitting room on Ajio. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="aji-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="aji-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="aji-bullets-card">
            <div className="aji-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="aji-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section aji-page aji-navy">
        <div className="container">
          <div className="aji-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Ajio, fit confidence and value clarity do much of the selling.</p>
          </div>
          <div className="aji-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="aji-journey-item">
                <h4 className="aji-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right aji-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="aji-conv-grid">
            {conversionCards.map((c) => (
              <article className="aji-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list aji-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="aji-closing aji-closing-navy">A range with broken size runs quietly caps its own sales no matter how good the styles are. Fixing size cover is often worth more than new drops.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  aji-page">
        <div className="container">
          <div className="aji-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, return causes and dispatch speed affect shopper trust and category standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section aji-page">
        <div className="container">
          <div className="aji-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The fashion calendar concentrates around sale events, festive dressing and season changes. Planning drops and size cover around them decides a large share of the year.</p>
          </div>
          <div className="aji-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="aji-timeline-item">
                <h4 className="aji-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right aji-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="aji-ops-grid">
            {campaignCards.map((c) => (
              <article className="aji-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="aji-closing">Peak moments are won on size-cover and creative preparation, not last-minute price cuts. Treating sale events as normal days is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft aji-page">
        <div className="container">
          <div className="aji-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Ajio growth process</h2>
            <p className="lead">Six steps. Onboarding readiness and catalogue quality sit at the front, because nothing else can start until styles are shoppable in every core size.</p>
          </div>
          <div className="aji-steps-grid">
            {steps.map((st) => (
              <article className="aji-step-card" key={st.num}>
                <p className="aji-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="aji-closing">Discounting weak listings harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section aji-page">
        <div className="container">
          <div className="aji-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Ajio services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="aji-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`aji-compare-row${i % 2 === 1 ? " aji-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft aji-page">
        <div className="container">
          <div className="aji-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Ajio</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="aji-why-grid">
            {whyUs.map((w) => (
              <article className="aji-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section aji-page">
        <div className="container">
          <div className="aji-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Ajio results &amp; case studies</h2>
            <p className="lead">Three fashion brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="aji-case-grid">
            {cases.map((c) => (
              <article className="aji-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="aji-case-sub">{c.sub}</p>
                <Image className="aji-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="aji-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="aji-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="aji-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="aji-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="aji-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="aji-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="aji-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row aji-case-btns">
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
      <section className="section aji-page">
        <div className="container">
          <div className="aji-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Ajio FAQs</h2>
            <p className="lead">Eight questions that come up in most Ajio conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section aji-page final-cta-blue aji-cta">
        <div className="container">
          <h2>Find out what your brand could do on Ajio</h2>
          <p className="lead">Book an Ajio audit. We will review onboarding readiness, catalogue quality, search visibility, pricing, size cover, returns and ratings, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row aji-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Ajio audit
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
