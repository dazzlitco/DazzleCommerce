import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Worten Seller Management Agency | Portugal Electronics Marketplace Growth",
  description: "Worten seller management for brands selling electronics and appliances in Portugal: marketplace onboarding readiness, Portuguese catalogue content, search visibility, promotions and fulfilment.",
  alternates: { canonical: "https://dazzlecommerce.com/worten-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/worten-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Worten Seller Management Agency | Portugal Electronics Marketplace Growth",
    description: "Worten seller management for brands selling electronics and appliances in Portugal: marketplace onboarding readiness, Portuguese catalogue content, search visibility, promotions and fulfilment.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Worten Seller Management Agency | Portugal Electronics Marketplace Growth",
    description: "Worten seller management for brands selling electronics and appliances in Portugal: marketplace onboarding readiness, Portuguese catalogue content, search visibility, promotions and fulfilment.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Do listings need to be in Portuguese?",
    "a": "Yes, in practice. Portuguese shoppers search and compare in Portuguese, and model-led titles with local specification terms are what earn clicks. We write European Portuguese copy natively, not translated English."
  },
  {
    "q": "How do Worten fees and terms work?",
    "a": "There is no single rate card to quote honestly: commission and any fulfilment, payment or campaign costs vary by category and agreement. We model net margin per product on the actual terms offered before any range is committed, rather than quoting generic percentages."
  },
  {
    "q": "What categories fit Worten best?",
    "a": "Lines that match how Portuguese shoppers already use the platform — televisions, laptops, smartphones, large and small appliances, gaming and smart-home lines among them — with a clear price and presentation story. If your range does not fit, we will tell you before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually presentation and comparison: thin detail, weak imagery, or price and availability that lose against established sellers. Portuguese shoppers compare quickly, and listings that withhold detail get skipped."
  },
  {
    "q": "Who handles fulfilment, returns and customer care?",
    "a": "That depends on the model agreed, but standards are set by home delivery, store collection where offered, and installation or removal services on large appliances. We coordinate dispatch, delivery performance, returns and customer care monitoring so promises made on the listing are kept."
  },
  {
    "q": "What compliance do appliances need?",
    "a": "Expect EU product safety and GPSR traceability, energy labelling where it applies, and Portuguese labelling and warranty information to be evidenced. We map the file for your range before applying."
  },
  {
    "q": "Who owns the Worten account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you sell from outside Portugal?",
    "a": "Often, but delivery times, returns handling, VAT and warranty service decide whether it works commercially. We test the landed model honestly before recommending launch."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Marketplace onboarding"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Portuguese",
    "label": "Catalogue content"
  },
  {
    "icon": "fa-solid fa-bolt",
    "value": "Faster",
    "label": "Peak sell-through"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Ratings & service"
  }
];

