import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Netshoes Seller Management | Brazil Sports Agency",
  description: "Netshoes seller management in Brazil: CNPJ onboarding, size curves, Portuguese catalogue and margin by CEP. Audit your range before Black Friday.",
  alternates: { canonical: "https://dazzlecommerce.com/netshoes-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/netshoes-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Netshoes Seller Management | Brazil Sports Agency",
    description: "Netshoes seller management in Brazil: CNPJ onboarding, size curves, Portuguese catalogue and margin by CEP. Audit your range before Black Friday.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Netshoes Seller Management | Brazil Sports Agency",
    description: "Netshoes seller management in Brazil: CNPJ onboarding, size curves, Portuguese catalogue and margin by CEP. Audit your range before Black Friday.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Netshoes in Brazil?",
    "a": "Apply as a Brazilian company, pass category and document checks, integrate catalogue and stock, issue nota fiscal on every order and ship to the promised prazo. How to sell on Netshoes well is mostly size availability, Portuguese product truth and dispatch discipline."
  },
  {
    "q": "What are Netshoes seller fees?",
    "a": "Netshoes seller fees are generally category-based commission plus possible campaign, freight-subsidy and payment-related costs, and they change by contract. Check the current rate card, then model Pix, instalments, exchanges and interstate frete before you price a single tênis."
  },
  {
    "q": "Who can sell on Netshoes — what is the eligibility?",
    "a": "Registered Brazilian businesses with CNPJ, tax regularity, nota fiscal issuance and brands or distribution rights the marketplace accepts. Individuals, grey imports and counterfeit-risk sneakers are not eligible, and category approval is never automatic."
  },
  {
    "q": "Why do exchanges eat sporting-goods margin?",
    "a": "Brazilian sizing varies by brand, and a runner who guesses wrong exchanges. Centimetre insole tables, fit notes per model and honest forma guidance prevent more loss than any campaign discount."
  },
  {
    "q": "Netshoes, Mercado Livre or Centauro?",
    "a": "Netshoes is the specialist sport destination, Mercado Livre the generalist ocean, Centauro a retail-led rival. Specialists convert considered kit; generalists clear price-led lines. We assign each range a job."
  },
  {
    "q": "Who handles freight from São Paulo to Manaus?",
    "a": "Depending on your programme, you ship or use marketplace logistics options where available — either way prazo and frete by CEP must be truthful. Brazil is continent-sized; a promise priced for Campinas loses money in Belém."
  },
  {
    "q": "What about ICMS and nota fiscal?",
    "a": "Interstate sales bring ICMS complexity your contador must configure in the ERP before launch. The marketplace collects documents; tax compliance remains your CNPJ's problem."
  },
  {
    "q": "When does sport actually sell in Brazil?",
    "a": "Carnival fitness, football calendar, Dia das Mães, winter running, Black Friday and Christmas — with size curves bought months earlier, because a hero shoe in only size 44 is a poster, not stock."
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
    "title": "Netshoes Seller Onboarding",
    "body": "CNPJ, documents, category approval, ERP and nota fiscal flow ready before the first SKU.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Portuguese Sport Catalogue",
    "body": "Tênis, chuteiras, bikes and apparel described by surface, cushioning, fit and use — not supplier copy."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Sport Search Visibility",
    "body": "Modalidade, marca, tamanho and pisada filters completed so runners find their shoe, not a shoe.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Campaigns and Retail Media",
    "body": "Black Friday, football and fitness events entered with size depth, where eligible and profitable.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Season Size Curves",
    "body": "Curvas de tamanho bought for Carnival, winter running and November, region by region."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Kit Photography",
    "body": "On-foot, sole, cushioning and scale imagery that answers a runner's questions.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Exchange Reduction",
    "body": "Insole centimetres, forma notes and comparison tables per model.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Margin by CEP",
    "body": "Commission, frete, instalments and exchanges reported by state, not as one Brazilian average.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Range Fit",
    "items": [
      "Running, football, training, cycling and outdoor gaps",
      "Brands and price bands Netshoes shoppers trust",
      "Sizes and colours that actually turn"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Truth",
    "items": [
      "Pisada, amortecimento, drop and surface stated",
      "Insole centimetres for every footwear model",
      "Fabric, compression and care in Portuguese",
      "What is in the box, warranty included"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Size Architecture",
    "items": [
      "Curves by modalidade and region",
      "Hero models deep, colourways disciplined",
      "Kids and womenswear not guessed from menswear",
      "End-of-line separated from core"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "In-Season Care",
    "items": [
      "Broken sizes flagged before campaigns",
      "Exchange reasons fed into fit notes",
      "Price and instalment checks against rivals",
      "Stock accuracy between ERP and marketplace"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Orders, nota fiscal and dispatch cut-offs daily",
    "Stock sync checked before campaign traffic",
    "Prazo by CEP kept truthful in every state"
  ],
  [
    "Exchanges and returns processed inside SLA",
    "Customer questions answered in Portuguese, fast",
    "Carrier performance watched lane by lane"
  ],
  [
    "Price, Pix and parcelas files verified",
    "Seller metrics reviewed before they become penalties",
    "Weekly ledger by modalidade, size and state"
  ]
];

const organicLists: string[][] = [
  [
    "Portuguese terms runners type: pisada pronada, amortecimento",
    "Modalidade and filter data complete",
    "Marca, modelo and tamanho in titles"
  ],
  [
    "Size availability protected on heroes",
    "Reviews answered and learned from",
    "Season words for corrida, futebol and inverno"
  ],
  [
    "Rival prices checked without racing to zero",
    "Guides and comparisons where the platform allows",
    "No copied supplier descriptions"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign slots only with size depth behind them",
    "Sponsored visibility where eligible, by modalidade",
    "Black Friday stock and frete pre-negotiated"
  ],
  [
    "Football fixtures and race calendar timed",
    "Pix incentive versus parcelas modelled",
    "Coupons aimed at kit-building, not single discounts"
  ],
  [
    "Commission, media and exchanges in one margin",
    "Spend compared with Mercado Livre honestly",
    "Judged on kept orders, not gross sales"
  ]
];

const healthLists: string[][] = [
  [
    "Dispatch and delivery SLA by state",
    "Exchange rate by model and size",
    "Counterfeit and grey-import risk excluded"
  ],
  [
    "Nota fiscal errors fixed at ERP source",
    "Stock-outs during campaigns prevented",
    "Customer ratings answered in Portuguese"
  ],
  [
    "ICMS and tax settings with your contador",
    "Warranty and defect claims logged",
    "Penalty risks raised before the platform does"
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
    "Shoes on foot, sole and cushioning close",
    "Chuteira studs by surface type",
    "Apparel on moving bodies, not hangers",
    "Size and fit graphics in centimetres"
  ],
  [
    "Bike and equipment scale shown",
    "Colour true under daylight",
    "Short clips of flex, bounce and fit",
    "No brand campaign shot hiding the actual model"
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
    "title": "Right Shoe",
    "items": [
      "Pisada and surface guidance",
      "Comparison between your own models",
      "Reviews and questions answered"
    ]
  },
  {
    "title": "Right Size",
    "items": [
      "Insole centimetres per model",
      "Forma notes from real exchanges",
      "Core sizes in stock at peak"
    ]
  },
  {
    "title": "Right Price",
    "items": [
      "Pix and parcelas shown clearly",
      "Frete by CEP without surprises",
      "Kit bundles that make sense"
    ]
  },
  {
    "title": "Right Promise",
    "items": [
      "Prazo Brazil can actually keep",
      "Exchange process explained up front",
      "Nota fiscal and warranty included"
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
    "title": "Sporting Year",
    "items": [
      "Carnival fitness, football, Dia das Mães, winter running",
      "Black Friday and Christmas bought in winter",
      "Race and fixture calendars on the wall"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Size Mechanics",
    "items": [
      "Curves deep on heroes, shallow on fashion colour",
      "Reorder triggers before November",
      "End-of-line cleared without poisoning core"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Traffic",
    "items": [
      "Campaign and sponsored slots with stock",
      "Portuguese content for each modalidade",
      "Price parity across channels defended"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Kept margin after exchanges and frete",
      "Sizes left over, by state",
      "Next curve bought from evidence"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Eligibility Audit",
    "body": "CNPJ, brands, tax, ERP and category fit checked first."
  },
  {
    "num": "02",
    "title": "Margin by State",
    "body": "Commission, frete, parcelas and exchanges modelled by CEP band."
  },
  {
    "num": "03",
    "title": "Range and Curve Plan",
    "body": "Modalidades, heroes and size curves for two seasons."
  },
  {
    "num": "04",
    "title": "Catalogue Build",
    "body": "Portuguese product truth, fit tables and imagery."
  },
  {
    "num": "05",
    "title": "Trade the Calendar",
    "body": "Campaigns entered only where stock and margin agree."
  },
  {
    "num": "06",
    "title": "Learn the Curve",
    "body": "Exchanges and leftovers rewrite the next buy."
  }
];

const fitRows = [
  {
    "goal": "Launch with a CNPJ properly",
    "fit": "Documents, nota fiscal and ERP before SKUs."
  },
  {
    "goal": "Cut footwear exchanges",
    "fit": "Centimetres and forma notes per model."
  },
  {
    "goal": "Win Black Friday",
    "fit": "Size depth, frete and campaign slots planned early."
  },
  {
    "goal": "Sell beyond São Paulo",
    "fit": "Prazo and margin honest for North and Northeast."
  },
  {
    "goal": "Escape price-only selling",
    "fit": "Specialist content instead of generalist discounting."
  },
  {
    "goal": "Build kits, not singles",
    "fit": "Shoes, socks, apparel and accessories bundled sensibly."
  },
  {
    "goal": "Know margin by state",
    "fit": "Commission, frete and returns in one ledger."
  },
  {
    "goal": "Choose Netshoes or Mercado Livre",
    "fit": "Ranges assigned by intent, not habit."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Sport, Not General Retail",
    "body": "Pisada and surface are conversion data to us."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Size Curves First",
    "body": "A hero in one size is advertising for rivals."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Brazilian Tax Realism",
    "body": "CNPJ, nota fiscal and ICMS with your contador."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Frete by CEP",
    "body": "Manaus is not a rounding error."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Exchange Economics",
    "body": "Kept orders reported, gross sales distrusted."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Portuguese That Sells",
    "body": "Written for runners, not translated from suppliers."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Campaign Discipline",
    "body": "No slot bought without stock behind it."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Channel Honesty",
    "body": "Centauro and Mercado Livre compared openly."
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
            <p className="lead">Netshoes sellers stall on Brazilian details: broken size curves, supplier Portuguese, frete priced for São Paulo, nota fiscal errors, and campaigns entered with heroes already sold out in core sizes.</p>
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
            <p className="lead">Eight jobs from CNPJ onboarding to margin by CEP — the whole sporting-goods operation.</p>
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
            <p className="lead">Dispatch cut-offs, stock sync, exchanges and seller metrics, run daily in Portuguese.</p>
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
            <h2>How to sell on Netshoes, run daily</h2>
            <p className="lead">How to sell on Netshoes is a fit-and-availability problem. Netshoes seller fees matter, but an exchanged tênis costs more than commission.</p>
          </div>
          <div className="net-ops-grid">
            {catalogCards.map((c) => (
              <article className="net-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="net-closing">Most exchanges we audit were predictable from the missing insole table. Centimetres are cheaper than reverse freight.</p>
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
            <p className="lead">Runners filter by modalidade, pisada, marca and tamanho. Complete filter data is the ranking strategy.</p>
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
            <p className="lead">Campaign slots amplify stock. With broken curves they amplify disappointment, so we buy visibility only behind depth.</p>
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
            <h2>Netshoes seller fees, campaigns and retail media</h2>
            <p className="lead">Eight image types for kit bought by body and surface. Illustrative pool photography below; your range is shot properly.</p>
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
            <p className="lead">Netshoes owns checkout. You own the right shoe, in the right size, at a prazo Brazil can keep.</p>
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
          <p className="net-closing net-closing-navy">A specialist shopper pays for certainty. Fit guidance outsells another coupon.</p>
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
            <p className="lead">SLA, exchanges, ratings and tax errors — the metrics that decide your standing.</p>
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
            <p className="lead">Carnival, football, winter running, Black Friday: size curves bought seasons before the demand.</p>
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
          <p className="net-closing">November is won in winter, when curves and frete are negotiated.</p>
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
            <p className="lead">Six stages, eligibility and margin by state before catalogue volume.</p>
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
          <p className="net-closing">Promoting a broken curve just shows more runners their size is gone.</p>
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
            <p className="lead">Launch, exchanges, Black Friday or selling beyond the Southeast — pick the job.</p>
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
            <p className="lead">Ask us which ranges we would keep off Netshoes. Price-only lines usually lead.</p>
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
            <p className="lead">Three illustrative patterns from running, football and training in Brazil — directional only, never guaranteed results. Full write-ups on the case studies page.</p>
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
            <p className="lead">CNPJ, commission, ICMS and exchanges, answered. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section net-page final-cta-blue net-cta">
        <div className="container">
          <h2>Find out what your brand could do on Netshoes Marketplace</h2>
          <p className="lead">Book a Netshoes audit. We will check eligibility, size curves, Portuguese catalogue, commission and frete by state, and tell you which ranges belong here versus Mercado Livre — whether or not you hire us.</p>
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
