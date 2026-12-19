import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Breuninger Seller Management Agency | Germany Premium Fashion Growth",
  description: "Breuninger seller management for premium fashion and lifestyle brands in Germany: curated brand onboarding readiness, German catalogue content, sizing, returns and seasonal trading.",
  alternates: { canonical: "https://dazzlecommerce.com/breuninger-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/breuninger-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Breuninger Seller Management Agency | Germany Premium Fashion Growth",
    description: "Breuninger seller management for premium fashion and lifestyle brands in Germany: curated brand onboarding readiness, German catalogue content, sizing, returns and seasonal trading.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Breuninger Seller Management Agency | Germany Premium Fashion Growth",
    description: "Breuninger seller management for premium fashion and lifestyle brands in Germany: curated brand onboarding readiness, German catalogue content, sizing, returns and seasonal trading.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Breuninger?",
    "a": "No. Breuninger is a curated German premium department store, and whether a brand is ranged — online, in store, or both — is a buying decision. We prepare the brand presentation, range plan and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Breuninger fees and terms work?",
    "a": "Terms depend on the model agreed — wholesale, concession or marketplace-style arrangements differ, and commission, fulfilment and returns costs vary by category and agreement. We model net margin per style on the actual terms offered before any range is committed, rather than quoting generic rates."
  },
  {
    "q": "What do we need for Germany specifically?",
    "a": "Plan for an EU or German VAT setup as applicable, German-language listings and customer care, EU textile labelling, and packaging producer-responsibility registration (VerpackG/LUCID). We map them for your range before approaching buyers."
  },
  {
    "q": "What categories fit Breuninger best?",
    "a": "Premium and designer fashion, shoes, accessories, beauty and lifestyle lines with a clear brand story and price architecture. Undifferentiated fast fashion rarely fits; if your range does not match the edit, we will tell you before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually fit and fabric information: vague sizing, no model measurements, thin imagery, or price architecture that loses against established labels. Premium shoppers return what they cannot judge, and skip what they cannot trust."
  },
  {
    "q": "Who handles fulfilment and returns?",
    "a": "That depends on the model agreed with Breuninger, but service standards are department-store grade either way, and fashion returns in Germany are structurally high. We coordinate dispatch, returns and care monitoring, and price the returns rate in from the start."
  },
  {
    "q": "Who owns the brand presence and catalogue?",
    "a": "You do, always. Your brand, catalogue, imagery and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Breuninger alongside Zalando and our own store?",
    "a": "Yes. One catalogue and stock pool can serve several German channels, with pricing and markdowns planned so channels do not undercut each other or damage premium positioning. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Brand selection"
  },
  {
    "icon": "fa-solid fa-bolt",
    "value": "Premium",
    "label": "German clientele"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Seasonal",
    "label": "Collection drops"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Full-price sell-through"
  }
];

