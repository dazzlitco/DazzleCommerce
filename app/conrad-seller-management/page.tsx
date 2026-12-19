import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Conrad Seller Management Agency | Germany Electronics & B2B Growth",
  description: "Conrad seller management for electronics and technical brands in Germany: curated marketplace onboarding, German catalogue and datasheet content, B2B pricing, compliance and fulfilment.",
  alternates: { canonical: "https://dazzlecommerce.com/conrad-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/conrad-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Conrad Seller Management Agency | Germany Electronics & B2B Growth",
    description: "Conrad seller management for electronics and technical brands in Germany: curated marketplace onboarding, German catalogue and datasheet content, B2B pricing, compliance and fulfilment.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Conrad Seller Management Agency | Germany Electronics & B2B Growth",
    description: "Conrad seller management for electronics and technical brands in Germany: curated marketplace onboarding, German catalogue and datasheet content, B2B pricing, compliance and fulfilment.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Conrad?",
    "a": "No. Conrad is a curated German electronics and technical sourcing platform, and seller acceptance, category access and range fit sit with Conrad. We prepare the assortment case, product data and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Conrad fees work?",
    "a": "Expect a category-dependent commission and possible service or fulfilment costs under the terms Conrad offers you; rates are agreed per seller and category rather than published as one flat tariff. We model net margin per SKU on the actual terms before any range is committed."
  },
  {
    "q": "What do we need for Germany specifically?",
    "a": "Plan for an EU or German VAT setup as applicable, German-language listings and customer care, and producer-responsibility registrations — packaging (VerpackG/LUCID), WEEE for electrical equipment and battery rules where relevant. We map them for your range before applying."
  },
  {
    "q": "What categories fit Conrad best?",
    "a": "Electronic components, automation, measurement, IT and networking, tools, energy and technical accessories with a clear specification story. Pure lifestyle gadgets without datasheets or compliance evidence usually struggle; we will say so before you spend on onboarding."
  },
  {
    "q": "Why are our products listed but not selling?",
    "a": "Usually product data: missing manufacturer part numbers, thin attributes, no datasheet, or German titles that do not match how buyers search. Technical buyers compare specifications first and abandon listings that withhold them."
  },
  {
    "q": "Who handles fulfilment and returns?",
    "a": "That depends on the model agreed with Conrad, but dispatch speed, stock accuracy and returns handling are monitored either way. We coordinate operations so delivery promises on the listing are kept, including for B2B orders."
  },
  {
    "q": "Who owns the Conrad account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Conrad alongside Amazon.de and our own store?",
    "a": "Yes. One product-data master can serve several German channels, with B2B and consumer pricing planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Seller onboarding"
  },
  {
    "icon": "fa-solid fa-bolt",
    "value": "Technical",
    "label": "Datasheet-led listings"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "B2B + B2C",
    "label": "German demand"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Availability & ratings"
  }
];

