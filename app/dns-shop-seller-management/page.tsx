import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "DNS Shop Seller Management Agency | Russia Electronics Retail",
  description: "DNS Shop supplier management in Russia: store-network electronics, PC configurator, DEXP competition, EAC compliance and lawful local trade only.",
  alternates: { canonical: "https://dazzlecommerce.com/dns-shop-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/dns-shop-seller-management/",
    siteName: "Dazzle Commerce",
    title: "DNS Shop Seller Management Agency | Russia Electronics Retail",
    description: "DNS Shop supplier management in Russia: store-network electronics, PC configurator, DEXP competition, EAC compliance and lawful local trade only.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DNS Shop Seller Management Agency | Russia Electronics Retail",
    description: "DNS Shop supplier management in Russia: store-network electronics, PC configurator, DEXP competition, EAC compliance and lawful local trade only.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do I sell on DNS Shop?",
    "a": "Primarily as a curated supplier to DNS's buying teams, for online and, where the range earns it, the store estate. DNS is not an open cross-border marketplace. A credible approach needs a Russian entity or established local distributor, compliant stock, Russian catalogue data, warranty service and a reason the range beats or complements own brands such as DEXP."
  },
  {
    "q": "What are DNS supplier fees and terms?",
    "a": "There is no public tariff. Wholesale margin, logistics to a national estate, promotional and instalment funding, returns, warranty and payment terms are negotiated by category in roubles. We model the estate economics, not just the online price, before you commit."
  },
  {
    "q": "Can foreign brands supply DNS under sanctions?",
    "a": "Only where every relevant law allows it: sanctions, export controls on electronics and components, banking restrictions and Russian import, labelling and marking rules. Many products cannot lawfully be supplied, and we will not design evasion, disguised parallel import or payment workarounds. Get legal advice first; uncertainty means we decline."
  },
  {
    "q": "Who is eligible in practice?",
    "a": "Russian manufacturers and lawful local distributors with EAC certification, Честный знак marking where required, Russian manuals and labelling, service coverage, rouble banking and stock depth for a national retailer. Online-only thinking rarely survives a DNS range meeting."
  },
  {
    "q": "How do we compete with DEXP and DNS own brands?",
    "a": "Not by being a slightly dearer copy. Own label sets the value floor, so your range needs performance, reliability, warranty, design or a niche DEXP does not serve — evidenced in specifications and failure rates, not adjectives."
  },
  {
    "q": "Why does the PC configurator matter?",
    "a": "Builders assemble systems inside DNS, and components with complete, accurate compatibility data get chosen; incomplete ones are invisible or returned. Sockets, chipsets, clearances, power and memory support are sales content."
  },
  {
    "q": "Who handles warranty and service?",
    "a": "Obligations are split by agreement between supplier, DNS and service centres, under Russian consumer law. In smaller cities the local shop is the brand, so service routes and spare parts need planning before launch."
  },
  {
    "q": "DNS or Citilink, M.Video and Ozon?",
    "a": "DNS offers estate reach and builder credibility; Citilink is the price-led discounter; M.Video-Eldorado leans appliances and service; Ozon brings marketplace scale. Lawful local brands should sequence them by category and service capacity."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "ДНС",
    "label": "Stores across Russia"
  },
  {
    "icon": "fa-solid fa-microchip",
    "value": "DEXP",
    "label": "Own brand sets the floor"
  },
  {
    "icon": "fa-solid fa-certificate",
    "value": "Configurator",
    "label": "Builders choose components"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Lawful only",
    "label": "EAC, marking, roubles"
  }
];