const heroChecks = [
  "Honest model first: Breuninger is a curated premium department store, not an open marketplace — brand selection sits with its buyers, and we build the case rather than promise a listing",
  "Catalogue written in German for premium shoppers comparing fabric, fit and sizing, with imagery held to department-store standard",
  "Pricing modelled after commission or wholesale terms, fulfilment and fashion returns, so a strong season is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No brand case",
    "body": "Approaching Breuninger buyers with a generic deck and no premium positioning story, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance gaps",
    "body": "Missing textile labelling, fibre composition or packaging registration stalling brand setup."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Sizing buyers cannot trust",
    "body": "No size guide, model measurements or fit notes, so shoppers guess and return."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below premium bar",
    "body": "Flat packshots beside editorial department-store content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Markdown dependence",
    "body": "Sales only in sale periods because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Fulfilment promises broken",
    "body": "Dispatch and delivery times that do not match the premium service promised."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Season missed",
    "body": "New-season drops arriving after the buying and campaign window has closed."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "German fashion returns unplanned in pricing, turning a strong season into a loss."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Fit and fabric questions answered late or in English only, losing German shoppers."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero sizes sold out in season while slow colours tie up the stockroom."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow styles never marked down or re-presented, cash stuck in last season."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Accessories unattached",
    "body": "Bags, belts, shoes and beauty never merchandised with the outfit."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Breuninger Account Management",
    "body": "Brand case, range planning and the weekly trading rhythm once you are ranged.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "German titles, fabric and fit detail, sizing and imagery to premium standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Breuninger SEO & Discovery",
    "body": "Keyword research for how German premium shoppers search brands and styles.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Campaigns & Retail Media",
    "body": "Seasonal campaigns and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Season & Sale Management",
    "body": "New-season drops, sale periods and Christmas trading planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Editorial-grade imagery and content that holds its own beside designer labels.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Fit clarity, outfit attachment and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by style and season, plus a route across German premium channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from German premium shopper search behaviour",
      "Competitor label and price-architecture analysis in your category",
      "Category, labelling and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "German titles with brand, style and key fabric detail clear",
      "Fibre composition, care and country-of-origin information",
      "Size guides with model measurements and fit notes",
      "Copy written for shoppers comparing premium labels"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, fit",
      "Category placement matched to Breuninger's department edit",
      "Imagery standards for editorial comparison",
      "Seasonal architecture, core styles versus fashion drops"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by style, size and colour",
      "Returns-reason analysis feeding sizing and content fixes",
      "Slow style markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — brand file, range and presentation to buyers",
    "Catalogue maintenance, sizing and seasonal refreshes included",
    "Pricing and competitor monitoring across German premium retail"
  ],
  [
    "Customer service coordination in German within premium response standards",
    "Operational monitoring — dispatch, delivery performance and ratings",
    "Returns handling and root-cause tracking by style"
  ],
  [
    "Campaign and sale-period maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from German premium search behaviour",
    "Title optimization with brand and style terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable premium labels",
    "Seasonal content refreshed ahead of collection drops",
    "Competitor tracking across German fashion platforms"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Outfit and bundle pricing that attaches accessories"
  ],
  [
    "Campaign timing built around season launches, sale and Christmas",
    "Editorial-grade creative and copy for every campaign",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Markdown depth modelled against returns rate",
    "Channel-level budget split across Breuninger and other German channels",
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
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across German premium competitors"
  ],
  [
    "Textile labelling and packaging registration maintenance",
    "Season, sale and campaign calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "A folded shirt, wallet, glasses and shoe laid out flat",
    "title": "Premium accessories edit"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Skincare bottles and tubes arranged on white shelves",
    "title": "Beauty department"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Bracelets displayed on tall stands in a jewellery store",
    "title": "Jewellery & watches"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A hand holding a phone showing a fashion shopping app",
    "title": "Mobile premium shopping"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Rails of patterned dresses in a clothing store",
    "title": "Designer clothing rails"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare, perfume and a jade roller laid out flat",
    "title": "Beauty flat-lay content"
  },
  {
    "img": "/images/jwl-acquisition.webp",
    "alt": "A pearl necklace on a black display bust beside perfume",
    "title": "Fine jewellery presentation"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded neutral clothing packed in a cardboard box",
    "title": "Returns-ready operations"
  }
];

const creativeLists: string[][] = [
  [
    "Editorial hero imagery, not just packshots",
    "Fit and fabric detail graphics that prevent returns",
    "Size-guide and model-measurement visuals",
    "Lifestyle context for premium lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Seasonal campaign and sale creative",
    "Brand presentation maintained to department-store standard",
    "Short styling clips for feature-led pieces"
  ]
];

const journeyLabels = [
  "Browse the edit",
  "Fit & fabric check",
  "Size availability",
  "Repeat seasonal purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable premium labels",
      "Range architecture, core styles beside fashion heroes",
      "Markdown depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Fit, fabric and sizing clarity",
      "Hero sizes kept available in season"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive German customer care",
      "Delivery and returns promises kept",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal drops shoppers return for",
      "Accessory and beauty replenishment",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Sale period",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "German Fashion Calendar",
    "items": [
      "Spring/summer and autumn/winter drops, sale periods and Christmas planned ahead",
      "Ranges built around seasonal demand",
      "Stock and fulfilment planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Markdown cadence by style, not blanket cuts",
      "Price monitoring across German channels during sale"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for campaign windows",
      "Imagery and title refresh ahead of season",
      "New-collection support inside campaign traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Net margin after fees, fulfilment and returns",
      "Sell-through quality from campaign buyers",
      "Learnings fed into the next season plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Brand readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "German keyword research, competitor label analysis, plus a margin model with fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the German fashion calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, sizing and imagery before pushing campaigns."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal campaigns and visibility timed to collection drops, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent German channels."
  }
];