const heroChecks = [
  "Honest model first: Conrad seller access is curated, not open registration — we build the category-fit and compliance case, and Conrad decides who is accepted",
  "Catalogue written in German for engineers and buyers searching by part number, specification and application, with datasheets attached",
  "Pricing modelled after commission, fulfilment, returns and German EPR costs, so technical volume is also profitable volume"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching Conrad with a consumer deck and no technical range-fit case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance gaps",
    "body": "Missing CE, RoHS, WEEE, battery or packaging registrations stalling seller setup and listings."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Part numbers buyers cannot find",
    "body": "Titles without manufacturer part numbers, EANs or the German specification terms buyers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Datasheets missing",
    "body": "No datasheet, manual or CAD detail beside competitors who publish everything."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Attributes left empty",
    "body": "Voltage, tolerance, interface and compatibility fields blank, so filters never surface the product."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Fulfilment promises broken",
    "body": "Dispatch and delivery times that do not match what the listing promised B2B buyers."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Stock data stale",
    "body": "Availability shown for lines that are weeks away, cancelling orders and denting ratings."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Wrong-part returns caused by vague compatibility copy, unplanned in pricing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow technical support",
    "body": "Specification questions answered late or in English only, losing German buyers."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "B2B pricing ignored",
    "body": "One consumer price for everyone, with no quantity tiers for business orders."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow technical lines never repriced or re-presented, cash stuck in the wrong stock."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Accessories unattached",
    "body": "Cables, enclosures, power supplies and spares never merchandised with the main product."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Conrad Account Management",
    "body": "Onboarding case, assortment planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "German titles, attributes, datasheets and imagery completed to technical standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Conrad SEO & Discovery",
    "body": "Keyword and part-number research for how German engineers and buyers search.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaign and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "B2B & Seasonal Trading",
    "body": "Quantity pricing, project demand and the German trade calendar planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Product imagery, dimension drawings and specification graphics that prevent returns.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Compatibility clarity, accessory attachment and availability that complete orders.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and buyer type, plus a route across German channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword and part-number research from German buyer search behaviour",
      "Competitor assortment and price analysis in your category",
      "Category, compliance and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "German titles with brand, part number and key specification clear",
      "Full attributes, compatibility and what's-in-the-box detail",
      "Datasheets, manuals and safety documents attached",
      "Copy written for engineers comparing across German suppliers"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way buyers filter — rating, size, interface",
      "Category placement matched to Conrad's technical taxonomy",
      "EAN, MPN and manufacturer data kept consistent",
      "Core range versus project and seasonal lines separated"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "Slow line repricing and re-presentation cycle",
      "Continuous product-data updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, assortment and brand presentation",
    "Catalogue maintenance, datasheets and attribute refreshes included",
    "Pricing and competitor monitoring across German technical retail"
  ],
  [
    "Customer service coordination in German within response standards",
    "Operational monitoring — dispatch, delivery performance and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and campaign maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword and part-number research from German search behaviour",
    "Title optimization with product and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Datasheet and document completeness as a trust signal",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable German technical ranges",
    "Seasonal content refreshed ahead of trade peaks",
    "Competitor tracking across German marketplaces and distributors"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and consumables"
  ],
  [
    "Campaign timing built around German trade and seasonal demand",
    "Technical creative and copy for every campaign",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Channel-level budget split across Conrad and other German channels",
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
    "Pricing monitoring across German competitors"
  ],
  [
    "CE, WEEE, battery and packaging registration maintenance",
    "Campaign and trade-calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-insight-conversion.webp",
    "alt": "Shelves of boxed smart plugs and bulbs in an electronics store",
    "title": "Technical range presentation"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "Cables, chargers and a mouse packed in an organiser case",
    "title": "Cables & accessories"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A smartphone, mouse and stylus on a desk beside a keyboard",
    "title": "Specification comparison"
  },
  {
    "img": "/images/elc-insight-retention.webp",
    "alt": "Four orange braided USB cables against a blue background",
    "title": "Connectivity essentials"
  },
  {
    "img": "/images/uk-ind-b2b.webp",
    "alt": "A forklift moving pallets in a large warehouse aisle",
    "title": "B2B fulfilment readiness"
  },
  {
    "img": "/images/elc-insight-seo.webp",
    "alt": "A desk with a monitor, keyboard and headphones under pink light",
    "title": "IT & workplace range"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "title": "German retail operations"
  },
  {
    "img": "/images/aut-catalog.webp",
    "alt": "A classic car parked in a warehouse of shelved boxes",
    "title": "Workshop & automotive lines"
  }
];

