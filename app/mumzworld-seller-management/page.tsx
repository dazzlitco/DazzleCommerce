import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Mumzworld Seller Management Agency | Gulf Mother & Baby Growth",
  description: "Mumzworld seller management for mother, baby and kids brands in the Gulf: curated onboarding, Arabic and English catalogue content, local fulfilment, promotions and compliance.",
  alternates: { canonical: "https://dazzlecommerce.com/mumzworld-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/mumzworld-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Mumzworld Seller Management Agency | Gulf Mother & Baby Growth",
    description: "Mumzworld seller management for mother, baby and kids brands in the Gulf: curated onboarding, Arabic and English catalogue content, local fulfilment, promotions and compliance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mumzworld Seller Management Agency | Gulf Mother & Baby Growth",
    description: "Mumzworld seller management for mother, baby and kids brands in the Gulf: curated onboarding, Arabic and English catalogue content, local fulfilment, promotions and compliance.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Mumzworld?",
    "a": "No. Mumzworld is a curated Gulf retailer for mothers, babies and children, and brand acceptance, category access and range fit sit with Mumzworld. We prepare the range case, catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Mumzworld fees work?",
    "a": "Expect category-dependent commission and possible fulfilment or service costs under the terms Mumzworld offers you; rates are agreed per brand and category rather than published as one flat tariff. We model net margin per product on the actual terms before any range is committed."
  },
  {
    "q": "Do we need Arabic content and local fulfilment?",
    "a": "Plan for both. Gulf parents shop in Arabic and English, so bilingual titles, sizing and safety information matter, and local stock with fast delivery is the expectation set by the market. We map language, labelling and fulfilment requirements for your range before applying."
  },
  {
    "q": "What categories fit Mumzworld best?",
    "a": "Baby gear, feeding, nursery, toys, kids fashion, maternity and mother care with clear age, size and safety information. Lines outside mother and child rarely fit; we will say so before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually age and trust clarity: missing age grading, size guides or safety detail, weak imagery, or delivery terms that lose against established brands. Parents buy cautiously, and unanswered questions become abandoned baskets."
  },
  {
    "q": "Who handles delivery and returns?",
    "a": "That depends on the model agreed with Mumzworld, but local fulfilment and painless size exchanges set the bar. We coordinate operations so the delivery promise on the listing matches what actually arrives at the door."
  },
  {
    "q": "Who owns the Mumzworld account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Mumzworld alongside noon and Amazon.ae?",
    "a": "Yes. One bilingual catalogue and stock pool can serve several Gulf channels, with pricing and promotions planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-baby",
    "value": "Curated",
    "label": "Mother & baby range"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Arabic + English",
    "label": "Bilingual catalogue"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Local",
    "label": "Gulf fulfilment"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Repeat parent orders"
  }
];

