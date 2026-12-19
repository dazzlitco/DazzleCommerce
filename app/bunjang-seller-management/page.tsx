import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Bunjang Seller Management Agency | Korean Secondhand & Resale Growth",
  description: "Bunjang (Bunjangteo) seller management in Korea: professional secondhand and resale shops, Korean listings, condition grading, safe payment, pricing and local-entity guidance.",
  alternates: { canonical: "https://dazzlecommerce.com/bunjang-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/bunjang-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Bunjang Seller Management Agency | Korean Secondhand & Resale Growth",
    description: "Bunjang (Bunjangteo) seller management in Korea: professional secondhand and resale shops, Korean listings, condition grading, safe payment, pricing and local-entity guidance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bunjang Seller Management Agency | Korean Secondhand & Resale Growth",
    description: "Bunjang (Bunjangteo) seller management in Korea: professional secondhand and resale shops, Korean listings, condition grading, safe payment, pricing and local-entity guidance.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign seller trade on Bunjang directly?",
    "a": "In practice, not easily. Accounts, identity and settlement, Korean-language chat and domestic delivery all assume a Korean footing, and professional volume normally means Korean business registration and tax compliance. Overseas resellers usually need a Korean entity or partner; we will say so plainly."
  },
  {
    "q": "What is Bunjang, exactly?",
    "a": "Bunjang, or Bunjangteo, is a major South Korean secondhand marketplace app for fashion, sneakers, electronics, collectibles and general used goods, with individual sellers, professional shops, in-app chat and safe-payment options."
  },
  {
    "q": "Is Bunjang right for a new-product brand?",
    "a": "Usually not as a primary channel. Buyers come for pre-owned, vintage, sold-out and bargain items. It can suit outlet, returns, vintage or resale arms, but a full-price brand range generally belongs on Coupang, Naver, Musinsa or Zigzag first."
  },
  {
    "q": "How do Bunjang fees work?",
    "a": "Keep it general: costs depend on how you sell and which services you use — safe payment, advertising or shop tools where offered — plus delivery and any returns. Terms change, so we model margin per item on your current account terms rather than quoting a fixed tariff."
  },
  {
    "q": "How do you handle condition and authenticity?",
    "a": "Grade every unit, photograph flaws, state what was tested and what is included, and never list what you cannot stand behind. Counterfeit or misdescribed goods risk account action and legal trouble in Korea; authentication routes should be used where the category demands it."
  },
  {
    "q": "Who handles delivery and disputes?",
    "a": "The seller, through Korean domestic delivery and in-app processes. Fast dispatch, tracked parcels, honest condition notes and quick Korean replies prevent most disputes; the rest need evidence, not argument."
  },
  {
    "q": "Who owns the Bunjang shop and reviews?",
    "a": "The Korean account holder — another reason partner arrangements need clear contracts. We operate with the access you grant, and your inventory data and documentation stay with you."
  },
  {
    "q": "Can you run Bunjang alongside KREAM and Joonggonara?",
    "a": "Yes, with care: one unique item cannot be sold twice. We run single-unit inventory control across Korean resale channels so a sale anywhere delists it everywhere. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-bolt",
    "value": "Bunjangteo",
    "label": "Korean secondhand"
  },
  {
    "icon": "fa-solid fa-people-group",
    "value": "C2C-led",
    "label": "Shops & individuals"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Trust-first",
    "label": "Safe payment"
  },
  {
    "icon": "fa-solid fa-box-open",
    "value": "One of one",
    "label": "Unique inventory"
  }
];