const creativeLists: string[][] = [
  [
    "Clean hero imagery, not just packshots",
    "Dimension and specification graphics that prevent returns",
    "What's-in-the-box and compatibility visuals",
    "Application context for technical lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Datasheet and manual downloads on every listing",
    "Brand presentation maintained to Conrad standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search by part",
  "Specification check",
  "Availability check",
  "Repeat B2B order"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable German technical ranges",
      "Range architecture, core lines beside project heroes",
      "Quantity tiers planned, not improvised"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Specification and compatibility clarity",
      "Stock availability kept honest"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive German customer care",
      "Delivery promises kept for business buyers",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Reorder-friendly ranges buyers return for",
      "Accessory and consumable replenishment",
      "Quality that earns the second order"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Trade peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "German Trade Calendar",
    "items": [
      "Back-to-work, project season and year-end budgets planned ahead",
      "Ranges built around technical demand cycles",
      "Stock and fulfilment planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across German channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for campaign windows",
      "Imagery and title refresh ahead of peak",
      "New-line support inside campaign traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, fulfilment and returns",
      "Sell-through quality from campaign buyers",
      "Learnings fed into the next plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, range fit, product data, pricing, imagery, fulfilment and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "German keyword and part-number research, competitor assortment analysis, plus a margin model with fees and EPR costs in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the German trade calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, datasheets and specification detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to demand, scaled into B2B and consumer peaks."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent German channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — range-fit case, catalogue and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, datasheets, German titles and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Conrad SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Win B2B orders",
    "fit": "Quantity pricing, availability discipline and specification depth."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Protect ratings",
    "fit": "German customer care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Repricing cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across Germany",
    "fit": "Multi-channel strategy across Conrad, Amazon.de and your own store on one product-data plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "German Technical Focus",
    "body": "Conrad buyers compare on specification, part number and availability, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Conrad; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Product-Data Discipline",
    "body": "Attributes and datasheets treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat B2B buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Compliance Mapped Early",
    "body": "VAT, packaging, WEEE and battery obligations mapped before onboarding, not discovered mid-process."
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
    "body": "Conrad alongside Amazon.de and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Voltwerk Components",
    "sub": "Conrad — electronic components",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop and phone",
    "gallery": "Voltwerk datasheet rebuild",
    "challenge": "Strong range, thin data: no datasheets, empty attributes and titles missing part numbers.",
    "services": "Catalogue, product data and B2B pricing.",
    "strategy": "Rebuild listings in German with full attributes and documents, then add quantity tiers for business buyers.",
    "result": "Conversion and repeat B2B orders up, with wrong-part returns down.",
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
        "value": "More",
        "label": "Repeat orders"
      }
    ]
  },
  {
    "name": "Nordlicht Audio GmbH",
    "sub": "Conrad — audio & IT accessories",
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers arranged on slatted wooden shelving",
    "gallery": "Nordlicht range presentation",
    "challenge": "Sales only on promotions because full-price listings never earned visibility.",
    "services": "Merchandising, imagery and campaigns.",
    "strategy": "Specification-led content, accessory attachment and campaign timing matched to demand.",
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
        "label": "Visibility"
      }
    ]
  },
  {
    "name": "Praezision Werkzeug",
    "sub": "Conrad — tools & workshop equipment",
    "img": "/images/aut-insight-cro.webp",
    "alt": "A brake and suspension assembly mounted in a workshop",
    "gallery": "Praezision compatibility content",
    "challenge": "Compatibility questions and returns were eating margin on workshop lines.",
    "services": "Content, compatibility data and operations.",
    "strategy": "Compatibility tables, dimension graphics and German technical support within response standards.",
    "result": "Returns down and ratings steadier on core lines.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Returns rate"
      },
      {
        "value": "Higher",
        "label": "Ratings"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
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
    <div className="cnr-card-head">
      <span className="cnr-tile cnr-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="cnr-list-card">
      <div className="cnr-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ConradSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero cnr-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Conrad Seller Management</Pill>
              <h1>Conrad Seller Management for German Technical Brands</h1>
              <p className="lead">Conrad is Germany's technical sourcing platform — electronics, components, automation, IT and tools for business and consumer buyers — and seller access is curated rather than open. Category fit, product-data quality and German compliance decide who trades, and specification depth decides who sells. We prepare brands for that bar and run the catalogue like a German technical concession, B2B demand included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row cnr-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Conrad audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="cnr-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-acquisition.webp"
                  alt="A shopper browsing cameras and electronics in a brightly lit store aisle"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="cnr-hero-stats">
                {heroStats.map((s) => (
                  <div className="cnr-hero-stat" key={s.label}>
                    <span className="cnr-hero-stat-icon">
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
      <section className="section cnr-page">
        <div className="container">
          <div className="cnr-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Conrad seller challenges we solve</h2>
            <p className="lead">Conrad rewards brands whose range fits its technical taxonomy and whose data answers an engineer's questions. Most stalled sellers have an onboarding, product-data or compliance problem long before price is the issue.</p>
          </div>
          <div className="cnr-prob-grid">
            {problems.map((pr) => (
              <article className="cnr-prob-card" key={pr.title}>
                <span className="cnr-tile cnr-tile-orange cnr-tile-lg">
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
      <section className="section section-soft cnr-page">
        <div className="container">
          <div className="cnr-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Conrad services</h2>
            <p className="lead">Eight services covering the whole German technical operation. On Conrad, acceptance, specification depth and compliance gate everything else, so that is where the work starts.</p>
          </div>
          <div className="cnr-services-grid">
            {services.map((sv) => (
              <article className="cnr-service-card" key={sv.num}>
                <p className="cnr-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="cnr-closing">Selling in Germany elsewhere too? See <Link href="/amazon-agency/">Amazon</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft cnr-page">
        <div className="container">
          <div className="cnr-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Stock accuracy and German-language service speed are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="cnr-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Conrad.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section cnr-page">
        <div className="container">
          <div className="cnr-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and specification-led comparison both judge the listing before the buyer does.</p>
          </div>
          <div className="cnr-ops-grid">
            {catalogCards.map((c) => (
              <article className="cnr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cnr-closing">On the last few technical brands we took on, most listings had no datasheet attached. Adding one is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft cnr-page">
        <div className="container">
          <div className="cnr-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Conrad search &amp; organic visibility</h2>
            <p className="lead">Conrad discovery mixes part-number search, specification filters, category browsing and campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="cnr-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  cnr-page">
        <div className="container">
          <div className="cnr-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Conrad advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Conrad centre on campaigns, seasonal demand and sponsored visibility where eligible. Timing them to German trade demand matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="cnr-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft cnr-page">
        <div className="container">
          <div className="cnr-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in technical comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="cnr-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="cnr-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="cnr-bullets-card">
            <div className="cnr-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="cnr-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section cnr-page cnr-navy">
        <div className="container">
          <div className="cnr-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Conrad, specification clarity, price and availability do much of the selling.</p>
          </div>
          <div className="cnr-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="cnr-journey-item">
                <h4 className="cnr-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cnr-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cnr-conv-grid">
            {conversionCards.map((c) => (
              <article className="cnr-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list cnr-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="cnr-closing cnr-closing-navy">A brand that only trades on promotions quietly trains buyers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  cnr-page">
        <div className="container">
          <div className="cnr-head">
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
      <section className="section cnr-page">
        <div className="container">
          <div className="cnr-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The German technical calendar concentrates around back-to-work, project season, Black Friday and year-end budgets. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="cnr-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="cnr-timeline-item">
                <h4 className="cnr-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cnr-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cnr-ops-grid">
            {campaignCards.map((c) => (
              <article className="cnr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cnr-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating year-end B2B demand as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft cnr-page">
        <div className="container">
          <div className="cnr-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Conrad growth process</h2>
            <p className="lead">Six steps. Acceptance, compliance and product-data quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="cnr-steps-grid">
            {steps.map((st) => (
              <article className="cnr-step-card" key={st.num}>
                <p className="cnr-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="cnr-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section cnr-page">
        <div className="container">
          <div className="cnr-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Conrad services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="cnr-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`cnr-compare-row${i % 2 === 1 ? " cnr-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft cnr-page">
        <div className="container">
          <div className="cnr-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Conrad</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="cnr-why-grid">
            {whyUs.map((w) => (
              <article className="cnr-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section cnr-page">
        <div className="container">
          <div className="cnr-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Conrad results &amp; case studies</h2>
            <p className="lead">Three German technical brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="cnr-case-grid">
            {cases.map((c) => (
              <article className="cnr-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="cnr-case-sub">{c.sub}</p>
                <Image className="cnr-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="cnr-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="cnr-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="cnr-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="cnr-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="cnr-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="cnr-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="cnr-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row cnr-case-btns">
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
      <section className="section cnr-page">
        <div className="container">
          <div className="cnr-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Conrad FAQs</h2>
            <p className="lead">Eight questions that come up in most Conrad conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section cnr-page final-cta-blue cnr-cta">
        <div className="container">
          <h2>Find out what your brand could do on Conrad</h2>
          <p className="lead">Book a Conrad audit. We will review onboarding readiness, range fit, product data, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row cnr-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Conrad audit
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
