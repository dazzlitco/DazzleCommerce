import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Netshoes Marketplace Seller Management Agency | Brazil Sports",
  description: "Netshoes marketplace seller management in Brazil: Portuguese sporting-goods catalogue, CNPJ and nota fiscal readiness, Pix-era pricing, sizing, freight and campaigns.",
  alternates: { canonical: "https://dazzlecommerce.com/netshoes-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/netshoes-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Netshoes Marketplace Seller Management Agency | Brazil Sports",
    description: "Netshoes marketplace seller management in Brazil: Portuguese sporting-goods catalogue, CNPJ and nota fiscal readiness, Pix-era pricing, sizing, freight and campaigns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Netshoes Marketplace Seller Management Agency | Brazil Sports",
    description: "Netshoes marketplace seller management in Brazil: Portuguese sporting-goods catalogue, CNPJ and nota fiscal readiness, Pix-era pricing, sizing, freight and campaigns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Do we need a Brazilian company to sell on Netshoes?",
    "a": "In practice, plan on a local structure: CNPJ, Brazilian bank and tax registrations, nota fiscal capability and local stock or a compliant local partner. Exact onboarding requirements are Netshoes' to confirm, and we would not promise a cross-border shortcut without written confirmation."
  },
  {
    "q": "Why do nota fiscal and ICMS matter so much?",
    "a": "Every sale needs correct Brazilian invoicing, and ICMS treatment can vary with origin, destination and product classification. Getting this wrong turns a good headline margin into a tax liability, so local accounting advice sits in the launch plan."
  },
  {
    "q": "Does the catalogue really need to be in Portuguese?",
    "a": "Yes — native commercial Portuguese, with Brazilian shoe and apparel sizing, sport terminology and labelling. Athletes search by modality, surface, drop, cushioning or position; translated generic copy loses those searches and their trust."
  },
  {
    "q": "How do Pix and instalments affect pricing?",
    "a": "Brazilian shoppers expect Pix and often card instalments (parcelamento), and promotion mechanics may reward one or the other. We model the net received under your terms rather than pricing from the ticket value alone."
  },
  {
    "q": "How do Netshoes fees work?",
    "a": "Expect category-dependent commission under your seller terms, plus freight, returns and campaign investment. We do not quote a universal rate; we model your actual terms with tax and interstate delivery included."
  },
  {
    "q": "What drives returns in sporting goods?",
    "a": "Size and fit, above all — followed by colour expectation and wrong surface or use. Brazilian size tables, fit notes per model and honest width guidance prevent more returns than any returns policy."
  },
  {
    "q": "Who owns the account and catalogue?",
    "a": "Your Brazilian business does: seller account, catalogue, ratings and history. We work with granted access and leave Portuguese documentation with you."
  },
  {
    "q": "Can you run Netshoes with Mercado Livre and Amazon Brazil?",
    "a": "Yes. One Portuguese catalogue and stock pool can serve all three, with campaign and price governance so Black Friday on one channel does not break margin on another."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-person-running",
    "value": "Sport-first",
    "label": "Specialist shoppers"
  },
  {
    "icon": "fa-solid fa-map-location-dot",
    "value": "Brazil",
    "label": "Portuguese catalogue"
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "value": "CNPJ-ready",
    "label": "Nota fiscal & ICMS"
  },
  {
    "icon": "fa-solid fa-credit-card",
    "value": "Pix & parcels",
    "label": "Local payment habits"
  }
];