const heroChecks = [
  "Honest model first: Bunjang is Korean, Korean-language and largely C2C — a Korean account, local settlement, domestic delivery and, for professional selling, Korean business registration and tax handling are normally needed",
  "Every item graded, photographed and described as the one unit it is, with flaws shown before a buyer has to ask",
  "Pricing modelled after platform and payment costs where they apply, delivery, returns and dead stock, so fast turnover is also profitable"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No Korean footing",
    "body": "Trying to trade from overseas with no account route, settlement or domestic delivery."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Brand-store expectations",
    "body": "Uploading a new-product catalogue to buyers hunting pre-owned bargains."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Missing Korean brand, model, size and condition terms in every listing."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photos that hide flaws",
    "body": "Filtered shots with no defect close-ups, so chat and disputes do the inspection."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Condition graded generously",
    "body": "Like-new claims on worn items, destroying reviews one parcel at a time."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing by hope",
    "body": "No sold-price research, so stock sits or sells too cheap in an hour."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Slow chat replies",
    "body": "Korean buyers asking size and condition questions and buying elsewhere."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns and disputes",
    "body": "Misdescription and poor packing turning margin into refunds."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Unsafe payment habits",
    "body": "Moving off safe payment and inviting fraud on high-value items."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Double-selling unique stock",
    "body": "The same sneakers listed everywhere, sold twice, cancelled once too often."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No ageing view",
    "body": "Dead stock never repriced or rephotographed, cash stuck on shelves."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No shop identity",
    "body": "Random listings with no specialism, reviews or reason to follow the shop."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Bunjang Shop Management",
    "body": "Professional shop setup through your Korean entity or partner and the daily trading rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Inventory Management",
    "body": "Single-unit Korean listings, condition grading and delist-everywhere inventory control."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Bunjang SEO & Discovery",
    "body": "Korean brand, model and size keyword research for search and category browsing.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Advertising",
    "body": "Boosts and shop visibility where offered, tested against margin per item.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Trend Management",
    "body": "Sneaker drops, fashion seasons, Chuseok and year-end resale peaks planned ahead."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Honest condition photography that answers questions before chat starts.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Trust Optimization",
    "body": "Safe payment, grading clarity and fast replies that close hesitant buyers.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Turnover by category and age, plus a route across Korean resale channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Sold-price research by brand, model, size and condition",
      "Competitor shop and listing analysis in your specialism",
      "Category, prohibited-item and authenticity mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Korean titles with brand, model, size and condition clear",
      "Flaws, testing, inclusions and measurements stated plainly",
      "Delivery method, charges and returns explained up front",
      "Copy written for Korean resale buyers, not translated"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "One listing per physical unit, always",
      "Category placement matched to Bunjang architecture",
      "Condition and detail photography standards",
      "Shop architecture, specialisms versus general stock"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Turnover tracking by category, brand and age",
      "Dispute-reason analysis feeding grading fixes",
      "Repricing and rephotography cycle for aged items",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Shop management — account file, specialism and presentation",
    "Single-unit inventory and delisting control included",
    "Sold-price and competitor monitoring across Korean resale"
  ],
  [
    "Korean chat and customer service within response standards",
    "Operational monitoring — dispatch, tracking, reviews",
    "Disputes and returns handling tracked by cause"
  ],
  [
    "Boost and visibility maintenance where offered",
    "Reporting on turnover, disputes and net margin",
    "Daily optimization prioritised by stock age and value"
  ]
];

const organicLists: string[][] = [
  [
    "Korean keyword research from resale search behaviour",
    "Titles with brand, model and size up front",
    "Attribute completeness, which feeds filtering"
  ],
  [
    "Category placement done properly for every unit",
    "Honest hero photography as a click-through factor",
    "Reviews, response speed and freshness as visibility inputs"
  ],
  [
    "Price position against recent Korean sold prices",
    "Listings refreshed ahead of trend and season peaks",
    "Competitor tracking across Bunjang, KREAM and Joonggonara"
  ]
];

const paidLists: string[][] = [
  [
    "Boost selection by margin, age and demand",
    "Shop visibility where offered, tested by category",
    "Bundle offers only where items genuinely belong together"
  ],
  [
    "Timing built around drops, seasons and year-end",
    "Clean condition creative for every promoted item",
    "High-value items separated from fast-turnover stock"
  ],
  [
    "Price cuts modelled against acquisition cost and fees",
    "Budget split across Korean resale channels",
    "Promotion measured against net margin, not views"
  ]
];

