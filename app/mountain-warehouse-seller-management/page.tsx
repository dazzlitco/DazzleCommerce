import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Mountain Warehouse Marketplace Management | UK Outdoor",
  description: "Sell on Mountain Warehouse marketplace: Mirakl seller portal, UK VAT and stock requirements, outdoor technical listings, dispatch and returns managed.",
  alternates: { canonical: "https://dazzlecommerce.com/mountain-warehouse-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/mountain-warehouse-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Mountain Warehouse Marketplace Management | UK Outdoor",
    description: "Sell on Mountain Warehouse marketplace: Mirakl seller portal, UK VAT and stock requirements, outdoor technical listings, dispatch and returns managed.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mountain Warehouse Marketplace Management | UK Outdoor",
    description: "Sell on Mountain Warehouse marketplace: Mirakl seller portal, UK VAT and stock requirements, outdoor technical listings, dispatch and returns managed.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Mountain Warehouse?",
    "a": "Apply through its sellers site or marketplace team with your UK company, VAT number, range and fulfilment details. Mountain Warehouse chooses brands that complement its own label; if accepted you receive Mirakl seller portal access and list from UK stock. We prepare the application and catalogue."
  },
  {
    "q": "What does Mountain Warehouse charge sellers?",
    "a": "Commission and any other charges are set in the seller contract rather than a public rate card. Ask for commission by category, payment timing and returns expectations in writing, then model them against carriage and your value price points."
  },
  {
    "q": "Who is eligible?",
    "a": "UK-registered companies, UK VAT registered, holding stock in the UK and able to deliver directly to customers. Private sellers and overseas dropshippers do not meet the stated requirements; a UK entity and warehouse come first."
  },
  {
    "q": "Who handles delivery and returns?",
    "a": "Sellers ship orders, provide tracking, set prices and handle returns and second-line care; Mountain Warehouse takes first-line customer service and the checkout. Your returns address and inspection routine need to be ready before launch."
  },
  {
    "q": "What categories fit best?",
    "a": "Outdoor clothing, hiking boots, tents, sleeping bags, ski goggles, cycling, kids outdoor, garden and outdoor living, and pet products — ranges that widen the own-label offer rather than duplicate it at a higher price."
  },
  {
    "q": "How technical should listings be?",
    "a": "State waterproof and breathability figures, insulation, tog or temperature ratings, packed size and weight, then translate them: school run, dog walk, Duke of Edinburgh, festival weekend. Families buy outcomes with numbers as reassurance."
  },
  {
    "q": "Is it worth it beside Amazon and GO Outdoors?",
    "a": "Amazon has scale, GO Outdoors and Decathlon have stores and own ranges, Sports Direct has price aggression. Mountain Warehouse offers an outdoor-intent audience and less direct comparison, if your prices suit a value shopper."
  },
  {
    "q": "Who owns the Mirakl account and catalogue?",
    "a": "Your business holds the seller agreement, catalogue and trading history. We operate the portal and feeds under your access and document everything so it stays with you."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-mountain",
    "value": "Mirakl",
    "label": "Marketplace since 2022"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "UK stock",
    "label": "VAT-registered sellers"
  },
  {
    "icon": "fa-solid fa-ruler",
    "value": "Seller ships",
    "label": "Your dispatch, your returns"
  },
  {
    "icon": "fa-solid fa-cloud-rain",
    "value": "Value outdoor",
    "label": "Family walking and camping"
  }
];

