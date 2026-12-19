import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "AIVI (formerly 6thStreet) Seller Management | Gulf Fashion",
  description: "AIVI seller management for fashion and beauty brands in the Gulf — 6thStreet rebranded in 2026. Apparel Group brand acceptance, bilingual catalogue, returns.",
  alternates: { canonical: "https://dazzlecommerce.com/6thstreet-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/6thstreet-seller-management/",
    siteName: "Dazzle Commerce",
    title: "AIVI (formerly 6thStreet) Seller Management | Gulf Fashion",
    description: "AIVI seller management for fashion and beauty brands in the Gulf — 6thStreet rebranded in 2026. Apparel Group brand acceptance, bilingual catalogue, returns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AIVI (formerly 6thStreet) Seller Management | Gulf Fashion",
    description: "AIVI seller management for fashion and beauty brands in the Gulf — 6thStreet rebranded in 2026. Apparel Group brand acceptance, bilingual catalogue, returns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is 6thStreet now called AIVI?",
    "a": "Yes. Apparel Group rebranded 6thStreet to AIVI in 2026, and 6thstreet.com now redirects to aivi.com. It is the same Gulf fashion and beauty destination under a new name, not a separate marketplace, so brand acceptance, catalogue and trading you knew as 6thStreet now happen under AIVI."
  },
  {
    "q": "Can anyone start selling on AIVI?",
    "a": "No. AIVI is Apparel Group's curated Gulf fashion and beauty destination, built around accepted brands rather than open seller sign-up. Brand acceptance, category access and range fit sit with AIVI. We prepare the brand case, catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do AIVI fees work?",
    "a": "Expect category-dependent commission and possible fulfilment or service costs under the terms AIVI offers you; rates are agreed per brand and category rather than published as one flat tariff. We model net margin per style on the actual terms, returns included, before any range is committed."
  },
  {
    "q": "What do we need for the Gulf specifically?",
    "a": "Plan for local entity or partner arrangements as applicable, Arabic and English listings, size and care information Gulf shoppers expect, and local stock for fast delivery and painless exchanges. We map them for your range before applying."
  },
  {
    "q": "What categories fit AIVI best?",
    "a": "Fashion, footwear, bags, beauty and accessories with a recognisable brand story and seasonal range discipline. Unbranded commodity lines rarely fit a curated fashion edit; we will say so before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually size and trust clarity: missing size guides, fabric detail or model information, weak imagery beside established brands, or delivery terms that lose the comparison. Gulf fashion shoppers check fit before price."
  },
  {
    "q": "Who handles delivery and returns?",
    "a": "That depends on the model agreed with AIVI, but fast delivery and easy size exchanges set the bar in Gulf fashion. We coordinate operations so the promise on the listing matches the experience at the door."
  },
  {
    "q": "Who owns the AIVI account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run AIVI alongside Namshi and Ounass?",
    "a": "Yes. One bilingual catalogue and stock pool can serve several Gulf fashion channels, with pricing and promotions planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shirt",
    "value": "Curated",
    "label": "Brand acceptance"
  },
  {
    "icon": "fa-solid fa-bag-shopping",
    "value": "Apparel Group",
    "label": "Gulf fashion reach"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Arabic + English",
    "label": "Bilingual catalogue"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Steadier",
    "label": "Season sell-through"
  }
];

