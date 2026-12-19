import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "PcComponentes Seller Management | Spain Tech Agency",
  description: "PcComponentes seller management in Spain: marketplace onboarding, Spanish specification data, Black Friday trading, warranty and DOA discipline.",
  alternates: { canonical: "https://dazzlecommerce.com/pccomponentes-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/pccomponentes-seller-management/",
    siteName: "Dazzle Commerce",
    title: "PcComponentes Seller Management | Spain Tech Agency",
    description: "PcComponentes seller management in Spain: marketplace onboarding, Spanish specification data, Black Friday trading, warranty and DOA discipline.",
  },
  twitter: {
    card: "summary_large_image",
    title: "PcComponentes Seller Management | Spain Tech Agency",
    description: "PcComponentes seller management in Spain: marketplace onboarding, Spanish specification data, Black Friday trading, warranty and DOA discipline.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on PcComponentes?",
    "a": "Apply as a business with your tax identity, catalogue, EANs, Spanish product data, delivery terms and after-sales route, then pass the marketplace team's category and quality checks. Vender en PcComponentes is a curated tech decision, not an instant self-service listing for any feed."
  },
  {
    "q": "Who can open a PcComponentes seller account?",
    "a": "Typically a registered company able to invoice correctly for Spain, support customers in Spanish and honour consumer guarantees. A foreign seller needs a workable VAT, returns and warranty arrangement before the first graphics card ships."
  },
  {
    "q": "What fees should we budget for?",
    "a": "Commission generally depends on department and agreement; add carriage to the peninsula, Balearics and Canaries, payment and returns costs, RAEE and packaging duties, and campaign discounts. Thin-margin components need SKU-level maths, because a GPU is not a phone case."
  },
  {
    "q": "Does the catalogue really need to be in Spanish?",
    "a": "Yes — European Spanish, with manuals, warranty terms and specifications a buyer in Valencia can compare. Machine-translated socket, chipset or panel details read as risk on a site whose audience checks every line."
  },
  {
    "q": "Why do technically good products sit unsold?",
    "a": "Usually missing filters: socket, form factor, wattage, refresh rate, panel type, capacity or connector. PcComponentes shoppers narrow by specification long before they read marketing copy."
  },
  {
    "q": "Who delivers and handles a faulty component?",
    "a": "Whatever your seller agreement says, made explicit per SKU. Plan Spanish-language support, DOA testing, serial-number tracking and a returns address that does not make a customer post a motherboard abroad at their expense."
  },
  {
    "q": "Can we join Black Friday or Días Naranjas?",
    "a": "Where invited and eligible, with stock and price agreed ahead. Spain's tech peaks punish sellers who promise gaming hardware they have not actually secured from distribution."
  },
  {
    "q": "How does this sit beside Amazon.es and MediaMarkt?",
    "a": "PcComponentes brings a specialist, specification-literate audience; Amazon brings breadth, MediaMarkt stores. One EAN master can serve all three if prices, stock and warranty wording are governed."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Seller onboarding"
  },
  {
    "icon": "fa-solid fa-microchip",
    "value": "Tech-first",
    "label": "Spain marketplace"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Spanish",
    "label": "Localised listings"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Spec-led",
    "label": "Comparison shopping"
  }
];