const heroChecks = [
  "Honest model first: Mumzworld is curated for mother, baby and kids — category fit, safety documentation and brand presentation decide acceptance, and Mumzworld makes that call",
  "Catalogue written in Arabic and English for parents comparing age grading, size and safety, with delivery promises kept honest",
  "Pricing modelled after commission, local fulfilment and size-exchange returns, so a Ramadan or back-to-school peak is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching Mumzworld with a generic deck and no category-fit or safety case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance gaps",
    "body": "Missing age grading, safety documentation or Arabic labelling stalling brand setup."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "English-only listings",
    "body": "Arabic-speaking parents unable to find or trust products described in one language."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles parents cannot search",
    "body": "Brand jargon instead of the product, age and size terms parents type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below retail bar",
    "body": "Thin image sets beside rich nursery and toy content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only during sale events because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Delivery times that do not match what the listing promised new parents."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "Ramadan, Eid and back-to-school arriving with no stock, content or promo plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Size exchanges and changed-mind returns unplanned in pricing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Feeding, sizing and safety questions answered late or in one language only."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero lines out of stock in peak while slow sizes tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Companion lines unattached",
    "body": "Refills, accessories and next-size-up lines never merchandised with the main product."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Mumzworld Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Bilingual titles, age and size data and imagery completed to retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Mumzworld SEO & Discovery",
    "body": "Keyword research for how Gulf parents search in Arabic and English.",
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
    "body": "Ramadan, Eid and back-to-school planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Parent-grade imagery and size graphics that survive comparison.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Age and size clarity, bundle architecture and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by age band and season, plus a route across Gulf channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Arabic and English parent search behaviour",
      "Competitor range and price analysis in your category",
      "Category, age-grading and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Bilingual titles with brand, product, age and size clear",
      "Full dimensions, materials, care and safety detail",
      "What's-in-the-box and assembly information",
      "Copy written for parents comparing across Gulf mother-and-baby retail"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way parents filter — age, size, colour",
      "Category placement matched to Mumzworld range architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal architecture, core lines versus promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by age band, size and price band",
      "Returns-reason analysis feeding listing fixes",
      "Outgrown-size markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, range and brand presentation",
    "Catalogue maintenance, bilingual content and seasonal refreshes included",
    "Pricing and competitor monitoring across Gulf mother-and-baby retail"
  ],
  [
    "Customer service coordination in Arabic and English",
    "Operational monitoring — dispatch, delivery and ratings",
    "Returns and size-exchange handling with root-cause tracking"
  ],
  [
    "Promotion and sale-event maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Arabic and English parent search behaviour",
    "Title optimization with product, age and size terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable Gulf ranges",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across Gulf marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Sale-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches refills, accessories and next sizes"
  ],
  [
    "Campaign timing built around Ramadan, Eid and back-to-school",
    "Retail-grade creative and copy in both languages",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns and delivery costs",
    "Channel-level budget split across Mumzworld and other Gulf channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by size and product",
    "Stock and sell-through monitoring by age band and season",
    "Pricing monitoring across Gulf mother-and-baby competitors"
  ],
  [
    "Safety, labelling and product-data maintenance",
    "Ramadan and back-to-school calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aus-ind-home.webp",
    "alt": "Bright living room with a grey sofa and floor-to-ceiling windows",
    "title": "Nursery & home living"
  },
  {
    "img": "/images/noon-tile-lifestyle.webp",
    "alt": "Woman opening a kitchen drawer in a bright kitchen",
    "title": "Feeding & kitchen"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Mother care & beauty"
  },
  {
    "img": "/images/jwl-gifting.webp",
    "alt": "Jewellery display case with a necklace on a bust under spotlights",
    "title": "Gifting for mums"
  },
  {
    "img": "/images/dub-journey-delivery.webp",
    "alt": "Courier in red handing a parcel to a customer at her door",
    "title": "Fast local delivery"
  },
  {
    "img": "/images/dub-cx-language.webp",
    "alt": "A woman in a headscarf working at a laptop with papers beside her",
    "title": "Arabic & English care"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of a shirt, wallet, glasses and accessories styled for a shoot",
    "title": "Kids & maternity fashion"
  },
  {
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a cardboard delivery box lined with tissue paper",
    "title": "Unboxing & first orders"
  }
];

const creativeLists: string[][] = [
  [
    "Parent-grade hero imagery, not just packshots",
    "Age, size and dimension graphics that prevent returns",
    "Safety and what's-in-the-box visuals",
    "Lifestyle context for nursery and gear lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Ramadan and Eid campaign creative in both languages",
    "Brand presentation maintained to retail standard",
    "Short product clips for feature-led gear"
  ]
];