const heroChecks = [
  "Honest model first: AIVI is a curated Apparel Group fashion edit — brand fit and range presentation decide acceptance, and AIVI makes that call",
  "Catalogue written in Arabic and English for shoppers comparing size, fabric and brand, with delivery and exchange promises kept honest",
  "Pricing modelled after commission, fulfilment and fashion returns, so a Ramadan or White Friday peak is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No brand-acceptance strategy",
    "body": "Approaching AIVI with a generic deck and no brand-fit or range case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance gaps",
    "body": "Missing Arabic labelling, size data or brand documentation stalling setup."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "English-only listings",
    "body": "Arabic-speaking shoppers unable to find or trust styles described in one language."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles shoppers cannot search",
    "body": "Brand jargon instead of the style, fabric and occasion terms shoppers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below fashion bar",
    "body": "Thin image sets beside rich editorial content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only during sale events because full-price styles never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Delivery and exchange times that do not match what the listing promised."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "Ramadan, Eid and White Friday arriving with no stock, content or promo plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Size exchanges and changed-mind returns unplanned in pricing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Sizing and delivery questions answered late or in one language only."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero sizes out of stock in peak while slow colours tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Outfits unattached",
    "body": "Shoes, bags and accessories never merchandised with the main style."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "AIVI Account Management",
    "body": "Brand-acceptance case, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Bilingual titles, size and fabric data and imagery completed to fashion standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "AIVI SEO & Discovery",
    "body": "Keyword research for how Gulf shoppers search styles in Arabic and English.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Sale events and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Ramadan, Eid and White Friday planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Editorial-grade imagery and size graphics that survive comparison.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Size clarity, outfit attachment and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by style, size and season, plus a route across Gulf fashion channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Arabic and English shopper search behaviour",
      "Competitor range and price analysis in your category",
      "Category, size and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Bilingual titles with brand, style and fabric clear",
      "Full size guides, model measurements and care detail",
      "Delivery, exchange and returns information stated plainly",
      "Copy written for shoppers comparing across Gulf fashion retail"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, fit",
      "Category placement matched to AIVI range architecture",
      "Imagery and content standards for fashion comparison",
      "Seasonal architecture, core styles versus promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by style, size and price band",
      "Returns-reason analysis feeding listing fixes",
      "End-of-season markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — acceptance file, range and brand presentation",
    "Catalogue maintenance, bilingual content and seasonal refreshes included",
    "Pricing and competitor monitoring across Gulf fashion retail"
  ],
  [
    "Customer service coordination in Arabic and English",
    "Operational monitoring — dispatch, delivery, exchanges and ratings",
    "Returns handling and root-cause tracking by style and size"
  ],
  [
    "Promotion and sale-event maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Arabic and English shopper search behaviour",
    "Title optimization with style and fabric terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable Gulf fashion ranges",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across Gulf fashion marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Sale-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that completes outfits and lifts basket size"
  ],
  [
    "Campaign timing built around Ramadan, Eid and White Friday",
    "Editorial-grade creative and copy in both languages",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns and delivery costs",
    "Channel-level budget split across AIVI and other Gulf channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant styles",
    "Dispatch, delivery and exchange performance tracking"
  ],
  [
    "Returns tracking with cause analysis by size and style",
    "Stock and sell-through monitoring by size curve and season",
    "Pricing monitoring across Gulf fashion competitors"
  ],
  [
    "Labelling and product-data maintenance",
    "Ramadan and White Friday calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of a shirt, wallet, glasses and accessories styled for a shoot",
    "title": "Styled flat lays"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Folded sweater, sunglasses, cap and sneakers on a pink background",
    "title": "Seasonal edits"
  },
  {
    "img": "/images/dub-ind-fashion.webp",
    "alt": "Rails of rust and orange garments in a boutique",
    "title": "Occasion & evening"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Bracelets and jewellery arranged on display stands in a boutique",
    "title": "Jewellery & accessories"
  },
  {
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Colourful clothing rails inside a bright fashion store",
    "title": "New-season rails"
  },
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "Creator filming a fashion video on a camera at home",
    "title": "Creator & social content"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing packed into a box ready for delivery or return",
    "title": "Exchanges & returns"
  },
  {
    "img": "/images/sft-acquisition-2.webp",
    "alt": "A pair of running shoes on a plain background",
    "title": "Footwear & sneakers"
  }
];

const creativeLists: string[][] = [
  [
    "Editorial hero imagery, not just packshots",
    "Size-guide and fit graphics that prevent returns",
    "Fabric, detail and what's-included visuals",
    "On-model context for fashion lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Ramadan and Eid campaign creative in both languages",
    "Brand presentation maintained to fashion standard",
    "Short styling clips for hero styles"
  ]
];