const heroChecks = [
  "Sanctions, export controls and payments checked before any commercial conversation, with no grey routes offered",
  "Range argued against DEXP and the live shelf, city by city and category by category",
  "Compatibility and specification data complete enough for filters, comparison and the configurator"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Unlawful supply dressed as entry",
    "body": "Controlled components, sanctioned brands or payment tricks. We stop the conversation there."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "A dearer copy of DEXP",
    "body": "No performance, reliability or warranty reason for a buyer to give you the shelf."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Online thinking for an estate retailer",
    "body": "No plan for store stock, smaller cities, service or working capital."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "EAC, marking or manuals missing",
    "body": "Documents absent when compliance asks, season already moving."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Configurator data incomplete",
    "body": "Sockets, clearances, power or memory support blank, so builders never choose the part."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Specifications from another market",
    "body": "Wrong plugs, layouts, revisions, voltage or warranty terms for Russia."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Availability concentrated in Moscow",
    "body": "A national listing customers in the regions cannot collect."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Warranty without service coverage",
    "body": "Failure in a small city becoming a review, a return and a range problem."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Instalment and promotion costs ignored",
    "body": "Headline price agreed before funding mechanics entered the model."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Appliances without dimensions",
    "body": "Fridges and washers returned because doorways and niches were never addressed."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Gaming launches missed",
    "body": "Releases and school season discovered after competitors stocked."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Russian reviews unread",
    "body": "Failure patterns and firmware issues repeating under your own listings."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "DNS Readiness and Legality Review",
    "body": "Entity, sanctions, compliance and estate fit before commercial work.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Range Strategy Against Own Brand",
    "body": "Gaps DEXP leaves, priced and evidenced properly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Russian Catalogue and Compatibility",
    "body": "Specifications for filters, comparison and the configurator.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions and Instalments",
    "body": "National events modelled in roubles, margin first.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Warranty and Service Management",
    "body": "Service centres, spares and consumer-law obligations."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Electronics Creative",
    "body": "Ports, clearances, dimensions and in-the-box content.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Availability and Conversion",
    "body": "City stock truth and collection promises kept.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Range Review and Expansion",
    "body": "Estate evidence and adjacent categories argued well.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Shelf Research",
    "items": [
      "Live DNS range and DEXP mapped by specification and price",
      "Citilink, M.Video and Ozon compared where lawful",
      "Lines an estate can move, chosen deliberately"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Data",
    "items": [
      "Every filter and configurator attribute completed",
      "Russian revisions, plugs, layouts and manuals",
      "Compatibility, clearances and dimensions plain",
      "Warranty and service terms accurate"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Range and Estate Architecture",
    "items": [
      "Online, key-city and national scenarios",
      "Hero, builder and long-tail lines distinguished",
      "Promotional and instalment funding planned",
      "Accessories and bundles with a margin case"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Trading Improvement",
    "items": [
      "Filter and configurator visibility by SKU",
      "Reviews, claims and returns turned into fixes",
      "Regional availability defended",
      "Evidence ready for range review"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Catalogue, EAC and marking documents kept current",
    "Store and online availability monitoring",
    "Rouble price and own-brand checks"
  ],
  [
    "Warranty, service and returns exceptions handled",
    "Spares and service-centre coordination",
    "Russian questions and reviews answered properly"
  ],
  [
    "National event setup with margin sign-off",
    "Reporting DNS buyers would recognise",
    "Weekly fixes by revenue and risk"
  ]
];

const organicLists: string[][] = [
  [
    "Russian titles with exact model codes",
    "Specification and compatibility attributes complete",
    "Configurator data tested like a builder"
  ],
  [
    "Category and comparison placement argued",
    "Reviews read for failure patterns",
    "Seasonal content for school, gaming and renovation"
  ],
  [
    "Regional stock protected, not just Moscow",
    "DEXP and competitor moves watched",
    "Content updated with revisions and firmware"
  ]
];

const paidLists: string[][] = [
  [
    "National promotions modelled across the estate",
    "Instalment funding costed by line",
    "Gifting and school peaks planned early"
  ],
  [
    "Bundles for builders and families with margin cases",
    "Sponsored visibility where eligible and incremental",
    "Hero lines separated from long tail"
  ],
  [
    "Incrementality questioned against filter traffic",
    "Spend balanced across lawful Russian channels",
    "Quick stops when service or margin suffers"
  ]
];

const healthLists: string[][] = [
  [
    "EAC, Честный знак and document expiry monitored",
    "Warranty claims and failure rates by region",
    "Service-centre turnaround and spares watched"
  ],
  [
    "Ratings and Russian review themes",
    "Availability from Kaliningrad to Vladivostok",
    "Returns reasons coded and acted on"
  ],
  [
    "Price architecture against DEXP and rivals",
    "Regulatory change briefed before deadlines",
    "A weekly exception list with owners"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/can-ind-electronics.webp",
    "alt": "An audio store display of headphones and speakers under an Audio Lab sign",
    "title": "Boards, cases and cooling"
  },
  {
    "img": "/images/dub-ind-electronics.webp",
    "alt": "Colourful headphones arranged on a slatted wooden wall display",
    "title": "Finished PCs and laptops"
  },
  {
    "img": "/images/ind-ind-electronics.webp",
    "alt": "A retail display of headphones, speakers and audio accessories with price cards",
    "title": "Appliances that fit"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "Headphones and speakers arranged on light wooden shelving",
    "title": "Gaming and monitors"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Ports and clearances"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "Workers loading boxed furniture into a delivery truck on a city street",
    "title": "Smart home and tools"
  },
  {
    "img": "/images/international-ecommerce-expansion-area-warehouse.webp",
    "alt": "A warehouse worker checking boxed stock on tall shelving",
    "title": "In the box and manuals"
  },
  {
    "img": "/images/aliexpress-tile-store.webp",
    "alt": "A seller reviewing an online store dashboard on a desktop monitor",
    "title": "Service and warranty"
  }
];

const creativeLists: string[][] = [
  [
    "Ports, slots, radiators and clearances close up",
    "Dimensions and doorway measurements diagrammed",
    "Compatibility shown for builders",
    "Russian keyboard, plug and documents visible"
  ],
  [
    "In-the-box contents laid out honestly",
    "Build, install and setup clips",
    "Specification and energy labels legible",
    "Actual revisions, not launch renders"
  ]
];

const journeyLabels = [
  "Compare specs",
  "Configure or choose",
  "Check local stock",
  "Collect and get service"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Value Against DEXP",
    "items": [
      "Performance and reliability evidenced",
      "Instalments and promotions explained",
      "Channel pricing that protects DNS"
    ]
  },
  {
    "title": "Data Builders Trust",
    "items": [
      "Compatibility complete and revision-accurate",
      "Dimensions, power and clearances clear",
      "Reviews answered in Russian"
    ]
  },
  {
    "title": "A Shop Nearby",
    "items": [
      "Regional availability honest",
      "Collection promises kept in peak",
      "Substitutes ready when lines end"
    ]
  },
  {
    "title": "Service After Sale",
    "items": [
      "Local warranty route explained",
      "Spares and turnaround planned",
      "Failure patterns fixed at source"
    ]
  }
];

const campaignTimeline = [
  "Compliance checked",
  "Range agreed",
  "Estate stocked",
  "Peak weeks",
  "Service reviewed",
  "Range review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Russia's Retail Year",
    "items": [
      "New Year, February and March gifting, renovation, back to school, gaming and autumn sales",
      "Estate stock committed by region, not headline volume",
      "Components, appliances and finished PCs planned separately"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotional Mechanics",
    "items": [
      "Discounts, bundles and instalments modelled in roubles",
      "Hero lines with regional cover",
      "Own-brand and competitor prices checked first"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Visibility in Season",
    "items": [
      "Filters and configurator perfected before peak",
      "Event placement where eligible",
      "Local availability defended"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Afterwards",
    "items": [
      "Margin, warranty and returns together",
      "What the buyer will ask, answered",
      "Lessons into next season's shelf"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Legality First",
    "body": "Entity, sanctions, controls, payments and rules. Not lawful, not a project."
  },
  {
    "num": "02",
    "title": "Find the Shelf Gap",
    "body": "DEXP and competitors mapped, range and estate scenarios priced."
  },
  {
    "num": "03",
    "title": "Compliance and Content",
    "body": "EAC, marking, Russian data, compatibility and service routes."
  },
  {
    "num": "04",
    "title": "Launch With Regional Stock",
    "body": "Online and shops coherent from day one."
  },
  {
    "num": "05",
    "title": "Trade and Service",
    "body": "Reviews, claims and availability fixed weekly."
  },
  {
    "num": "06",
    "title": "Earn More Estate",
    "body": "Evidence for review, categories added when service can carry them."
  }
];

const fitRows = [
  {
    "goal": "Supply DNS lawfully",
    "fit": "Entity, compliance and estate readiness in order."
  },
  {
    "goal": "Beat the own-brand comparison",
    "fit": "Evidence on performance, reliability and warranty."
  },
  {
    "goal": "Get chosen in the configurator",
    "fit": "Compatibility data completed and tested."
  },
  {
    "goal": "Fix regional availability",
    "fit": "Stock where shops and customers are."
  },
  {
    "goal": "Cut appliance returns",
    "fit": "Dimensions, installation and expectation content."
  },
  {
    "goal": "Win school or New Year",
    "fit": "Estate stock and promotions planned early."
  },
  {
    "goal": "Repair service reputation",
    "fit": "Spares, centres and failure-pattern fixes."
  },
  {
    "goal": "Sequence Russian retail",
    "fit": "Citilink, M.Video or Ozon where lawful."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Estate Thinking",
    "body": "Shelf, working capital and service across a country, not a product feed."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Legality Before Revenue",
    "body": "Export controls are an answer, not a puzzle to route around."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "DEXP in the Analysis",
    "body": "Your real competitor is on the next shelf and we price against it."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Builder-Grade Data",
    "body": "Configurator and filter data completed by people who build PCs."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Regional Truth",
    "body": "Moscow availability is not national availability."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Service Planned",
    "body": "Warranty and spares arranged before the first failure."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "No Grey Routes",
    "body": "No disguised imports, paper entities or payment workarounds."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Evidence for Buyers",
    "body": "Trading, claims and stock kept review-ready."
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
    "name": "Illustrative: a components supplier",
    "sub": "DNS — boards, cases and cooling",
    "img": "/images/jumia-case-voltway.webp",
    "alt": "A seller working on a laptop showing an orange sales dashboard",
    "gallery": "Component range",
    "challenge": "Solid parts absent from configurator choices, clearances and power data incomplete, builders returning mismatches.",
    "services": "Compatibility catalogue and builder content.",
    "strategy": "Sockets, chipsets, dimensions and power completed in Russian, revisions separated, regional stock matched to demand.",
    "result": "Parts chosen because the data lets builders trust them. Illustrative, not a client claim.",
    "metrics": [
      {
        "value": "Chosen",
        "label": "In the configurator"
      },
      {
        "value": "Exact",
        "label": "Clearances and power"
      },
      {
        "value": "Regional",
        "label": "Stock truth"
      }
    ]
  },
  {
    "name": "Illustrative: appliances against own brand",
    "sub": "DNS — home appliances",
    "img": "/images/bri-case-kitchenary.webp",
    "alt": "A bright kitchen with white cabinetry, a range cooker and red cookware",
    "gallery": "Appliance range",
    "challenge": "A lawful local brand priced above DEXP with no reliability or service argument.",
    "services": "Range strategy, warranty and content.",
    "strategy": "Gap analysis by specification, failure and service evidence, dimensions and installation pages, spares planned.",
    "result": "A reason for the shelf beyond being different. Illustrative only.",
    "metrics": [
      {
        "value": "Evidenced",
        "label": "Reliability case"
      },
      {
        "value": "Planned",
        "label": "Service and spares"
      },
      {
        "value": "Measured",
        "label": "Every appliance"
      }
    ]
  },
  {
    "name": "Illustrative: a review that stopped a plan",
    "sub": "DNS — legality and readiness",
    "img": "/images/noon-tile-main.webp",
    "alt": "A white game controller with colourful buttons on a plain background",
    "gallery": "Readiness review",
    "challenge": "Controlled electronics, no local entity and a request to find a route around restrictions.",
    "services": "Legality review and a refusal.",
    "strategy": "Controls and payment risks named, no evasion designed, lawful conditions explained.",
    "result": "Protecting a brand from its own market-entry plan is real work. Illustrative scenario only.",
    "metrics": [
      {
        "value": "Checked",
        "label": "Controls and sanctions"
      },
      {
        "value": "Refused",
        "label": "Workarounds"
      },
      {
        "value": "Clear",
        "label": "Conditions for lawful trade"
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
    <div className="dns-card-head">
      <span className="dns-tile dns-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="dns-list-card">
      <div className="dns-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function DnsShopSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero dns-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">DNS Shop Seller Management</Pill>
              <h1>DNS Shop, Where the Store Network Is the Strategy</h1>
              <p className="lead">ДНС — DNS — started in Vladivostok and grew into one of Russia's largest electronics retailers, with shops in cities large and small, a powerful online store, a PC configurator builders genuinely use, service infrastructure and own brands such as DEXP setting the price floor in category after category. This is supplier retail, not an open marketplace: buyers choose ranges for an estate, and your product competes with DNS's own label on the next shelf. Since 2022 sanctions, export controls, payments and Russian rules also decide who may trade at all. We work only with lawful local business, and we say so at the start. In many smaller cities DNS is simply where electronics are bought, which gives a listed brand reach that online-only retailers cannot match — and service obligations that follow the product home.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row dns-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a DNS Shop audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="dns-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/usa-ind-electronics.webp" alt="Shelves of headphones and cameras in a dark electronics retail display" width={1920} height={1280} priority />
              </div>
              <div className="dns-hero-stats">
                {heroStats.map((s) => (
                  <div className="dns-hero-stat" key={s.label}>
                    <span className="dns-hero-stat-icon">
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
      <section className="section dns-page">
        <div className="container">
          <div className="dns-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
            <h2>Why DNS is a harder shelf than it looks</h2>
            <p className="lead">A DNS buyer is allocating shelf, service capacity and working capital across a country. A feed of products is not an argument. Working capital, regional logistics, spare parts and own-brand comparison are all in the buyer's head, whether or not they appear in your presentation.</p>
          </div>
          <div className="dns-prob-grid">
            {problems.map((pr) => (
              <article className="dns-prob-card" key={pr.title}>
                <span className="dns-tile dns-tile-orange dns-tile-lg">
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
      <section className="section section-soft dns-page">
        <div className="container">
          <div className="dns-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
            <h2>Our DNS supplier service</h2>
            <p className="lead">Eight services for store-network electronics: legality and compliance, range logic against DEXP, content, availability and service.</p>
          </div>
          <div className="dns-services-grid">
            {services.map((sv) => (
              <article className="dns-service-card" key={sv.num}>
                <p className="dns-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="dns-closing">Lawful local suppliers may also weigh <Link href="/citilink-seller-management/">Citilink</Link> or browse <Link href="/platforms/">all platforms we support</Link> by category and service capacity.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft dns-page">
        <div className="container">
          <div className="dns-head">
            <Pill icon="fa-solid fa-globe" center>Operations</Pill>
            <h2>Keeping a DNS range alive in stores and online</h2>
            <p className="lead">Stock, prices, content and warranty information kept coherent between dns-shop.ru and shops from Kaliningrad to Vladivostok.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="dns-closing">The discipline behind our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to a DNS estate, configurator and service network.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section dns-page">
        <div className="container">
          <div className="dns-head">
            <Pill icon="fa-solid fa-box-open" center>Catalog</Pill>
            <h2>Pages for builders, families and service desks</h2>
            <p className="lead">Builders read sockets and timings; families read dimensions and noise levels. DNS pages have to serve both without lying to either. Finished PCs and laptops need upgrade paths and warranty clarity, appliances need installation reality, and accessories need compatibility that prevents the second trip to the shop.</p>
          </div>
          <div className="dns-ops-grid">
            {catalogCards.map((c) => (
              <article className="dns-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dns-closing">Compatibility fields decide whether builders can choose a component at all. Incomplete data is not a content gap; it is absence from the shelf.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft dns-page">
        <div className="container">
          <div className="dns-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>Organic</Pill>
            <h2>Search, filters and the PC configurator</h2>
            <p className="lead">Filters, comparison, reviews and the configurator decide component sales long before a banner does.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="dns-closing">DNS filters, comparison and Google reward different data. Website method is on our <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  dns-page">
        <div className="container">
          <div className="dns-head">
            <Pill icon="fa-solid fa-bullseye" center>Paid</Pill>
            <h2>Promotions across a national estate</h2>
            <p className="lead">National promotions, instalment mechanics and seasonal events, modelled across an estate rather than a web page. Instalment offers and national events can move an estate quickly, which is exactly why funding, stock cover and service capacity are modelled together.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="dns-closing">National promotions and instalments sit inside wider paid planning on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft dns-page">
        <div className="container">
          <div className="dns-head">
            <Pill icon="fa-solid fa-camera" center>Creative</Pill>
            <h2>Content for components, appliances and gaming</h2>
            <p className="lead">Boards, cases, appliances and gaming gear shown with ports, clearances, compatibility and what service looks like.</p>
          </div>
          <div className="dns-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="dns-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="dns-bullets-card">
            <div className="dns-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="dns-closing">Clearances, dimensions and build content standards are on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section dns-page dns-navy">
        <div className="container">
          <div className="dns-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Conversion</Pill>
            <h2>Conversion with a shop down the road</h2>
            <p className="lead">Collection today in a local shop is DNS's conversion weapon. Availability truth is therefore marketing. A customer who can collect today and return to a person tomorrow judges availability and warranty as part of the product, not as after-sales detail.</p>
          </div>
          <div className="dns-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="dns-journey-item">
                <h4 className="dns-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dns-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dns-conv-grid">
            {conversionCards.map((c) => (
              <article className="dns-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list dns-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="dns-closing dns-closing-navy">Being dearer than DEXP without evidence is not a position. Reliability, warranty and performance have to be shown, line by line.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  dns-page">
        <div className="container">
          <div className="dns-head">
            <Pill icon="fa-solid fa-shield-halved" center>Health</Pill>
            <h2>Service centres, warranty and range health</h2>
            <p className="lead">Warranty claims, service-centre feedback, marking and ratings watched as a range buyer will watch them.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section dns-page">
        <div className="container">
          <div className="dns-head">
            <Pill icon="fa-solid fa-compass" center>Campaigns</Pill>
            <h2>Seasons in Russian electronics retail</h2>
            <p className="lead">New Year, gifting holidays, renovation, school and gaming releases move different DNS categories at different times. Regional demand differs with income, climate, housing and distance from alternatives, so a national plan still needs city-level stock decisions.</p>
          </div>
          <div className="dns-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="dns-timeline-item">
                <h4 className="dns-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dns-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dns-ops-grid">
            {campaignCards.map((c) => (
              <article className="dns-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dns-closing">School, gaming and New Year peaks need regional stock, not a national headline and empty shops.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft dns-page">
        <div className="container">
          <div className="dns-head">
            <Pill icon="fa-solid fa-diagram-project" center>How It Works</Pill>
            <h2>Working with us, compliance first</h2>
            <p className="lead">Legality, compliance, range gap, then trading. No step skipped because a season is near. Qualified legal advice comes before our commercial work where controls are in question, and we will not proceed on an optimistic interpretation.</p>
          </div>
          <div className="dns-steps-grid">
            {steps.map((st) => (
              <article className="dns-step-card" key={st.num}>
                <p className="dns-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="dns-closing">Promotion behind incomplete configurator data reaches buyers who still cannot choose you. Data first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section dns-page">
        <div className="container">
          <div className="dns-head">
            <Pill icon="fa-solid fa-map-location-dot" center>Fit</Pill>
            <h2>DNS help by category and goal</h2>
            <p className="lead">Components, finished PCs, appliances, gadgets and accessories face different own-brand pressure. Start with yours.</p>
          </div>
          <div className="dns-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`dns-compare-row${i % 2 === 1 ? " dns-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft dns-page">
        <div className="container">
          <div className="dns-head">
            <Pill icon="fa-solid fa-award" center>Why Us</Pill>
            <h2>Why lawful local brands use us for DNS</h2>
            <p className="lead">Store-network thinking, Russian specifications and bluntness about sanctions. That is the service.</p>
          </div>
          <div className="dns-why-grid">
            {whyUs.map((w) => (
              <article className="dns-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section dns-page">
        <div className="container">
          <div className="dns-head">
            <Pill icon="fa-solid fa-chart-line" center>Proof</Pill>
            <h2>DNS scenarios, illustrative only</h2>
            <p className="lead">Illustrative scenarios for lawful local suppliers, labelled as such and free of invented volumes.</p>
          </div>
          <div className="dns-case-grid">
            {cases.map((c) => (
              <article className="dns-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="dns-case-sub">{c.sub}</p>
                <Image className="dns-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="dns-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="dns-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="dns-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="dns-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="dns-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="dns-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="dns-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row dns-case-btns">
            <Link className="btn" href="/case-studies/">Read the full case studies</Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section dns-page">
        <div className="container">
          <div className="dns-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>Supplying DNS Shop: questions</h2>
            <p className="lead">Eight questions that come up in most DNS Shop conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section dns-page final-cta-blue dns-cta">
        <div className="container">
          <h2>Request a DNS readiness review</h2>
          <p className="lead">Start with your entity, categories and supply route. If trade is lawful, we will assess the DEXP gap, compliance, content and estate economics and name the first two fixes. Bring failure rates and service arrangements with the range. Against DEXP, reliability evidence is often the most persuasive page in the deck.</p>
          <div className="btn-row dns-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a DNS Shop audit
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