const healthLists: string[][] = [
  [
    "Reviews, chat response and dispute monitoring",
    "Listing status — removed, flagged or prohibited items",
    "Dispatch and delivery performance tracking"
  ],
  [
    "Returns and dispute tracking with cause analysis",
    "Stock age and turnover monitoring by category",
    "Sold-price monitoring across Korean resale"
  ],
  [
    "Authenticity and prohibited-item compliance",
    "Korean holiday and trend calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Folded shirt, wallet, glasses, watch and shoe flat lay",
    "title": "Fashion condition flat lays"
  },
  {
    "img": "/images/tvv-flatlay.webp",
    "alt": "Laptop, phone, earbuds and tablet arranged on white",
    "title": "Electronics testing shots"
  },
  {
    "img": "/images/ebay-tile-scale.webp",
    "alt": "Yellow tape measure and rulers on a white background",
    "title": "Measurements buyers trust"
  },
  {
    "img": "/images/ebay-tile-swatches.webp",
    "alt": "Coloured textile and material samples side by side",
    "title": "Fabric & colour detail"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold jewellery displayed on stands in a boutique",
    "title": "Jewellery & collectibles"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "Headphones and small speakers on wooden shelving",
    "title": "Audio & gadgets"
  },
  {
    "img": "/images/trk-packing.webp",
    "alt": "Seller packing a parcel beside a laptop and checklist",
    "title": "Careful dispatch"
  },
  {
    "img": "/images/tsb-packing.webp",
    "alt": "Hands taping a cardboard parcel for delivery",
    "title": "Tracked Korean delivery"
  }
];

const creativeLists: string[][] = [
  [
    "Daylight hero photos of the actual unit",
    "Flaw, wear and label close-ups, unfiltered",
    "Size, measurement and fit graphics",
    "What-is-included shots for every item"
  ],
  [
    "Serial, tag and authenticity detail where relevant",
    "Tested-and-working evidence for electronics",
    "Consistent shop presentation buyers recognise",
    "Short condition clips for high-value pieces"
  ]
];

const journeyLabels = [
  "Search or browse",
  "Condition check",
  "Chat & safe pay",
  "Follow the shop"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against recent Korean sold prices",
      "Specialist range beside fast-turnover stock",
      "Price cuts planned by age, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Photos of the actual unit, flaws included",
      "Size, condition and inclusion clarity",
      "Availability kept honest across channels"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Reviews and fast Korean chat replies",
      "Safe payment encouraged, never avoided",
      "Dispute process handled with evidence"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Fresh stock buyers return for",
      "A specialism worth following",
      "Repeat buyers who trust your grading"
    ]
  }
];

const campaignTimeline = [
  "Source",
  "Grade & price",
  "List",
  "Trend peak",
  "Year-end",
  "Clear aged stock"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Korean Resale Calendar",
    "items": [
      "Fashion seasons, sneaker drops, Chuseok and year-end planned ahead",
      "Stock sourced around Korean demand, not warehouse leftovers",
      "Dispatch capacity planned against peak orders"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Boosts and price moves with modelled net margin",
      "Ageing cadence by item, not blanket cuts",
      "Sold-price monitoring during trend spikes"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for drop and holiday windows",
      "Listing refresh ahead of peak",
      "High-value pieces supported inside peak traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, delivery and disputes",
      "Turnover quality from peak buyers",
      "Learnings fed into the next sourcing plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account route, specialism fit, grading, pricing, photography, delivery and disputes. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Korean sold-price research, competitor shop analysis, plus a margin model with fees and dead stock in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Korean resale seasons, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix grading, photography and inventory control before pushing visibility."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Boosts and fresh drops timed to trends, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Reviews, chat and disputes monitored weekly, then scaling — more categories, or adjacent resale channels."
  }
];