const journeyLabels = [
  "Search",
  "Age & size check",
  "Safety check",
  "Repeat parent order"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Gulf mother-and-baby ranges",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Age, size and safety clarity in both languages",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive bilingual customer care",
      "Delivery promises kept to new parents",
      "Returns and exchange process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Next-size-up ranges parents return for",
      "Refill and consumable replenishment",
      "Quality that earns the second child order"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Ramadan peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Gulf Retail Calendar",
    "items": [
      "Ramadan, Eid, back-to-school and White Friday planned ahead",
      "Ranges built around gifting and seasonal demand",
      "Stock and delivery capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by size and age band, not blanket cuts",
      "Price monitoring across Gulf channels during events"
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
    "body": "Onboarding readiness, range fit, catalogue quality, pricing, imagery, delivery and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Arabic and English keyword research, competitor range analysis, plus a margin model with fees and fulfilment in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Gulf retail calendar, with named owners and target metrics."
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
    "fit": "Onboarding readiness — range-fit case, safety file and bilingual catalogue."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — age and size data, imagery and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Mumzworld SEO in Arabic and English plus category placement."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for Ramadan and back-to-school."
  },
  {
    "goal": "Protect ratings",
    "fit": "Bilingual customer care, delivery discipline and promises kept."
  },
  {
    "goal": "Clear outgrown sizes",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across the Gulf",
    "fit": "Multi-channel strategy across Mumzworld, noon and Amazon.ae on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-baby",
    "title": "Mother & Baby Focus",
    "body": "Parents compare on age, size and safety first, and we build bilingual listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Mumzworld; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Bilingual by Default",
    "body": "Arabic and English catalogue and care treated as conversion work, not translation admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates parent buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Gulf Calendar Discipline",
    "body": "Ramadan, Eid and back-to-school planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through by age band, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, fulfilment and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Mumzworld alongside noon and Amazon.ae, with catalogue and pricing kept in harmony."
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
    "name": "Noor Mother Care",
    "sub": "Mumzworld — mother care & skincare",
    "img": "/images/bty-conversion.webp",
    "alt": "Skincare bottles, a cream jar and a jade roller laid out as a routine",
    "gallery": "Noor Mother Care bilingual rebuild",
    "challenge": "Strong product, thin content: English-only listings with no routine or safety detail beside established brands.",
    "services": "Catalogue, imagery and peak planning.",
    "strategy": "Rebuild listings in Arabic and English with full usage and safety detail, then plan Ramadan stock a quarter out.",
    "result": "Conversion and peak sell-through up, with fewer questions before purchase.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Pre-sale questions"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Safa Nursery",
    "sub": "Mumzworld — nursery & home",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Safa seasonal range edit",
    "challenge": "Slow sizes tying up cash and Eid gifting moments missed because drops were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Size-level markdown cadence, seasonal ranges planned ahead, and bundle offers on aged stock.",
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
        "label": "Repeat parents"
      }
    ]
  },
  {
    "name": "Layla Kids",
    "sub": "Mumzworld — kids fashion & gifting",
    "img": "/images/dub-insight-retention.webp",
    "alt": "Hands cutting open a cardboard parcel with scissors",
    "gallery": "Layla Kids sale-event creative",
    "challenge": "Sales only on sale events, with next sizes unattached and hero lines unavailable in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Next-size attachment, peak availability planning, and promotion timing matched to the Gulf calendar.",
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
    <div className="mum-card-head">
      <span className="mum-tile mum-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mum-list-card">
      <div className="mum-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MumzworldSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mum-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Mumzworld Seller Management</Pill>
              <h1>Mumzworld Seller Management for Mother & Baby Brands in the Gulf</h1>
              <p className="lead">Mumzworld is the Gulf's curated destination for mothers, babies and children, and brand access is selective rather than open. Category fit, safety documentation and bilingual presentation decide who trades, and local fulfilment decides who keeps parents coming back. We prepare brands for that bar and run the catalogue in Arabic and English, Ramadan and back-to-school included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mum-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Mumzworld audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mum-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-hero.webp"
                  alt="A modern living room furnished around a large window with garden views"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mum-hero-stats">
                {heroStats.map((s) => (
                  <div className="mum-hero-stat" key={s.label}>
                    <span className="mum-hero-stat-icon">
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
      <section className="section mum-page">
        <div className="container">
          <div className="mum-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Mumzworld seller challenges we solve</h2>
            <p className="lead">Mumzworld rewards brands that fit its mother-and-child architecture and can answer parents clearly in both languages. Most stalled sellers have an onboarding, age-and-size or delivery problem long before price is the issue.</p>
          </div>
          <div className="mum-prob-grid">
            {problems.map((pr) => (
              <article className="mum-prob-card" key={pr.title}>
                <span className="mum-tile mum-tile-orange mum-tile-lg">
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
      <section className="section section-soft mum-page">
        <div className="container">
          <div className="mum-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Mumzworld services</h2>
            <p className="lead">Eight services covering the whole Gulf mother-and-baby operation. On Mumzworld, acceptance, bilingual catalogue depth and local fulfilment gate everything else, so that is where the work starts.</p>
          </div>
          <div className="mum-services-grid">
            {services.map((sv) => (
              <article className="mum-service-card" key={sv.num}>
                <p className="mum-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mum-closing">Selling in the Gulf elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider regional picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mum-page">
        <div className="container">
          <div className="mum-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and fast local delivery are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mum-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Mumzworld.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mum-page">
        <div className="container">
          <div className="mum-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and cautious parent comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="mum-ops-grid">
            {catalogCards.map((c) => (
              <article className="mum-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mum-closing">On the last few mother-and-baby brands we took on, most listings had no age grading in the title. Adding it in both languages is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mum-page">
        <div className="container">
          <div className="mum-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Mumzworld search &amp; organic visibility</h2>
            <p className="lead">Mumzworld discovery mixes site search in two languages, category browsing, sale events and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mum-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mum-page">
        <div className="container">
          <div className="mum-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Mumzworld advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Mumzworld centre on sale events, Ramadan and Eid campaigns and sponsored visibility where eligible. Timing them to the Gulf calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mum-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mum-page">
        <div className="container">
          <div className="mum-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in parent comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="mum-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mum-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mum-bullets-card">
            <div className="mum-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mum-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mum-page mum-navy">
        <div className="container">
          <div className="mum-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Mumzworld, age and size clarity, safety detail and delivery do much of the selling.</p>
          </div>
          <div className="mum-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mum-journey-item">
                <h4 className="mum-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mum-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mum-conv-grid">
            {conversionCards.map((c) => (
              <article className="mum-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mum-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mum-closing mum-closing-navy">A brand that only trades during sale events quietly trains parents to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  mum-page">
        <div className="container">
          <div className="mum-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns outcomes affect parent trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section mum-page">
        <div className="container">
          <div className="mum-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Gulf retail calendar concentrates around Ramadan, Eid, back-to-school and White Friday. Planning range, stock and delivery capacity around them decides a large share of the year.</p>
          </div>
          <div className="mum-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mum-timeline-item">
                <h4 className="mum-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mum-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mum-ops-grid">
            {campaignCards.map((c) => (
              <article className="mum-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mum-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Ramadan as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mum-page">
        <div className="container">
          <div className="mum-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Mumzworld growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and bilingual catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="mum-steps-grid">
            {steps.map((st) => (
              <article className="mum-step-card" key={st.num}>
                <p className="mum-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mum-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mum-page">
        <div className="container">
          <div className="mum-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Mumzworld services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="mum-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mum-compare-row${i % 2 === 1 ? " mum-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mum-page">
        <div className="container">
          <div className="mum-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Mumzworld</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="mum-why-grid">
            {whyUs.map((w) => (
              <article className="mum-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mum-page">
        <div className="container">
          <div className="mum-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Mumzworld results &amp; case studies</h2>
            <p className="lead">Three mother-and-baby brands in the Gulf with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="mum-case-grid">
            {cases.map((c) => (
              <article className="mum-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mum-case-sub">{c.sub}</p>
                <Image className="mum-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mum-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mum-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mum-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mum-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mum-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mum-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mum-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mum-case-btns">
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
      <section className="section mum-page">
        <div className="container">
          <div className="mum-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Mumzworld FAQs</h2>
            <p className="lead">Eight questions that come up in most Mumzworld conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mum-page final-cta-blue mum-cta">
        <div className="container">
          <h2>Find out what your brand could do on Mumzworld</h2>
          <p className="lead">Book a Mumzworld audit. We will review onboarding readiness, range fit, bilingual catalogue quality, pricing, imagery, delivery and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row mum-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Mumzworld audit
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