const heroChecks = [
  "Verified route: Mountain Warehouse runs a real third-party marketplace on Mirakl beside its own label, recruiting UK-registered, UK VAT-registered companies holding stock in the UK",
  "You ship, track and take returns while Mountain Warehouse handles first-line customer care — so dispatch discipline is your rating",
  "A value family-outdoor shopper, not an expedition one: waterproof ratings and tog counts explained in plain English at keen prices"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Applying without UK stock",
    "body": "An overseas warehouse and no UK VAT number ends the conversation immediately."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Duplicating the own label",
    "body": "Another mid-price waterproof jacket gives the marketplace team no reason to say yes."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Expedition copy, family shopper",
    "body": "Alpine jargon for customers buying for the school run and a wet weekend in the Lakes."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Waterproof claims without numbers",
    "body": "No hydrostatic head, seam or breathability data, so filters and shoppers pass by."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Boots sized optimistically",
    "body": "Hiking boot returns from buyers who needed a half size and thicker socks."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Tents with no packed size",
    "body": "Berth, weight, pitch time and porch height missing at the decision moment."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Dispatch slower than the host",
    "body": "Own-label parcels arrive first and your rating absorbs the comparison."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns muddy and unplanned",
    "body": "Worn boots and pitched tents with no inspection, cleaning or resale policy."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Price above the value ceiling",
    "body": "Premium RRPs in a shop famous for permanent-sale pricing."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Summer stock in September",
    "body": "Camping ranges that missed May half-term and festival season."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Mirakl data rejected",
    "body": "Category attributes and value lists mapped carelessly from an Amazon feed."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Kids sizes by age alone",
    "body": "No height guidance for parents buying ski and school outdoor kit."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Marketplace Application and Mirakl Management",
    "body": "Eligibility file, seller portal, orders and messages run to Mountain Warehouse standards.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Technical Outdoor Catalogue",
    "body": "Waterproof ratings, insulation, weights and packed sizes mapped to Mirakl attributes."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Outdoor Search Optimisation",
    "body": "Walking boots, festival tent, kids waterproofs — the phrases families actually type.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions at Value Prices",
    "body": "Sale events and seasonal offers priced against commission, carriage and returns.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Season Management",
    "body": "Camping, festival, back-to-school, ski and winter walking planned around UK weather."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography in Real Weather",
    "body": "Tents pitched, jackets rained on, boots on paths rather than white voids.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Sizing and Returns Reduction",
    "body": "Boot fit, kids heights and layering guidance that stops bracketing.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "UK Outdoor Channel Planning",
    "body": "Mountain Warehouse beside Amazon, eBay and your store, with Decathlon prices watched.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Range Case",
    "items": [
      "Gaps beside the own label identified",
      "Value price points tested",
      "UK stock and dispatch proof prepared"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Technical Data",
    "items": [
      "Hydrostatic head and breathability",
      "Insulation, tog and temperature ratings",
      "Weight, packed size and berth",
      "Materials, care and UK compliance"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Plain-English Listings",
    "items": [
      "School run, dog walk, DofE, festival",
      "Boot fit with sock advice",
      "Kids sizing by height",
      "Tent pitch time and porch space"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Mirakl Maintenance",
    "items": [
      "Attribute and value-list errors fixed",
      "Stock synced before bank holidays",
      "Seasonal lines retired cleanly",
      "Return reasons fed into copy"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Mirakl orders and messages checked daily",
    "Dispatch cut-offs matched to carrier runs",
    "Tracking uploaded on every parcel"
  ],
  [
    "Returns inspected, cleaned or written off",
    "Second-line customer questions answered",
    "Stock held in the UK, counted honestly"
  ],
  [
    "Commission invoices reconciled",
    "Price checks against own label and Decathlon",
    "Weekly note on sizes and tents running low"
  ]
];

const organicLists: string[][] = [
  [
    "Family outdoor phrases, not expedition jargon",
    "Waterproof, insulated and lightweight terms placed properly",
    "Category and filter attributes completed"
  ],
  [
    "Boot, tent and jacket titles with key specs",
    "Kids and pet ranges placed where parents browse",
    "Reviews earned on core lines"
  ],
  [
    "Seasonal content before half-term",
    "Own-label comparison watched",
    "Search terms from Amazon and Google reused sensibly"
  ]
];

const paidLists: string[][] = [
  [
    "Sale-event offers built by margin",
    "Bank-holiday camping bundles",
    "Festival tent and sleeping bag sets"
  ],
  [
    "Back-to-school waterproofs in August",
    "Ski and snow gear before half-term trips",
    "Black Friday depth agreed early"
  ],
  [
    "Discounts net of commission and carriage",
    "No price war with the host label",
    "Clearance of last season's colours"
  ]
];

const healthLists: string[][] = [
  [
    "Late dispatch and cancellation rates",
    "Mirakl listing rejections",
    "Return rate by boot size and tent"
  ],
  [
    "Delivery times across the UK and Highlands",
    "Customer messages and ratings",
    "Stock accuracy in peak weekends"
  ],
  [
    "UK compliance and labelling current",
    "Price errors before promotions",
    "Exception list every week"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "A folded shirt with wallet, glasses and accessories laid out flat",
    "title": "Tent pitched properly"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "A folded top, cap, sunglasses and shoes on a coral background",
    "title": "Jacket in rain"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing stacked neatly inside an open cardboard box",
    "title": "Boots on a path"
  },
  {
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "Shoes, folded clothing and accessories on a dark background",
    "title": "Kids waterproofs"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A hand holding a phone showing a clothing shopping grid",
    "title": "Festival kit"
  },
  {
    "img": "/images/can-ind-sports.webp",
    "alt": "Athletes training with resistance bands in a dark gym",
    "title": "Sleeping bag packed size"
  },
  {
    "img": "/images/usa-ind-sports.webp",
    "alt": "A group fitness class working with resistance bands",
    "title": "Dog-walking layers"
  },
  {
    "img": "/images/uk-journey-research.webp",
    "alt": "A woman researching a purchase on a laptop at home",
    "title": "Ski half-term"
  }
];

const creativeLists: string[][] = [
  [
    "Tents pitched with people for scale",
    "Jackets shown in rain, hood up",
    "Boot tread and ankle support close-ups",
    "Packed size beside a rucksack"
  ],
  [
    "Kids fit by height graphic",
    "Layering system explained visually",
    "Sleeping bag temperature guide",
    "Honest colour in British daylight"
  ]
];

const journeyLabels = [
  "Weekend planned",
  "Specs checked",
  "Size chosen",
  "Weather tested"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Specs Translated",
    "items": [
      "10,000mm explained as all-day rain",
      "Temperature ratings with season guidance",
      "Weight stated for DofE packs"
    ]
  },
  {
    "title": "Fit",
    "items": [
      "Boot half sizes and sock advice",
      "Kids heights, not just ages",
      "Jacket length over layers"
    ]
  },
  {
    "title": "Value",
    "items": [
      "Prices a Mountain Warehouse shopper believes",
      "Bundles for camping and festivals",
      "Sale depth without fake RRPs"
    ]
  },
  {
    "title": "Service",
    "items": [
      "Dispatch as fast as the host",
      "Highlands and islands delivery honest",
      "Returns route clear before purchase"
    ]
  }
];

const campaignTimeline = [
  "Application",
  "Mirakl build",
  "Spring camping",
  "Festivals",
  "Back to school",
  "Winter walking"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Camping Season",
    "items": [
      "May half-term and bank holidays",
      "Tents, chairs, cool boxes and lights",
      "Festival kit through summer"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Back to School",
    "items": [
      "Waterproofs, boots and rucksacks",
      "Kids heights and growth room",
      "August stock depth protected"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Winter and Ski",
    "items": [
      "Insulated jackets and thermals",
      "Ski goggles and gloves before half-term",
      "Dog-walking and commuting layers"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "British Weather",
    "items": [
      "Rain spikes answered with stock, not ads",
      "Heatwave paddling and shade lines",
      "Clearance when seasons turn"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Eligibility first",
    "body": "UK company, VAT, UK stock and dispatch capability checked before any pitch."
  },
  {
    "num": "02",
    "title": "Range gap case",
    "body": "What you add beside the own label, at prices its shoppers pay."
  },
  {
    "num": "03",
    "title": "Application",
    "body": "The sellers-site approach with catalogue, compliance and fulfilment evidence."
  },
  {
    "num": "04",
    "title": "Mirakl build",
    "body": "Attributes, technical data, images and stock sync tested in the portal."
  },
  {
    "num": "05",
    "title": "Trade a season",
    "body": "Camping or winter run closely, returns read boot by boot."
  },
  {
    "num": "06",
    "title": "Widen carefully",
    "body": "Kids, pets, cycling or garden added where the host wants breadth."
  }
];

const fitRows = [
  {
    "goal": "Get accepted",
    "fit": "Eligibility and a range-gap case the marketplace team can approve."
  },
  {
    "goal": "Reach family outdoor shoppers",
    "fit": "Plain-English specs at value prices."
  },
  {
    "goal": "Sell tents and camping kit",
    "fit": "Berth, packed size and festival timing done properly."
  },
  {
    "goal": "Reduce boot returns",
    "fit": "Fit, half sizes and sock guidance."
  },
  {
    "goal": "Launch kids outdoor",
    "fit": "Height sizing and back-to-school depth."
  },
  {
    "goal": "Add pets, cycling or garden",
    "fit": "Categories the marketplace was built to widen."
  },
  {
    "goal": "Fix Mirakl rejections",
    "fit": "Attribute mapping cleaned to publication."
  },
  {
    "goal": "Balance Amazon dependence",
    "fit": "An outdoor-intent UK channel with calmer comparison."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "We Checked the Route Exists",
    "body": "A Mirakl marketplace with stated UK requirements, not a rumour or a wholesale hope."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Value Shopper Literacy",
    "body": "Permanent-sale pricing understood without destroying your margin."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Technical but Plain",
    "body": "Hydrostatic head in the data, all-day rain in the copy."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Seller-Ships Discipline",
    "body": "Cut-offs, tracking and muddy returns engineered properly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "British Seasons",
    "body": "Half-term, festivals, DofE and the first cold snap in the plan."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Mirakl Fluency",
    "body": "Portals, value lists and feeds across UK retail marketplaces."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Own-Label Diplomacy",
    "body": "Complement the host range; never pick a price fight with it."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Returns Read Honestly",
    "body": "A returned boot is sizing data wearing mud."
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
    "name": "Illustrative: Festival tent brand",
    "sub": "Mountain Warehouse scenario — camping",
    "img": "/images/fsh-acquisition.webp",
    "alt": "A creator smiling beside a camera on a tripod in a living room",
    "gallery": "Pitched-tent photography",
    "challenge": "A hypothetical tent range lists berth only, with no packed size or pitch time.",
    "services": "Technical data, photography, seasonal stock.",
    "strategy": "Add weight, porch and pitch details, photograph tents occupied, stock before May.",
    "result": "Illustrative outcome: families can choose confidently; no client figures claimed.",
    "metrics": [
      {
        "value": "Complete",
        "label": "Specs"
      },
      {
        "value": "Pitched",
        "label": "Photos"
      },
      {
        "value": "Ready",
        "label": "For May"
      }
    ]
  },
  {
    "name": "Illustrative: Kids waterproof label",
    "sub": "Mountain Warehouse scenario — back to school",
    "img": "/images/fsh-conversion.webp",
    "alt": "Two women looking at a phone and payment card over coffee",
    "gallery": "Height sizing",
    "challenge": "An imagined kids brand sizes by age and parents bracket two sizes.",
    "services": "Sizing content, August planning.",
    "strategy": "Size by height, show growth room, deepen school-run colours.",
    "result": "Illustrative outcome: fewer exchanges in the August rush.",
    "metrics": [
      {
        "value": "Height",
        "label": "Sizing"
      },
      {
        "value": "Deeper",
        "label": "August stock"
      },
      {
        "value": "Fewer",
        "label": "Exchanges"
      }
    ]
  },
  {
    "name": "Illustrative: Pet outdoor range",
    "sub": "Mountain Warehouse scenario — category gap",
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Clothing rails and mannequins in an industrial-style store",
    "gallery": "Range-gap application",
    "challenge": "A sample pet brand pitches generic accessories the host already carries.",
    "services": "Application, range edit.",
    "strategy": "Lead with dog-walking coats, travel and camping pet kit the own label lacks.",
    "result": "Illustrative outcome: a clearer reason for the marketplace to say yes.",
    "metrics": [
      {
        "value": "Clear",
        "label": "Gap"
      },
      {
        "value": "UK",
        "label": "Stock"
      },
      {
        "value": "Focused",
        "label": "Range"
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
    <div className="mtw-card-head">
      <span className="mtw-tile mtw-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mtw-list-card">
      <div className="mtw-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MountainWarehouseSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mtw-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Mountain Warehouse Seller Management</Pill>
              <h1>Mountain Warehouse Marketplace Management for UK Outdoor Brands</h1>
              <p className="lead">Mountain Warehouse opened its website to third-party brands in 2022, on Mirakl, beside a much-loved own label. Sellers must be UK companies, UK VAT registered, shipping from UK stock. We manage the application, portal, technical catalogue and seasonal trading for outdoor, kids, cycling, garden and pet brands.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mtw-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Mountain Warehouse audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mtw-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/uk-ind-sports.webp"
                  alt="A group training with resistance bands under coloured gym lighting"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mtw-hero-stats">
                {heroStats.map((s) => (
                  <div className="mtw-hero-stat" key={s.label}>
                    <span className="mtw-hero-stat-icon">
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
      <section className="section mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>What stops outdoor brands here</h2>
            <p className="lead">Eligibility, own-label duplication and expedition copy for family shoppers cause most of the damage.</p>
          </div>
          <div className="mtw-prob-grid">
            {problems.map((pr) => (
              <article className="mtw-prob-card" key={pr.title}>
                <span className="mtw-tile mtw-tile-orange mtw-tile-lg">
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
      <section className="section section-soft mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Services for the Mirakl marketplace</h2>
            <p className="lead">Application, Mirakl data, search, promotions and seasons — specific to a value outdoor marketplace.</p>
          </div>
          <div className="mtw-services-grid">
            {services.map((sv) => (
              <article className="mtw-service-card" key={sv.num}>
                <p className="mtw-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mtw-closing">Comparing UK outdoor channels? See <Link href="/platforms/">all platforms we manage</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Seller-ships operations, done daily</h2>
            <p className="lead">You dispatch and take the returns; Mountain Warehouse fronts the customer. Speed is your rating.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mtw-closing">Dispatch discipline comes from our <Link href="/ecommerce-management/">eCommerce management</Link> service.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Technical listings families understand</h2>
            <p className="lead">Hydrostatic head, tog, berth and packed size in the data; school run and dog walk in the words.</p>
          </div>
          <div className="mtw-ops-grid">
            {catalogCards.map((c) => (
              <article className="mtw-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mtw-closing">A tent without a packed size is a tent a family cannot plan a car boot around.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Found for walking boots and festival tents</h2>
            <p className="lead">Families search kids waterproofs and festival tent, then filter by size, rating and price.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mtw-closing">Outdoor keyword work follows our <Link href="/ecommerce-seo/">eCommerce SEO</Link> method.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Promotions in a value shop</h2>
            <p className="lead">Sale pricing that respects commission, carriage and a shopper trained to expect value.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mtw-closing">Promotion economics as set out on <Link href="/ecommerce-ppc/">PPC and paid advertising</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Photography in British weather</h2>
            <p className="lead">Tents pitched, jackets rained on, boots muddy. White-background gloss convinces nobody outdoors.</p>
          </div>
          <div className="mtw-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mtw-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mtw-bullets-card">
            <div className="mtw-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mtw-closing">Studio and location process: <Link href="/ecommerce-creative-content/">creative and content</Link>.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mtw-page mtw-navy">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Specs, fit and dispatch speed</h2>
            <p className="lead">Checkout is theirs. Fit guidance, spec clarity and dispatch honesty are yours.</p>
          </div>
          <div className="mtw-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mtw-journey-item">
                <h4 className="mtw-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mtw-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mtw-conv-grid">
            {conversionCards.map((c) => (
              <article className="mtw-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mtw-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mtw-closing mtw-closing-navy">Never start a price war with the host's own label in the host's own shop.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Ratings, returns and Mirakl health</h2>
            <p className="lead">Late parcels, rejected attributes and boot returns caught weekly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Half-term, festivals and the first frost</h2>
            <p className="lead">May half-term, festivals, back to school, ski trips and winter walking.</p>
          </div>
          <div className="mtw-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mtw-timeline-item">
                <h4 className="mtw-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mtw-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mtw-ops-grid">
            {campaignCards.map((c) => (
              <article className="mtw-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mtw-closing">British rain is a demand signal if the stock is already there.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Application to first season</h2>
            <p className="lead">Eligibility, gap case, application, Mirakl build, then a season traded properly.</p>
          </div>
          <div className="mtw-steps-grid">
            {steps.map((st) => (
              <article className="mtw-step-card" key={st.num}>
                <p className="mtw-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mtw-closing">Eligibility first saves everyone a hopeful application.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Jobs this marketplace does well</h2>
            <p className="lead">Acceptance, camping, kids or returns — choose the job.</p>
          </div>
          <div className="mtw-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mtw-compare-row${i % 2 === 1 ? " mtw-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why outdoor brands use us</h2>
            <p className="lead">Verified route, Mirakl fluency and British weather in the calendar.</p>
          </div>
          <div className="mtw-why-grid">
            {whyUs.map((w) => (
              <article className="mtw-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative Mountain Warehouse scenarios</h2>
            <p className="lead">Worked examples of common situations. Illustrative scenarios, not named client results.</p>
          </div>
          <div className="mtw-case-grid">
            {cases.map((c) => (
              <article className="mtw-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mtw-case-sub">{c.sub}</p>
                <Image className="mtw-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mtw-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mtw-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mtw-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mtw-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mtw-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mtw-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mtw-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mtw-case-btns">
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
      <section className="section mtw-page">
        <div className="container">
          <div className="mtw-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Mountain Warehouse seller FAQs</h2>
            <p className="lead">Eligibility, commission and returns answered. More on <Link href="/faqs/">our FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mtw-page final-cta-blue mtw-cta">
        <div className="container">
          <h2>Does your range widen theirs?</h2>
          <p className="lead">Send your range, UK stock position and price points. We will tell you whether you widen the Mountain Warehouse offer or duplicate it, before you apply.</p>
          <div className="btn-row mtw-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Mountain Warehouse audit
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