const heroChecks = [
  "Honest model first: a Brazilian entity, CNPJ, nota fiscal and tax advice are normally foundations, not paperwork to sort out after launch",
  "Portuguese catalogue by sport, surface, size in Brazilian numbering, fit and technology — never machine-translated supplier copy",
  "Pricing modelled with commission, ICMS and interstate freight, instalment expectations and size-exchange returns included"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No Brazilian structure",
    "body": "Trying to launch before CNPJ, invoicing, banking and local stock are solved."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "ICMS discovered late",
    "body": "Interstate tax treatment turning planned margin into an accounting surprise."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Machine-translated copy",
    "body": "Portuguese that reads foreign and misses how athletes actually search."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Foreign size charts",
    "body": "US or EU sizing left unconverted, manufacturing exchanges and bad reviews."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Sport detail missing",
    "body": "Surface, cushioning, drop, weight or position absent from specialist listings."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Freight priced for São Paulo",
    "body": "National promises that lose money to the North, Northeast and interior."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Instalment blindness",
    "body": "Ticket price set without Pix, parcelamento and campaign mechanics in the model."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Counterfeit anxiety unanswered",
    "body": "No authenticity, warranty or authorised-seller signals on branded goods."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Football calendar ignored",
    "body": "Team and tournament demand met with generic, late assortments."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Black Friday panic",
    "body": "Discount depth decided in November instead of stock and margin planned months out."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Size exchanges treated as failure",
    "body": "No fast exchange path, so a wrong size becomes a refund and a lost athlete."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Slow Portuguese support",
    "body": "Sizing and delivery questions answered late, or not in the customer's language."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Netshoes Marketplace Account Management",
    "body": "Readiness, range planning and the weekly trading rhythm once you are approved and live in Brazil.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, imagery and delivery information completed for running, football, training, fitness, cycling and outdoor."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Netshoes SEO & Discovery",
    "body": "Keyword research around Portuguese sport, model, surface and Brazilian size terms.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaigns and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Carnival fitness, football season, dia das mães, winter running, black friday and christmas planned with stock and capacity ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that survives comparison in front of Brazilian runners, footballers and training customers.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Delivery clarity, attachment and availability that complete the purchase.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across Mercado Livre, Amazon Brazil, Shopee Brazil and your own Brazilian store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Portuguese sport, model, surface and Brazilian size terms",
      "Competitor range and price analysis in your category",
      "Category, attribute and compliance mapping: CNPJ, nota fiscal, ICMS and state tax treatment, Portuguese labelling and Brazilian consumer law"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key size or specification clear for Brazilian runners, footballers and training customers",
      "Full dimensions, materials, compatibility and safety detail where relevant",
      "Interstate freight cost, lead time and size-exchange process explained up front",
      "Copy written for this platform's shoppers, not copied from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, pack or finish",
      "Category placement matched to Netshoes architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal architecture, core lines versus promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "End-of-season markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — readiness file, range and brand presentation",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across Brazil"
  ],
  [
    "Customer service coordination within Netshoes response standards",
    "Operational monitoring — Brazilian dispatch with tracked freight, size exchanges and realistic interstate lead times",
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
    "Keyword research from Portuguese sport, model, surface and Brazilian size terms",
    "Title optimization with product and size terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable ranges in Brazil, delivery included",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and consumables"
  ],
  [
    "Campaign timing built around Carnival fitness, football season, Dia das Mães, winter running, Black Friday and Christmas",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against commission, tax, freight and returns",
    "Budget split across Netshoes and adjacent channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch, tracking and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across Brazil competitors"
  ],
  [
    "Compliance maintenance: CNPJ, nota fiscal, ICMS and state tax treatment, Portuguese labelling and Brazilian consumer law",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-hero.webp",
    "alt": "Industrial clothing store with rails of colourful apparel",
    "title": "Team & training apparel"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of folded shirt, wallet, glasses and footwear",
    "title": "Kit & accessory flat lays"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded garments packed neatly in an open shipping box",
    "title": "Size-exchange readiness"
  },
  {
    "img": "/images/fsh-conversion.webp",
    "alt": "Two shoppers checking a phone and payment card together",
    "title": "Pix & mobile checkout"
  },
  {
    "img": "/images/hlt-hero.webp",
    "alt": "Supplement and care bottles lined up on a shelf",
    "title": "Nutrition & recovery"
  },
  {
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Rails of colourful clothing in a bright studio",
    "title": "Seasonal colourways"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "Headphones and speakers on light wooden shelves",
    "title": "Training audio & tech"
  },
  {
    "img": "/images/syd-delivery-experience.webp",
    "alt": "A fragile-marked parcel left at a brick front door",
    "title": "Tracked home delivery"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Dimension and size graphics that prevent returns",
    "What's-in-the-box and pack-count visuals",
    "Lifestyle context for running, football, training, fitness, cycling and outdoor"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Black friday and christmas campaign creative",
    "Brand presentation maintained to Netshoes standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Intent",
  "Discovery",
  "Delivery check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ranges in Brazil, delivery included",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Size, dimension and specification clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Interstate freight cost, lead time and size-exchange process explained before purchase",
      "Returns process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges customers return for",
      "Replacement shoes, team kits, supplements and seasonal training gear",
      "Habit built on availability, not only discounts"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Brazil Retail Calendar",
    "items": [
      "Carnival fitness, football season, dia das mães, winter running, black friday and christmas planned ahead",
      "Ranges built around seasonal demand",
      "Stock and carrier capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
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
      "Net margin after commission, tax, freight and returns",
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
    "body": "Readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns in Brazil. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword research, competitor range analysis, plus a margin model with commission, tax, freight and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Carnival fitness, football season, Dia das Mães, winter running, Black Friday and Christmas, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and delivery information before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Get ready and launch",
    "fit": "Readiness case, catalogue and compliance file: CNPJ, nota fiscal, ICMS and state tax treatment, Portuguese labelling and Brazilian consumer law."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Netshoes SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for Black Friday and Christmas."
  },
  {
    "goal": "Protect ratings",
    "fit": "Responsive customer care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear end-of-season stock",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged lines."
  },
  {
    "goal": "Expand across Brazil",
    "fit": "Multi-channel strategy across Netshoes, Mercado Livre, Amazon Brazil, Shopee Brazil and your own Brazilian store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Platform-Shopper Focus",
    "body": "Netshoes customers arrive with a specific job in mind; we build listings for Brazilian runners, footballers and training customers, not generic marketplace traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Approval, local structure and standards are real gates on Netshoes Marketplace; we say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Product data and delivery information treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Dispatch, tracking and returns monitored weekly, because service standards decide standing."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Carnival fitness, football season, dia das mães, winter running, black friday and christmas planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, tax, fulfilment and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Netshoes alongside Mercado Livre, Amazon Brazil, Shopee Brazil and your own Brazilian store, with catalogue and pricing kept in harmony."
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
    "name": "Running footwear brand",
    "sub": "Netshoes Marketplace — running",
    "img": "/images/aus-hero.webp",
    "alt": "A seller packing sneakers and boxed orders beside a laptop",
    "gallery": "Brazilian sizing and fit rebuild",
    "challenge": "Strong shoes with foreign size charts, translated copy and exchanges eating the margin.",
    "services": "Portuguese catalogue, sizing and operations.",
    "strategy": "Brazilian numbering, per-model fit notes, surface and cushioning attributes, and a fast exchange path.",
    "result": "Fewer avoidable exchanges and better full-price conversion.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Size returns"
      },
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Football and teamwear seller",
    "sub": "Netshoes Marketplace — football",
    "img": "/images/mel-channel-store.webp",
    "alt": "Orders being packed at a desk stacked with shoe boxes",
    "gallery": "Season and campaign planning",
    "challenge": "Generic range all year, then stock-outs when football demand actually arrived.",
    "services": "Range, campaigns and analytics.",
    "strategy": "Season-led assortment, size-curve stock planning and Black Friday depth modelled with tax and freight.",
    "result": "Better availability in demand windows, less aged kit after them.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Peak availability"
      },
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Healthier",
        "label": "Net margin"
      }
    ]
  },
  {
    "name": "Fitness accessories range",
    "sub": "Netshoes Marketplace — training",
    "img": "/images/fsh-acquisition.webp",
    "alt": "A creator filming product content in a bright living room",
    "gallery": "Content and attachment plan",
    "challenge": "Accessories listed alone, with no training context or bundle logic.",
    "services": "Creative, merchandising and promotions.",
    "strategy": "Use-case imagery, bundles by training goal and replenishment prompts for consumables.",
    "result": "Larger baskets and steadier sales outside campaign weeks.",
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
    <div className="net-card-head">
      <span className="net-tile net-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="net-list-card">
      <div className="net-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function NetshoesSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero net-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Netshoes Marketplace Seller Management</Pill>
              <h1>Netshoes Marketplace Seller Management for Sporting Goods Brands in Brazil</h1>
              <p className="lead">Netshoes is Brazil's specialist online destination for sport — running shoes, football, training, fitness, cycling, outdoor and team apparel bought by people who know their size, surface and brand. Selling well there is a Brazilian operation, not a translated export listing: a local entity and CNPJ, nota fiscal invoicing, ICMS-aware pricing, Portuguese content, instalments and Pix expectations, and freight across a continental country. We build the catalogue and trading rhythm for Brazilian athletes, and say plainly where local structure is required.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row net-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Netshoes audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="net-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-ind-sports.webp"
                  alt="Athletes training with resistance bands in a bright gym class"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="net-hero-stats">
                {heroStats.map((s) => (
                  <div className="net-hero-stat" key={s.label}>
                    <span className="net-hero-stat-icon">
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
      <section className="section net-page">
        <div className="container">
          <div className="net-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Netshoes Marketplace seller challenges we solve</h2>
            <p className="lead">Netshoes rewards brands that fit its customers and can meet its service standards in Brazil. Most stalled sellers have a readiness, catalogue or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="net-prob-grid">
            {problems.map((pr) => (
              <article className="net-prob-card" key={pr.title}>
                <span className="net-tile net-tile-orange net-tile-lg">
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
      <section className="section section-soft net-page">
        <div className="container">
          <div className="net-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Netshoes Marketplace services</h2>
            <p className="lead">Eight services covering the whole Netshoes Marketplace operation. Readiness, catalogue depth and fulfilment capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="net-services-grid">
            {services.map((sv) => (
              <article className="net-service-card" key={sv.num}>
                <p className="net-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="net-closing">Selling elsewhere in Brazil too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft net-page">
        <div className="container">
          <div className="net-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and dispatch and delivery reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="net-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Netshoes Marketplace.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section net-page">
        <div className="container">
          <div className="net-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because Netshoes standards and comparison with established ranges both judge the listing before the shopper does.</p>
          </div>
          <div className="net-ops-grid">
            {catalogCards.map((c) => (
              <article className="net-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="net-closing">On many ranges we review, most listings never explain interstate freight cost, lead time and size-exchange process. Fixing that is usually free conversion and fewer complaints.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft net-page">
        <div className="container">
          <div className="net-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Netshoes search &amp; organic visibility</h2>
            <p className="lead">Netshoes discovery mixes site search, category browsing, campaigns and seasonal moments. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="net-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  net-page">
        <div className="container">
          <div className="net-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Netshoes advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Netshoes Marketplace centre on campaigns, seasonal events and sponsored visibility where eligible. Timing them to the Brazil calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="net-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft net-page">
        <div className="container">
          <div className="net-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside established Netshoes ranges. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="net-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="net-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="net-bullets-card">
            <div className="net-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="net-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section net-page net-navy">
        <div className="container">
          <div className="net-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Netshoes, delivery clarity, price and trust do much of the selling.</p>
          </div>
          <div className="net-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="net-journey-item">
                <h4 className="net-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right net-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="net-conv-grid">
            {conversionCards.map((c) => (
              <article className="net-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list net-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="net-closing net-closing-navy">A brand that only trades on campaigns quietly trains shoppers to wait. Building full-price visibility with Brazilian runners, footballers and training customers is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  net-page">
        <div className="container">
          <div className="net-head">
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
      <section className="section net-page">
        <div className="container">
          <div className="net-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar concentrates around Carnival fitness, football season, Dia das Mães, winter running, Black Friday and Christmas. Planning range, stock and carrier capacity around them decides a large share of the year.</p>
          </div>
          <div className="net-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="net-timeline-item">
                <h4 className="net-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right net-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="net-ops-grid">
            {campaignCards.map((c) => (
              <article className="net-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="net-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Black Friday and Christmas as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft net-page">
        <div className="container">
          <div className="net-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Netshoes Marketplace growth process</h2>
            <p className="lead">Six steps. Readiness, category fit and catalogue quality sit at the front, because nothing else can start until products are approved, compliant and shoppable.</p>
          </div>
          <div className="net-steps-grid">
            {steps.map((st) => (
              <article className="net-step-card" key={st.num}>
                <p className="net-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="net-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section net-page">
        <div className="container">
          <div className="net-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Netshoes Marketplace services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="net-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`net-compare-row${i % 2 === 1 ? " net-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft net-page">
        <div className="container">
          <div className="net-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Netshoes Marketplace</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="net-why-grid">
            {whyUs.map((w) => (
              <article className="net-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section net-page">
        <div className="container">
          <div className="net-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Netshoes Marketplace results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for running, football, training, fitness, cycling and outdoor in Brazil — directional outcomes, not guaranteed results. Full write-ups on the case studies page.</p>
          </div>
          <div className="net-case-grid">
            {cases.map((c) => (
              <article className="net-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="net-case-sub">{c.sub}</p>
                <Image className="net-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="net-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="net-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="net-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="net-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="net-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="net-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="net-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row net-case-btns">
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
      <section className="section net-page">
        <div className="container">
          <div className="net-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Netshoes Marketplace FAQs</h2>
            <p className="lead">Eight questions that come up in most Netshoes Marketplace conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section net-page final-cta-blue net-cta">
        <div className="container">
          <h2>Find out what your brand could do on Netshoes Marketplace</h2>
          <p className="lead">Book a Netshoes audit. We will review readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row net-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Netshoes audit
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