const fitRows = [
  {
    "goal": "Get ranged and launch",
    "fit": "Brand readiness — positioning case, range plan and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — sizing, fabric detail, imagery and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Breuninger SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus campaigns, in that order."
  },
  {
    "goal": "Win the season",
    "fit": "Stock, content and campaign planning for collection drops and Christmas."
  },
  {
    "goal": "Protect ratings",
    "fit": "German customer care, dispatch discipline and returns promises kept."
  },
  {
    "goal": "Clear slow styles",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across Germany",
    "fit": "Multi-channel strategy across Breuninger, Zalando and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "German Premium Focus",
    "body": "Breuninger shoppers compare on brand, fabric and fit, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Ranging sits with Breuninger's buyers; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Sizing Discipline",
    "body": "Fit information treated as conversion and returns work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat premium buying."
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
    "body": "Net margin after fees and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Breuninger alongside Zalando and your own store, with pricing kept in harmony."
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
    "name": "Atelier Lumen",
    "sub": "Breuninger — premium womenswear",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Neutral clothing hanging on a rail in a bright studio",
    "gallery": "Atelier Lumen seasonal edit",
    "challenge": "Beautiful product, thin content: no fit notes and imagery that lost beside designer labels.",
    "services": "Catalogue, imagery and season planning.",
    "strategy": "Rebuild listings in German with sizing and fabric detail, then plan the season drop a quarter out.",
    "result": "Conversion and full-price sell-through up, with size returns down.",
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
    "name": "Sabaa Beauty",
    "sub": "Breuninger — premium beauty",
    "img": "/images/bty-acquisition.webp",
    "alt": "Hands holding an open compact powder mirror",
    "gallery": "Sabaa beauty department content",
    "challenge": "Slow shades tying up cash and seasonal beauty moments missed because drops were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Shade-level markdown cadence, seasonal ranges planned ahead, and gift sets on aged stock.",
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
    "name": "Maison Verre",
    "sub": "Breuninger — jewellery & accessories",
    "img": "/images/jwl-insight-retention.webp",
    "alt": "A gold pendant necklace on a white display bust",
    "gallery": "Maison Verre gifting edit",
    "challenge": "Sales only in sale periods, with accessories unattached and hero pieces unavailable at Christmas.",
    "services": "Merchandising, availability and campaigns.",
    "strategy": "Outfit attachment, gifting-season availability planning, and campaign timing matched to the fashion calendar.",
    "result": "Steadier full-price sales and larger baskets through Christmas.",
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
    <div className="brn-card-head">
      <span className="brn-tile brn-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="brn-list-card">
      <div className="brn-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BreuningerSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero brn-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Breuninger Seller Management</Pill>
              <h1>Breuninger Seller Management for Premium Brands in Germany</h1>
              <p className="lead">Breuninger is Germany's premium department store — fashion, beauty and lifestyle curated by buyers rather than opened to every seller. Brand fit, presentation standard and seasonal relevance decide who is ranged, and fit and fabric clarity decide who sells. We prepare brands for that bar and run the catalogue like a premium concession, season after season.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row brn-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Breuninger audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="brn-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="A fashion store interior with rails of colourful clothing and a staircase"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="brn-hero-stats">
                {heroStats.map((s) => (
                  <div className="brn-hero-stat" key={s.label}>
                    <span className="brn-hero-stat-icon">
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
      <section className="section brn-page">
        <div className="container">
          <div className="brn-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Breuninger seller challenges we solve</h2>
            <p className="lead">Breuninger rewards brands that fit its premium edit and can service German shoppers at department-store standard. Most stalled brands have a positioning, sizing or imagery problem long before price is the issue.</p>
          </div>
          <div className="brn-prob-grid">
            {problems.map((pr) => (
              <article className="brn-prob-card" key={pr.title}>
                <span className="brn-tile brn-tile-orange brn-tile-lg">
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
      <section className="section section-soft brn-page">
        <div className="container">
          <div className="brn-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Breuninger services</h2>
            <p className="lead">Eight services covering the whole German premium operation. At Breuninger, brand selection, presentation and seasonal timing gate everything else, so that is where the work starts.</p>
          </div>
          <div className="brn-services-grid">
            {services.map((sv) => (
              <article className="brn-service-card" key={sv.num}>
                <p className="brn-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="brn-closing">Selling in Germany elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider German picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft brn-page">
        <div className="container">
          <div className="brn-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Hero-size availability in season and German-language service speed are the two things that most often hold a brand back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="brn-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Breuninger.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section brn-page">
        <div className="container">
          <div className="brn-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because buyer selection and premium comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="brn-ops-grid">
            {catalogCards.map((c) => (
              <article className="brn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="brn-closing">On the last few fashion brands we took on, most listings had no fit notes at all. Adding them is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft brn-page">
        <div className="container">
          <div className="brn-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Breuninger search &amp; organic visibility</h2>
            <p className="lead">Breuninger discovery mixes site search, department browsing, brand pages and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="brn-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  brn-page">
        <div className="container">
          <div className="brn-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Breuninger advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Breuninger centre on seasonal campaigns, sale periods and sponsored visibility where eligible. Timing them to the German fashion calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="brn-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft brn-page">
        <div className="container">
          <div className="brn-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in premium comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="brn-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="brn-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="brn-bullets-card">
            <div className="brn-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="brn-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section brn-page brn-navy">
        <div className="container">
          <div className="brn-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and at Breuninger, brand story, fit clarity and availability do much of the selling.</p>
          </div>
          <div className="brn-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="brn-journey-item">
                <h4 className="brn-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right brn-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="brn-conv-grid">
            {conversionCards.map((c) => (
              <article className="brn-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list brn-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="brn-closing brn-closing-navy">A brand that only trades in sale periods quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper markdowns.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  brn-page">
        <div className="container">
          <div className="brn-head">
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
      <section className="section brn-page">
        <div className="container">
          <div className="brn-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The German fashion calendar concentrates around spring/summer and autumn/winter drops, sale periods and Christmas. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="brn-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="brn-timeline-item">
                <h4 className="brn-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right brn-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="brn-ops-grid">
            {campaignCards.map((c) => (
              <article className="brn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="brn-closing">Season moments are won on catalogue and stock preparation, not last-minute markdowns. Treating a collection drop as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft brn-page">
        <div className="container">
          <div className="brn-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Breuninger growth process</h2>
            <p className="lead">Six steps. Brand fit, compliance and catalogue quality sit at the front, because nothing else can start until the brand is ranged and products are shoppable.</p>
          </div>
          <div className="brn-steps-grid">
            {steps.map((st) => (
              <article className="brn-step-card" key={st.num}>
                <p className="brn-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="brn-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section brn-page">
        <div className="container">
          <div className="brn-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Breuninger services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="brn-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`brn-compare-row${i % 2 === 1 ? " brn-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft brn-page">
        <div className="container">
          <div className="brn-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Breuninger</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="brn-why-grid">
            {whyUs.map((w) => (
              <article className="brn-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section brn-page">
        <div className="container">
          <div className="brn-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Breuninger results &amp; case studies</h2>
            <p className="lead">Three premium brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="brn-case-grid">
            {cases.map((c) => (
              <article className="brn-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="brn-case-sub">{c.sub}</p>
                <Image className="brn-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="brn-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="brn-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="brn-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="brn-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="brn-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="brn-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="brn-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row brn-case-btns">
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
      <section className="section brn-page">
        <div className="container">
          <div className="brn-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Breuninger FAQs</h2>
            <p className="lead">Eight questions that come up in most Breuninger conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section brn-page final-cta-blue brn-cta">
        <div className="container">
          <h2>Find out what your brand could do on Breuninger</h2>
          <p className="lead">Book a Breuninger audit. We will review brand readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row brn-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Breuninger audit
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