const journeyLabels = [
  "Search",
  "Size & fit check",
  "Brand check",
  "Repeat season order"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Gulf fashion ranges",
      "Range architecture, core styles beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Size, fabric and fit clarity in both languages",
      "Hero-size availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive bilingual customer care",
      "Delivery and exchange promises kept",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal drops shoppers return for",
      "Outfit and accessory replenishment",
      "Quality that earns the next season order"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & acceptance",
  "Catalogue ready",
  "Season launch",
  "Ramadan peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Gulf Fashion Calendar",
    "items": [
      "Ramadan, Eid, back-to-school and White Friday planned ahead",
      "Ranges built around occasion and gifting demand",
      "Stock and delivery capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by style and size, not blanket cuts",
      "Price monitoring across Gulf channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-drop support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, delivery and returns",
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
    "body": "Acceptance readiness, brand fit, catalogue quality, pricing, imagery, delivery and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Arabic and English keyword research, competitor range analysis, plus a margin model with fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Gulf fashion calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, bilingual content and size detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Sale events and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent Gulf channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Acceptance readiness — brand-fit case, range plan and bilingual catalogue."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — size data, imagery and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "AIVI SEO in Arabic and English plus category placement."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for Ramadan and White Friday."
  },
  {
    "goal": "Protect ratings",
    "fit": "Bilingual customer care, delivery discipline and exchange promises kept."
  },
  {
    "goal": "Clear end-of-season styles",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across the Gulf",
    "fit": "Multi-channel strategy across AIVI, Namshi and Ounass on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-shirt",
    "title": "Gulf Fashion Focus",
    "body": "Shoppers compare on brand, size and fabric first, and we build bilingual listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with AIVI and Apparel Group; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Bilingual by Default",
    "body": "Arabic and English catalogue and care treated as conversion work, not translation admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates fashion buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Gulf Calendar Discipline",
    "body": "Ramadan, Eid and White Friday planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through by size curve, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, delivery and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "AIVI alongside Namshi and Ounass, with catalogue and pricing kept in harmony."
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
    "name": "Atelier Noura",
    "sub": "6thStreet (now AIVI) — womenswear",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Rail of neutral-toned garments in a bright clothing studio",
    "gallery": "Atelier Noura bilingual rebuild",
    "challenge": "Strong styles, thin content: English-only listings with no size guide beside established brands.",
    "services": "Catalogue, imagery and peak planning.",
    "strategy": "Rebuild listings in Arabic and English with full size and fabric detail, then plan Ramadan stock a quarter out.",
    "result": "Conversion and peak sell-through up, with fewer size returns.",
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
    "name": "Sahara Denim",
    "sub": "6thStreet (now AIVI) — denim & casual",
    "img": "/images/daraz-case-aurelia.webp",
    "alt": "A model in a white t-shirt and denim shorts in a photo studio",
    "gallery": "Sahara seasonal range edit",
    "challenge": "Slow sizes tying up cash and Eid moments missed because drops were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Size-level markdown cadence, seasonal drops planned ahead, and bundle offers on aged stock.",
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
        "label": "Repeat shoppers"
      }
    ]
  },
  {
    "name": "Mira Accessories",
    "sub": "6thStreet (now AIVI) — bags & accessories",
    "img": "/images/fsh-conversion.webp",
    "alt": "Two shoppers comparing a fashion product on a phone with a payment card in hand",
    "gallery": "Mira Accessories sale-event creative",
    "challenge": "Sales only on sale events, with outfit attachment missing and hero styles unavailable in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Outfit attachment, peak availability planning, and promotion timing matched to the Gulf calendar.",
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
    <div className="sth-card-head">
      <span className="sth-tile sth-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="sth-list-card">
      <div className="sth-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SixthStreetSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero sth-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">AIVI Seller Management</Pill>
              <h1>AIVI (formerly 6thStreet) Seller Management for Fashion Brands in the Gulf</h1>
              <p className="lead">AIVI is the new name for 6thStreet: Apparel Group rebranded its Gulf fashion and beauty destination in 2026, and 6thstreet.com now redirects to aivi.com. The business behind the name is the same — a curated edit of accepted brands rather than an open marketplace. Brand fit, seasonal range presentation and bilingual content decide who trades, and size clarity plus easy exchanges decide who sells. We prepare brands for that bar and run the catalogue like a Gulf fashion concession, Ramadan and White Friday included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sth-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an AIVI audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sth-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Rails of colourful garments in a fashion boutique with garment sketches on the wall"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="sth-hero-stats">
                {heroStats.map((s) => (
                  <div className="sth-hero-stat" key={s.label}>
                    <span className="sth-hero-stat-icon">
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
      <section className="section sth-page">
        <div className="container">
          <div className="sth-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>AIVI seller challenges we solve</h2>
            <p className="lead">AIVI rewards brands that fit its curated fashion architecture and can present a seasonal range properly in both languages. Most stalled brands have an acceptance, size-data or returns problem long before price is the issue.</p>
          </div>
          <div className="sth-prob-grid">
            {problems.map((pr) => (
              <article className="sth-prob-card" key={pr.title}>
                <span className="sth-tile sth-tile-orange sth-tile-lg">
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
      <section className="section section-soft sth-page">
        <div className="container">
          <div className="sth-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our AIVI services</h2>
            <p className="lead">Eight services covering the whole Gulf fashion operation. On AIVI, brand acceptance, bilingual catalogue depth and returns discipline gate everything else, so that is where the work starts.</p>
          </div>
          <div className="sth-services-grid">
            {services.map((sv) => (
              <article className="sth-service-card" key={sv.num}>
                <p className="sth-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="sth-closing">Selling fashion in the Gulf elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider regional picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft sth-page">
        <div className="container">
          <div className="sth-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Hero-size availability in peak and delivery and exchange reliability are the two things that most often hold a brand back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="sth-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to AIVI.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section sth-page">
        <div className="container">
          <div className="sth-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated brand acceptance and fit-led comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="sth-ops-grid">
            {catalogCards.map((c) => (
              <article className="sth-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sth-closing">On the last few fashion brands we took on, most listings had no size guide. Adding one in both languages is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft sth-page">
        <div className="container">
          <div className="sth-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>AIVI search &amp; organic visibility</h2>
            <p className="lead">AIVI discovery mixes site search in two languages, category browsing, sale events and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="sth-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  sth-page">
        <div className="container">
          <div className="sth-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>AIVI advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around AIVI centre on sale events, Ramadan and Eid campaigns and sponsored visibility where eligible. Timing them to the Gulf fashion calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="sth-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft sth-page">
        <div className="container">
          <div className="sth-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in fashion comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="sth-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="sth-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="sth-bullets-card">
            <div className="sth-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="sth-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section sth-page sth-navy">
        <div className="container">
          <div className="sth-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on AIVI, size clarity, brand presentation and exchange ease do much of the selling.</p>
          </div>
          <div className="sth-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="sth-journey-item">
                <h4 className="sth-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sth-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sth-conv-grid">
            {conversionCards.map((c) => (
              <article className="sth-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list sth-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="sth-closing sth-closing-navy">A brand that only trades during sale events quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  sth-page">
        <div className="container">
          <div className="sth-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns outcomes affect shopper trust and brand standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section sth-page">
        <div className="container">
          <div className="sth-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Gulf fashion calendar concentrates around Ramadan, Eid, back-to-school and White Friday. Planning range, stock and delivery capacity around them decides a large share of the year.</p>
          </div>
          <div className="sth-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="sth-timeline-item">
                <h4 className="sth-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sth-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sth-ops-grid">
            {campaignCards.map((c) => (
              <article className="sth-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sth-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Ramadan as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft sth-page">
        <div className="container">
          <div className="sth-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our AIVI growth process</h2>
            <p className="lead">Six steps. Brand acceptance, range fit and bilingual catalogue quality sit at the front, because nothing else can start until the brand is approved and styles are shoppable.</p>
          </div>
          <div className="sth-steps-grid">
            {steps.map((st) => (
              <article className="sth-step-card" key={st.num}>
                <p className="sth-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="sth-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section sth-page">
        <div className="container">
          <div className="sth-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>AIVI services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="sth-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`sth-compare-row${i % 2 === 1 ? " sth-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft sth-page">
        <div className="container">
          <div className="sth-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for AIVI</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="sth-why-grid">
            {whyUs.map((w) => (
              <article className="sth-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section sth-page">
        <div className="container">
          <div className="sth-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>AIVI (formerly 6thStreet) results &amp; case studies</h2>
            <p className="lead">Three fashion brands in the Gulf with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="sth-case-grid">
            {cases.map((c) => (
              <article className="sth-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="sth-case-sub">{c.sub}</p>
                <Image className="sth-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="sth-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="sth-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="sth-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="sth-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="sth-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="sth-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="sth-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row sth-case-btns">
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
      <section className="section sth-page">
        <div className="container">
          <div className="sth-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>AIVI FAQs</h2>
            <p className="lead">Nine questions that come up in most AIVI conversations, starting with the 6thStreet rebrand. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section sth-page final-cta-blue sth-cta">
        <div className="container">
          <h2>Find out what your brand could do on AIVI</h2>
          <p className="lead">Book an AIVI audit. We will review acceptance readiness, brand fit, bilingual catalogue quality, pricing, imagery, delivery and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row sth-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an AIVI audit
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