const fitRows = [
  {
    "goal": "Open a professional shop",
    "fit": "Korean account or partner route, grading system and inventory file."
  },
  {
    "goal": "Fix listings that do not sell",
    "fit": "Condition photography, Korean titles and sold-price pricing."
  },
  {
    "goal": "Improve discovery",
    "fit": "Bunjang SEO plus category placement and freshness."
  },
  {
    "goal": "Increase turnover",
    "fit": "Pricing plus trust plus visibility, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and dispatch planning for trend and holiday peaks."
  },
  {
    "goal": "Protect reviews",
    "fit": "Honest grading, fast chat and delivery promises kept."
  },
  {
    "goal": "Clear aged stock",
    "fit": "Repricing, rephotography and bundle offers for slow units."
  },
  {
    "goal": "Expand across Korea",
    "fit": "Single-unit control across Bunjang, KREAM and Joonggonara."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-bolt",
    "title": "Resale Focus",
    "body": "Bunjang buyers hunt the one right item at the right condition; we list for that behaviour."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About C2C Limits",
    "body": "Korean account, tax and delivery realities first, before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Real Korean Content",
    "body": "Listings and chat in natural Korean, at resale speed."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Reviews",
    "body": "Grading, packing and disputes monitored weekly, because reviews are the shop."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Single-Unit Discipline",
    "body": "One item, one listing, delisted everywhere the moment it sells."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sold prices, turnover and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, delivery and disputes — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Bunjang alongside KREAM and Joonggonara, without double-selling stock."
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
    "name": "Hongdae Vintage",
    "sub": "Bunjang — vintage fashion",
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Patterned vintage-style clothing on rails in a studio",
    "gallery": "Vintage grading rebuild",
    "challenge": "Great stock, generous grading: flaws hidden, slow chat and disputes eating the margin.",
    "services": "Grading, photography and shop operations.",
    "strategy": "Unit-level condition photos, sold-price pricing and fast Korean chat cover.",
    "result": "Turnover up and disputes down, with repeat buyers following the shop.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Turnover"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Yongsan Tech Resale",
    "sub": "Bunjang — electronics",
    "img": "/images/can-ind-electronics.webp",
    "alt": "Headphones and round speakers displayed in an audio shop",
    "gallery": "Electronics testing edit",
    "challenge": "Untested claims and missing inclusions, so buyers negotiated or walked away.",
    "services": "Listing operations, pricing and analytics.",
    "strategy": "Testing evidence, inclusion shots and age-based repricing.",
    "result": "Aged stock cleared faster and margin per unit improved.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Higher",
        "label": "Margin/unit"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      }
    ]
  },
  {
    "name": "Seongsu Sneaker Shop",
    "sub": "Bunjang — sneakers & streetwear",
    "img": "/images/usa-ind-fashion.webp",
    "alt": "Rails of streetwear and colourful clothing in a shop",
    "gallery": "Sneaker drop creative",
    "challenge": "The same pairs listed on three apps, sold twice twice, reviews suffering.",
    "services": "Inventory control, availability and promotions.",
    "strategy": "Single-unit control, drop timing and honest condition sets.",
    "result": "Steadier full-price resale and no double-sales through peak.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Full-price mix"
      },
      {
        "value": "Zero",
        "label": "Double sales"
      },
      {
        "value": "Higher",
        "label": "Review trust"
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
    <div className="bunj-card-head">
      <span className="bunj-tile bunj-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="bunj-list-card">
      <div className="bunj-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BunjangSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bunj-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Bunjang Seller Management</Pill>
              <h1>Bunjang Seller Management for Resale Sellers in Korea</h1>
              <p className="lead">Bunjang — Bunjangteo, the lightning marketplace — is one of South Korea's best-known secondhand platforms, where individuals and professional resale shops trade fashion, sneakers, electronics, collectibles and everyday goods, mostly one unique item at a time. It is a C2C trust game: condition honesty, fast Korean replies and safe-payment confidence decide who sells. We help professional resellers and vintage shops run that properly, at volume, without pretending it is a brand store.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bunj-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Bunjang audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bunj-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/tvv-warehouse.webp"
                  alt="Seller checking boxed pre-owned stock against a clipboard in a warehouse"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bunj-hero-stats">
                {heroStats.map((s) => (
                  <div className="bunj-hero-stat" key={s.label}>
                    <span className="bunj-hero-stat-icon">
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
      <section className="section bunj-page">
        <div className="container">
          <div className="bunj-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Bunjang seller challenges we solve</h2>
            <p className="lead">Bunjang rewards honest grading, fair sold-price pricing and fast Korean replies. Most stalled shops have a trust, language or inventory problem long before demand is the issue.</p>
          </div>
          <div className="bunj-prob-grid">
            {problems.map((pr) => (
              <article className="bunj-prob-card" key={pr.title}>
                <span className="bunj-tile bunj-tile-orange bunj-tile-lg">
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
      <section className="section section-soft bunj-page">
        <div className="container">
          <div className="bunj-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Bunjang services</h2>
            <p className="lead">Eight services covering the whole Korean resale operation. On Bunjang, local setup, grading and single-unit control gate everything else, so that is where the work starts.</p>
          </div>
          <div className="bunj-services-grid">
            {services.map((sv) => (
              <article className="bunj-service-card" key={sv.num}>
                <p className="bunj-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="bunj-closing">Reselling elsewhere in Korea too? See <Link href="/platforms/">all platforms we support</Link> for the wider Korean and global picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft bunj-page">
        <div className="container">
          <div className="bunj-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Chat speed and honest availability are the two things that most often hold a resale shop back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="bunj-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Bunjang.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section bunj-page">
        <div className="container">
          <div className="bunj-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work means one truthful listing per physical unit, because buyers judge condition photos and reviews before they judge price.</p>
          </div>
          <div className="bunj-ops-grid">
            {catalogCards.map((c) => (
              <article className="bunj-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bunj-closing">On the last few resale shops we took on, most listings never photographed the flaws. Fixing that is usually free trust and fewer disputes.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft bunj-page">
        <div className="container">
          <div className="bunj-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Bunjang search &amp; organic visibility</h2>
            <p className="lead">Bunjang discovery mixes search, categories, freshness and shop following. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="bunj-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  bunj-page">
        <div className="container">
          <div className="bunj-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Bunjang advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on Bunjang are modest by design — boosts and visibility where offered. Grading, price and chat speed matter more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="bunj-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft bunj-page">
        <div className="container">
          <div className="bunj-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Condition photography is the storefront for pre-owned goods. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="bunj-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="bunj-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="bunj-bullets-card">
            <div className="bunj-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="bunj-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section bunj-page bunj-navy">
        <div className="container">
          <div className="bunj-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Bunjang, trust, condition clarity and chat speed do much of the selling.</p>
          </div>
          <div className="bunj-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bunj-journey-item">
                <h4 className="bunj-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bunj-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bunj-conv-grid">
            {conversionCards.map((c) => (
              <article className="bunj-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bunj-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bunj-closing bunj-closing-navy">A shop that over-grades quietly trains buyers to dispute. Honest condition at a fair price is worth more than optimistic listings.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  bunj-page">
        <div className="container">
          <div className="bunj-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Reviews, disputes and dispatch performance affect buyer trust and shop standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section bunj-page">
        <div className="container">
          <div className="bunj-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Korean resale concentrates around fashion seasons, sneaker drops, Chuseok and year-end. Sourcing, grading and dispatch capacity around them decides a large share of the year.</p>
          </div>
          <div className="bunj-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="bunj-timeline-item">
                <h4 className="bunj-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bunj-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bunj-ops-grid">
            {campaignCards.map((c) => (
              <article className="bunj-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bunj-closing">Peak moments are won on stock and grading preparation, not last-minute price cuts. Treating a drop week as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft bunj-page">
        <div className="container">
          <div className="bunj-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Bunjang growth process</h2>
            <p className="lead">Six steps. Local setup, grading and inventory control sit at the front, because nothing else can start until the shop can trade and items are truthfully listed.</p>
          </div>
          <div className="bunj-steps-grid">
            {steps.map((st) => (
              <article className="bunj-step-card" key={st.num}>
                <p className="bunj-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="bunj-closing">Boosting misdescribed listings harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section bunj-page">
        <div className="container">
          <div className="bunj-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Bunjang services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="bunj-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`bunj-compare-row${i % 2 === 1 ? " bunj-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft bunj-page">
        <div className="container">
          <div className="bunj-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Bunjang</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="bunj-why-grid">
            {whyUs.map((w) => (
              <article className="bunj-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section bunj-page">
        <div className="container">
          <div className="bunj-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Bunjang results &amp; case studies</h2>
            <p className="lead">Three professional resale sellers in Korea with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="bunj-case-grid">
            {cases.map((c) => (
              <article className="bunj-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="bunj-case-sub">{c.sub}</p>
                <Image className="bunj-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="bunj-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="bunj-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bunj-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bunj-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bunj-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bunj-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bunj-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bunj-case-btns">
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
      <section className="section bunj-page">
        <div className="container">
          <div className="bunj-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Bunjang FAQs</h2>
            <p className="lead">Eight questions that come up in most Bunjang conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section bunj-page final-cta-blue bunj-cta">
        <div className="container">
          <h2>Find out what your shop could do on Bunjang</h2>
          <p className="lead">Book a Bunjang audit. We will review your Korean account route, grading, listing quality, pricing, photography, delivery and disputes, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row bunj-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Bunjang audit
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