const heroChecks = [
  "Honest model first: we build the onboarding and range case in Portuguese, and Worten decides who is accepted and in which categories",
  "Catalogue written for shoppers comparing model numbers, specifications, energy class and delivery dates — not machine-translated copy",
  "Pricing modelled after commission, delivery, installation and returns, so a busy Black Friday is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding case",
    "body": "Approaching Worten with a generic deck and no Portuguese range-fit story, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Translated, not localised",
    "body": "Catalogue copy machine-translated into Portuguese that shoppers distrust and search cannot match."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Model numbers missing",
    "body": "Titles without the exact model, capacity or screen size Portuguese buyers search by."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Energy labels incomplete",
    "body": "Appliance listings missing energy class or label detail, stalling approval and comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Imagery below retail bar",
    "body": "Thin image sets beside Worten retail content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Installation unclear",
    "body": "Large appliances sold with no clear delivery, installation or old-unit removal story."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Promotion dependence",
    "body": "Sales only on campaign weekends because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Peak stock gaps",
    "body": "Black Friday arriving with hero lines out of stock and slow variants filling the warehouse."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Returns unpriced",
    "body": "Electronics returns and warranty costs left out of pricing until peak turns into a loss."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Slow customer care",
    "body": "Questions answered late or in the wrong language, denting ratings."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Accessories unattached",
    "body": "Cables, cases, mounts and protection never merchandised with the main product."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No sell-through view",
    "body": "Slow models never marked down or re-presented while newer ranges arrive."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Worten Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live in Portugal.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes and imagery completed to platform standard, in European Portuguese."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Worten SEO & Discovery",
    "body": "Keyword and discovery research for how Portuguese shoppers actually search and browse.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaign and black friday mechanics, instalment-led offers where eligible, and bundle pricing on accessories, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Black friday, christmas, january sales (saldos), back-to-school and summer cooling season planned with stock, content and service ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that holds its own beside established brands and retail presentation.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Presentation clarity and accessories, cables, protection and installation attached to the main product to complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across adjacent channels in Portugal.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Portuguese shoppers search behaviour",
      "Competitor range and price analysis across televisions, laptops, smartphones, large and small appliances, gaming and smart-home lines",
      "Category, compliance and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles built around brand plus model number, screen size, capacity and energy class",
      "Full detail written in European Portuguese, not translated copy",
      "Warranty, care and safety information stated plainly",
      "Copy written for shoppers comparing across Portugal"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter and compare",
      "Category placement matched to platform architecture",
      "Imagery and content standards for side-by-side comparison",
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
    "Account management — onboarding file, range and brand presentation for Portugal",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across Portugal"
  ],
  [
    "Customer service coordination within platform response standards",
    "Operational monitoring — home delivery, store collection where offered, and installation or removal services on large appliances",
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
    "Keyword research from Portuguese shoppers search behaviour",
    "Title optimization around brand plus model number, screen size, capacity and energy class",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Discovery planning across site search, category browsing, campaign pages and store-led demand",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable ranges in Portugal",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign and black friday mechanics, instalment-led offers where eligible, and bundle pricing on accessories constructed by margin and stock position",
    "Sponsored or featured visibility where eligible, tested by category",
    "Offers that attach accessories, cables, protection and installation attached to the main product"
  ],
  [
    "Campaign timing built around Black Friday, Christmas, January sales (saldos), back-to-school and summer cooling season",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Budget split across Worten and adjacent channels in Portugal",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Delivery and service performance tracking: home delivery, store collection where offered, and installation or removal services on large appliances"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across competitors in Portugal"
  ],
  [
    "Compliance maintenance: EU product safety and GPSR traceability, energy labelling for appliances, Portuguese labelling and warranty information",
    "Campaign and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing electronics in a brightly lit store",
    "title": "Electronics retail presentation"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A laptop, mouse and phone laid out on a desk for comparison",
    "title": "Specification comparison"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers arranged on slatted wooden shelving",
    "title": "Audio category edit"
  },
  {
    "img": "/images/ind-ind-electronics.webp",
    "alt": "Consumer electronics arranged for an online storefront",
    "title": "Tech range presentation"
  },
  {
    "img": "/images/aus-ind-electronics.webp",
    "alt": "Electronic devices displayed on retail shelving",
    "title": "Device merchandising"
  },
  {
    "img": "/images/can-ind-electronics.webp",
    "alt": "A selection of home electronics products",
    "title": "Home electronics range"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "Electronics products across their ownership lifecycle",
    "title": "Ownership & warranty content"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home lifestyle imagery"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Detail and scale graphics that prevent returns",
    "What's-included and compatibility visuals",
    "Lifestyle context for televisions, laptops, smartphones, large and small appliances, gaming and smart-home lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Peak-season campaign and event creative",
    "Brand presentation in European Portuguese to platform standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search & discovery",
  "Product page",
  "Availability & delivery",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ranges in Portugal",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Detail clarity in European Portuguese",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Clear warranty terms, installation options and delivery dates that hold",
      "Delivery promises kept",
      "Returns explained before purchase: large-appliance and electronics returns, dead-on-arrival handling and warranty claims"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal drops shoppers return for",
      "Replenishment and accessories, cables, protection and installation attached to the main product",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Peak event",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Portugal Retail Calendar",
    "items": [
      "Black friday, christmas, january sales (saldos), back-to-school and summer cooling season planned ahead",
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
      "Price monitoring across channels during events"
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
    "body": "Onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns for Portugal. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local keyword research, competitor range analysis, plus a margin model with fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Black Friday, Christmas, January sales (saldos), back-to-school and summer cooling season, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to Black Friday, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent channels in Portugal."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — range-fit case, catalogue and compliance file for Portugal."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — detail, imagery, titles and variants."
  },
  {
    "goal": "Improve platform discovery",
    "fit": "Worten SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for Black Friday."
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
    "goal": "Expand across Portugal",
    "fit": "Multi-channel strategy across Worten, Fnac and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Portugal Focus",
    "body": "Portuguese shoppers compare on detail, price and availability, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Marketplace acceptance, category access and seller terms sit with worten; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Local-Language Content",
    "body": "Catalogue and service in European Portuguese, written natively rather than translated."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Black friday, christmas, january sales (saldos), back-to-school and summer cooling season planned well ahead rather than reactively."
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
    "body": "Worten alongside Fnac and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Lisbon Sound Co.",
    "sub": "Worten — headphones & audio",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop",
    "gallery": "Portuguese specification rebuild",
    "challenge": "Strong product, thin content: English copy, no model-led titles and imagery that lost every grid comparison.",
    "services": "Catalogue localisation, imagery and peak planning.",
    "strategy": "Rebuild listings in European Portuguese with full specifications, then plan Black Friday stock a quarter out.",
    "result": "Conversion and peak sell-through up, with fewer specification-led returns.",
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
    "name": "Douro Home Appliances",
    "sub": "Worten — small appliances",
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "gallery": "Energy-label catalogue fix",
    "challenge": "Listings held back by incomplete energy and capacity data, and accessories never attached.",
    "services": "Catalogue, merchandising and promotions.",
    "strategy": "Complete attribute and label data, attach consumables and accessories, and time offers to campaign weekends.",
    "result": "More listings live, larger baskets and steadier full-price mix.",
    "metrics": [
      {
        "value": "More",
        "label": "Live listings"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
      }
    ]
  },
  {
    "name": "Porto Cooling Living",
    "sub": "Worten — climate & home comfort",
    "img": "/images/case-vac-vacuums.webp",
    "alt": "A cordless vacuum cleaner in a modern home",
    "gallery": "Summer season range plan",
    "challenge": "Summer demand missed two years running because stock and content were ready after the heat arrived.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Seasonal range architecture planned ahead, with installation messaging and markdown cadence on aged models.",
    "result": "Seasonal sell-through improved and stock age fell on the same range.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Higher",
        "label": "Season margin"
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
    <div className="wor-card-head">
      <span className="wor-tile wor-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="wor-list-card">
      <div className="wor-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function WortenSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero wor-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Worten Seller Management</Pill>
              <h1>Worten Seller Management for Electronics Brands in Portugal</h1>
              <p className="lead">Worten is one of Portugal's best-known electronics and appliance retailers, and its marketplace puts third-party sellers beside a trusted national brand, physical stores and a shopper base that compares specifications before it compares prices. Winning there takes Portuguese catalogue content, honest stock and delivery promises, and promotions timed to the Portuguese retail calendar — not a translated copy of a catalogue built for another country.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row wor-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Worten audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="wor-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-ind-electronics.webp"
                  alt="Televisions and home electronics displayed in a bright retail store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="wor-hero-stats">
                {heroStats.map((s) => (
                  <div className="wor-hero-stat" key={s.label}>
                    <span className="wor-hero-stat-icon">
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
      <section className="section wor-page">
        <div className="container">
          <div className="wor-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Worten seller challenges we solve</h2>
            <p className="lead">Worten rewards brands that fit how Portuguese shoppers already shop and can service them at platform speed. Most stalled sellers have an onboarding, content or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="wor-prob-grid">
            {problems.map((pr) => (
              <article className="wor-prob-card" key={pr.title}>
                <span className="wor-tile wor-tile-orange wor-tile-lg">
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
      <section className="section section-soft wor-page">
        <div className="container">
          <div className="wor-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Worten services</h2>
            <p className="lead">Eight services covering the whole operation in Portugal. On Worten, acceptance, range fit and service capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="wor-services-grid">
            {services.map((sv) => (
              <article className="wor-service-card" key={sv.num}>
                <p className="wor-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="wor-closing">Selling in Portugal elsewhere too? See <Link href="/fnac-seller-management/">Fnac</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft wor-page">
        <div className="container">
          <div className="wor-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and service speed are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="wor-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Worten.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section wor-page">
        <div className="container">
          <div className="wor-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and comparison-led shopping both judge the listing before the shopper does — in European Portuguese.</p>
          </div>
          <div className="wor-ops-grid">
            {catalogCards.map((c) => (
              <article className="wor-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wor-closing">On the last few brands we took on, most listings were missing the detail shoppers compare on. Completing it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft wor-page">
        <div className="container">
          <div className="wor-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Worten search &amp; organic visibility</h2>
            <p className="lead">Worten discovery mixes site search, category browsing, campaign pages and store-led demand. Keywords alone address only part of it.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="wor-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  wor-page">
        <div className="container">
          <div className="wor-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Worten advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Worten centre on campaign and Black Friday mechanics, instalment-led offers where eligible, and bundle pricing on accessories. Timing them to the local calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="wor-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft wor-page">
        <div className="container">
          <div className="wor-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in Portugal comparison shopping. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="wor-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="wor-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="wor-bullets-card">
            <div className="wor-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="wor-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section wor-page wor-navy">
        <div className="container">
          <div className="wor-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Worten, detail clarity, price and availability do much of the selling.</p>
          </div>
          <div className="wor-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="wor-journey-item">
                <h4 className="wor-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right wor-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wor-conv-grid">
            {conversionCards.map((c) => (
              <article className="wor-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list wor-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="wor-closing wor-closing-navy">A brand that only trades on promotions quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  wor-page">
        <div className="container">
          <div className="wor-head">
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
      <section className="section wor-page">
        <div className="container">
          <div className="wor-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar in Portugal concentrates around Black Friday, Christmas, January sales (saldos), back-to-school and summer cooling season. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="wor-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="wor-timeline-item">
                <h4 className="wor-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right wor-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wor-ops-grid">
            {campaignCards.map((c) => (
              <article className="wor-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wor-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Black Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft wor-page">
        <div className="container">
          <div className="wor-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Worten growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="wor-steps-grid">
            {steps.map((st) => (
              <article className="wor-step-card" key={st.num}>
                <p className="wor-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="wor-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section wor-page">
        <div className="container">
          <div className="wor-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Worten services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="wor-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`wor-compare-row${i % 2 === 1 ? " wor-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft wor-page">
        <div className="container">
          <div className="wor-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Worten</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="wor-why-grid">
            {whyUs.map((w) => (
              <article className="wor-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section wor-page">
        <div className="container">
          <div className="wor-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Worten results &amp; case studies</h2>
            <p className="lead">Three brands in Portugal with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="wor-case-grid">
            {cases.map((c) => (
              <article className="wor-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="wor-case-sub">{c.sub}</p>
                <Image className="wor-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="wor-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="wor-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="wor-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="wor-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="wor-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="wor-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="wor-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row wor-case-btns">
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
      <section className="section wor-page">
        <div className="container">
          <div className="wor-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Worten FAQs</h2>
            <p className="lead">Eight questions that come up in most Worten conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section wor-page final-cta-blue wor-cta">
        <div className="container">
          <h2>Find out what your brand could do on Worten</h2>
          <p className="lead">Book a Worten audit. We will review onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns for Portugal, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row wor-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Worten audit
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