const heroChecks = [
  "Spanish specification data complete enough for builders comparing sockets, chipsets, panels and wattage",
  "IVA, Canary IGIC questions, RAEE and three-year consumer guarantee expectations faced before launch",
  "Component margins modelled after commission, carriage and DOA returns — not on distributor price alone"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching PcComponentes with a generic deck and no category-fit or service case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance gaps",
    "body": "Missing WEEE, battery or packaging registrations stalling seller setup."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Brand jargon instead of the product and specification terms Spanish shoppers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below retail bar",
    "body": "Thin image sets beside rich tech content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only during campaign events because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Dispatch and delivery times that do not match what the listing promised."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "Back-to-school, Black Friday and Christmas arriving with no stock or promo plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Faulty-item returns and warranty handling unplanned in pricing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Compatibility and warranty questions answered late or in English only."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero models out of stock in peak while slow variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "End-of-line models never marked down or re-presented, cash stuck in old stock."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Accessories unattached",
    "body": "Cables, cases, mounts and warranties never merchandised with the main product."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "PcComponentes Onboarding",
    "body": "Company file, department case and catalogue sample prepared for a Murcia-born retailer whose customers know hardware.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Spanish Catalogue Engineering",
    "body": "EANs, attributes and compatibility written in European Spanish for components, gaming, laptops, home tech and appliances."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Specification SEO",
    "body": "Search terms builders actually type — chipset, socket, 144 Hz, OLED, NVMe generation — mapped into titles and filters.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Price and Stock Control",
    "body": "Distribution cost, rival prices and availability watched where a euro or a day decides the sale.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign Trading",
    "body": "Black Friday, Días Naranjas, back-to-school laptops and Christmas gaming planned around secured stock."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "After-Sales Design",
    "body": "Serial numbers, DOA testing, warranty triage and Spanish support scripts that protect ratings.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Creative for Hardware",
    "body": "Ports, dimensions, panel and cooling detail photographed so a builder can check clearance.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Spain Channel Mix",
    "body": "PcComponentes beside Amazon.es, MediaMarkt, Fnac and direct, from one governed EAN master.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Filters Before Prose",
    "items": [
      "Socket, chipset, memory type and form factor completed",
      "Panel, resolution, refresh and response for monitors",
      "Capacity, interface and generation for storage"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Spanish Product Pages",
    "items": [
      "Manuals and warranty terms in European Spanish",
      "Dimensions and clearance for cases, coolers and GPUs",
      "Power supply and connector requirements stated",
      "Energy labels and installation notes for home tech"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Department Logic",
    "items": [
      "Components separated from prebuilt PCs and peripherals",
      "Bundles that make technical sense, not warehouse sense",
      "Refurbished or open-box condition never blurred",
      "Accessories attached by compatibility"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Lifecycle Care",
    "items": [
      "New CPU and GPU generations added with BIOS notes",
      "End-of-life lines retired before stock lies",
      "Price history checked before campaign claims",
      "Return reasons fed back into attributes"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Marketplace back office checked for suppressed EANs",
    "Stock synchronised with distribution and your warehouse",
    "Spanish questions answered by people who know the hardware"
  ],
  [
    "Peninsula, Balearic and Canary delivery promises separated",
    "High-value parcels insured and serial-scanned",
    "DOA and warranty queues aged daily"
  ],
  [
    "Rival prices tracked at Coolmod, Neobyte and Amazon.es",
    "Campaign stock ring-fenced before events",
    "Euro reporting after commission, carriage and returns"
  ]
];

const organicLists: string[][] = [
  [
    "Builder vocabulary researched in Spanish and model numbers",
    "Filter completeness audited department by department",
    "Compatibility terms placed where search can use them"
  ],
  [
    "Monitor and laptop panels described without vague superlatives",
    "Reviews mined for missing clearance or connector detail",
    "Category browse tested as a PC builder would use it"
  ],
  [
    "Launch content ready for new hardware generations",
    "Duplicate EANs merged",
    "Guides and comparisons supported where the platform allows"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign prices checked against recent price history",
    "Gaming bundles priced by component margin",
    "No headline discount on stock you do not hold"
  ],
  [
    "Back-to-school laptops and Christmas consoles planned early",
    "Días Naranjas and Black Friday roles agreed per SKU",
    "Accessories used to rescue thin hardware baskets"
  ],
  [
    "Sponsored visibility only where eligible",
    "Spend stopped when DOA rates climb",
    "Kept euro margin reported, not gross merchandise value"
  ]
];

const healthLists: string[][] = [
  [
    "DOA rate by brand and batch",
    "Serial-number mismatches on returns",
    "Late parcels to islands watched separately"
  ],
  [
    "Spanish support response times",
    "Suppressed listings traced to missing attributes",
    "Warranty cases ageing beyond promise"
  ],
  [
    "IVA invoices, RAEE and packaging records",
    "Review themes: noise, heat, clearance, delivery",
    "Weekly note on stock, price and faulty units"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "Shopper browsing cameras and electronics in a store aisle",
    "title": "Electronics retail presentation"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "Smartphone, mouse, stylus and keyboard on a desk",
    "title": "Specification-led listings"
  },
  {
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop, phone and watch",
    "title": "Audio & wearables range"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "Cables, chargers and a mouse packed in an organiser case",
    "title": "Cables & accessories"
  },
  {
    "img": "/images/elc-insight-conversion.webp",
    "alt": "Shelves of boxed smart plugs and bulbs in an electronics store",
    "title": "Smart-home range"
  },
  {
    "img": "/images/elc-insight-retention.webp",
    "alt": "Four orange braided USB cables against a blue background",
    "title": "Accessory hero imagery"
  },
  {
    "img": "/images/elc-insight-seo.webp",
    "alt": "Gaming desk with monitor, keyboard and purple backlighting",
    "title": "Gaming setup imagery"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "Delivery truck being unloaded outside a stone building",
    "title": "Tech logistics"
  }
];

const creativeLists: string[][] = [
  [
    "Ports and connectors photographed straight on",
    "GPU length and cooler height graphics",
    "Monitor bezel, stand and VESA detail",
    "Keyboard layout shown in Spanish ISO where relevant"
  ],
  [
    "Case airflow and cable space, not just RGB",
    "Appliance dimensions and energy label",
    "Box contents including cables and adapters",
    "Short clips for noise, lighting or setup"
  ]
];

const journeyLabels = [
  "Build list",
  "Filter specs",
  "Check clearance",
  "Upgrade later"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Technical Certainty",
    "items": [
      "Socket, chipset and connector compatibility clear",
      "BIOS or firmware caveats named",
      "Wattage and clearance in centimetres"
    ]
  },
  {
    "title": "Spanish Trust",
    "items": [
      "Manual, invoice and warranty in Spanish",
      "Returns address that works from Spain",
      "Guarantee period stated without small print"
    ]
  },
  {
    "title": "Delivery Honesty",
    "items": [
      "Island lead times separated from the peninsula",
      "High-value parcel tracking and insurance",
      "Stock shown only when secured"
    ]
  },
  {
    "title": "Basket Logic",
    "items": [
      "Thermal paste, cables and mounts offered usefully",
      "Monitor arms matched by VESA pattern",
      "Upgrades suggested by generation, not hype"
    ]
  }
];

const campaignTimeline = [
  "Secure stock",
  "Check EANs",
  "Agree prices",
  "Event live",
  "Peak dispatch",
  "DOA review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Spain's Tech Calendar",
    "items": [
      "Black Friday and Cyber Monday for gaming hardware",
      "Días Naranjas and seasonal retailer events",
      "September laptops for school and university"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Christmas and Reyes",
    "items": [
      "Consoles, peripherals and gifts through to 6 January",
      "Delivery cut-offs stated by region",
      "Gift returns staffed in Spanish"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Hardware Launches",
    "items": [
      "New CPUs and GPUs listed with compatibility notes",
      "Old generations repriced transparently",
      "Preorders only against confirmed allocation"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Event",
    "items": [
      "Faulty and opened returns graded",
      "Price promises audited",
      "Next buy adjusted by kept margin"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Category Case",
    "body": "We test your range against PcComponentes' own shelves and Spanish specialists before applying."
  },
  {
    "num": "02",
    "title": "Tax and Warranty Setup",
    "body": "IVA, invoicing, RAEE, returns address and guarantee handling settled with your advisers."
  },
  {
    "num": "03",
    "title": "EAN and Attribute Build",
    "body": "Spanish data structured for filters builders actually use."
  },
  {
    "num": "04",
    "title": "Test Orders",
    "body": "A component, a monitor and an island delivery followed end to end."
  },
  {
    "num": "05",
    "title": "Campaign Rhythm",
    "body": "Stock and prices committed ahead of Spain's tech peaks."
  },
  {
    "num": "06",
    "title": "Expand the Build",
    "body": "Adjacent departments added once DOA and support data are clean."
  }
];

const fitRows = [
  {
    "goal": "Enter Spanish tech retail",
    "fit": "A curated case with Spanish data and local after-sales."
  },
  {
    "goal": "Fix invisible components",
    "fit": "Sockets, chipsets and connectors completed for filters."
  },
  {
    "goal": "Sell monitors on merit",
    "fit": "Panel, refresh and VESA detail instead of adjectives."
  },
  {
    "goal": "Survive Black Friday",
    "fit": "Secured allocation, honest prices, island cut-offs."
  },
  {
    "goal": "Reduce DOA pain",
    "fit": "Serial tracking, testing and Spanish triage."
  },
  {
    "goal": "Clear last-generation hardware",
    "fit": "Generation-labelled offers before launches land."
  },
  {
    "goal": "Protect thin margins",
    "fit": "SKU maths after commission, carriage and returns."
  },
  {
    "goal": "Add Amazon.es later",
    "fit": "One EAN master, channel-specific warranty wording."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-microchip",
    "title": "Builders Read Filters",
    "body": "We complete the attribute table before writing a slogan."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Spanish, Properly",
    "body": "European Spanish manuals, support and invoices."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Islands Are Not a Footnote",
    "body": "Balearics and Canaries get their own promises."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Serial Numbers Matter",
    "body": "High-value hardware tracked out and back."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Generation Aware",
    "body": "Launches, BIOS caveats and end-of-life handled together."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Margin by SKU",
    "body": "A GPU and a cable never share assumptions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "After-Sales First",
    "body": "DOA process designed before campaign volume."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Your Catalogue, Documented",
    "body": "EAN master and trading history remain your asset."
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
    "name": "Illustrative: Voltia Audio",
    "sub": "PcComponentes — headphones & audio",
    "img": "/images/case-vac-vacuums.webp",
    "alt": "Black over-ear headphones against a yellow background",
    "gallery": "Voltia specification rebuild",
    "challenge": "Strong product, thin content: no compatibility or warranty detail and imagery that lost every comparison.",
    "services": "Catalogue, imagery and peak planning.",
    "strategy": "Rebuild listings in Spanish with full specifications and retail-grade imagery, then plan campaign stock a quarter out.",
    "result": "Conversion and peak sell-through up, with returns down on core models.",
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
    "name": "Illustrative: Nexo Gaming",
    "sub": "PcComponentes — gaming peripherals",
    "img": "/images/tsb-laptop.webp",
    "alt": "Woman working on a laptop at a desk in a bright office",
    "gallery": "Nexo seasonal range edit",
    "challenge": "Slow variants tying up cash and back-to-school moments missed because drops were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence, seasonal ranges planned ahead, and bundle offers on aged stock.",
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
    "name": "Illustrative: Casa Conectada",
    "sub": "PcComponentes — smart home & living",
    "img": "/images/our-technology-stack-hero.webp",
    "alt": "Monitor showing charts and graphs on a desk with a keyboard",
    "gallery": "Casa Conectada campaign creative",
    "challenge": "Sales only on campaign events, with accessories unattached and hero models unavailable in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Accessory attachment, peak availability planning, and promotion timing matched to the retail calendar.",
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
    <div className="pcc-card-head">
      <span className="pcc-tile pcc-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="pcc-list-card">
      <div className="pcc-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function PcComponentesSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero pcc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">PcComponentes Seller Management</Pill>
              <h1>PcComponentes Seller Management for Tech Brands in Spain</h1>
              <p className="lead">PcComponentes seller management means selling to people who check the chipset. Spain's specialist tech audience compares sockets, panels, wattage and clearance in Spanish, expects a proper invoice and warranty, and notices when an island delivery promise was copied from the peninsula. We handle PcComponentes marketplace onboarding, specification data, campaigns and after-sales for components, gaming and home technology.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row pcc-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a PcComponentes audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="pcc-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-hero.webp"
                  alt="Retail display of headphones, audio devices and speakers on shelves"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="pcc-hero-stats">
                {heroStats.map((s) => (
                  <div className="pcc-hero-stat" key={s.label}>
                    <span className="pcc-hero-stat-icon">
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
      <section className="section pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Why hardware stalls on PcComponentes</h2>
            <p className="lead">Rarely the product. Missing filters, translated specifications, unsecured stock and a warranty route that ends abroad will stall a good component faster than a rival's price.</p>
          </div>
          <div className="pcc-prob-grid">
            {problems.map((pr) => (
              <article className="pcc-prob-card" key={pr.title}>
                <span className="pcc-tile pcc-tile-orange pcc-tile-lg">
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
      <section className="section section-soft pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>PcComponentes marketplace services</h2>
            <p className="lead">Onboarding, Spanish catalogue engineering, price control and DOA discipline, in the order a tech seller actually needs them.</p>
          </div>
          <div className="pcc-services-grid">
            {services.map((sv) => (
              <article className="pcc-service-card" key={sv.num}>
                <p className="pcc-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="pcc-closing">Selling in Spain elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider Spanish picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Daily trading in the seller back office</h2>
            <p className="lead">EAN suppressions, distribution stock, Spanish questions and high-value parcels, watched before they become reviews.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="pcc-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to PcComponentes.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Catalogue data builders can filter</h2>
            <p className="lead">A motherboard without its socket is invisible. We build attributes first and prose second.</p>
          </div>
          <div className="pcc-ops-grid">
            {catalogCards.map((c) => (
              <article className="pcc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="pcc-closing">On many ranges we review, the photograph is excellent and the filter table is half empty. Completing it is the cheapest visibility in Spanish tech retail.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Search by model number and specification</h2>
            <p className="lead">PcComponentes discovery is model numbers, chipsets, refresh rates and department filters — not lifestyle keywords.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="pcc-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Black Friday, Días Naranjas and Reyes</h2>
            <p className="lead">Campaign effort follows secured allocation and Spanish gift dates, including the long run to 6 January.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="pcc-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Imagery that checks clearance</h2>
            <p className="lead">Ports, dimensions, keyboard layout and cooling space, photographed for a builder with a tape measure.</p>
          </div>
          <div className="pcc-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="pcc-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="pcc-bullets-card">
            <div className="pcc-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="pcc-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section pcc-page pcc-navy">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion for specification-literate shoppers</h2>
            <p className="lead">Certainty about compatibility, warranty and delivery does the selling; checkout belongs to PcComponentes.</p>
          </div>
          <div className="pcc-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="pcc-journey-item">
                <h4 className="pcc-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right pcc-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="pcc-conv-grid">
            {conversionCards.map((c) => (
              <article className="pcc-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list pcc-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="pcc-closing pcc-closing-navy">A euro off cannot answer whether a cooler fits the case. Centimetres, connectors and Spanish support can.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>DOA, warranty and seller standing</h2>
            <p className="lead">Faulty-unit rates, serial mismatches and ageing warranty cases decide whether a tech seller is trusted.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Spain's hardware calendar</h2>
            <p className="lead">September laptops, autumn gaming launches, Black Friday and Reyes concentrate the year.</p>
          </div>
          <div className="pcc-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="pcc-timeline-item">
                <h4 className="pcc-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right pcc-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="pcc-ops-grid">
            {campaignCards.map((c) => (
              <article className="pcc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="pcc-closing">Promising graphics cards distribution has not allocated is the classic November error. We plan from secured stock.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>From application to first campaign</h2>
            <p className="lead">Six stages, with tax, warranty and EAN data settled before volume.</p>
          </div>
          <div className="pcc-steps-grid">
            {steps.map((st) => (
              <article className="pcc-step-card" key={st.num}>
                <p className="pcc-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="pcc-closing">Uploading a distributor feed in English is not a Spanish launch. The data work comes first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Start with the bottleneck</h2>
            <p className="lead">Entry, invisible components, or DOA pain — choose the one costing money now.</p>
          </div>
          <div className="pcc-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`pcc-compare-row${i % 2 === 1 ? " pcc-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why tech brands use us in Spain</h2>
            <p className="lead">Specification discipline, Spanish after-sales and SKU-level euro maths.</p>
          </div>
          <div className="pcc-why-grid">
            {whyUs.map((w) => (
              <article className="pcc-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative PcComponentes patterns</h2>
            <p className="lead">Three illustrative engagements across components, gaming and home tech — directional examples, not promised statistics.</p>
          </div>
          <div className="pcc-case-grid">
            {cases.map((c) => (
              <article className="pcc-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="pcc-case-sub">{c.sub}</p>
                <Image className="pcc-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="pcc-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="pcc-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="pcc-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="pcc-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="pcc-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="pcc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="pcc-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row pcc-case-btns">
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
      <section className="section pcc-page">
        <div className="container">
          <div className="pcc-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>PcComponentes seller FAQs</h2>
            <p className="lead">Eight questions that come up in most PcComponentes conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section pcc-page final-cta-blue pcc-cta">
        <div className="container">
          <h2>Would your catalogue survive a Spanish builder?</h2>
          <p className="lead">Send a sample feed. We will check EANs, filters, Spanish content, warranty, island delivery and margin, then tell you what to repair first.</p>
          <div className="btn-row pcc-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a PcComponentes audit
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
