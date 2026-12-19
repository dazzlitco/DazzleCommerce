import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "KaBuM! Seller Management | Brazil Tech & Gaming Marketplace",
  description: "KaBuM! seller management for Brazil: curated tech and gaming marketplace, CNPJ, nota fiscal and ICMS, Portuguese product content, PC hardware specs, Black Friday peaks and local fulfilment.",
  alternates: { canonical: "https://dazzlecommerce.com/kabum-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/kabum-seller-management/",
    siteName: "Dazzle Commerce",
    title: "KaBuM! Seller Management | Brazil Tech & Gaming Marketplace",
    description: "KaBuM! seller management for Brazil: curated tech and gaming marketplace, CNPJ, nota fiscal and ICMS, Portuguese product content, PC hardware specs, Black Friday peaks and local fulfilment.",
  },
  twitter: {
    card: "summary_large_image",
    title: "KaBuM! Seller Management | Brazil Tech & Gaming Marketplace",
    description: "KaBuM! seller management for Brazil: curated tech and gaming marketplace, CNPJ, nota fiscal and ICMS, Portuguese product content, PC hardware specs, Black Friday peaks and local fulfilment.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is KaBuM! an open marketplace for everything?",
    "a": "No. It is Brazil's well-known tech and gaming retailer with a curated marketplace alongside its own retail. Categories, brands and sellers are selective; a general store catalogue will not simply be poured in."
  },
  {
    "q": "What does a seller need in Brazil?",
    "a": "Generally a Brazilian company with CNPJ, tax registration, the ability to issue nota fiscal, local stock and fulfilment, and Portuguese service. We verify current seller requirements before planning a launch."
  },
  {
    "q": "Why does ICMS keep coming up?",
    "a": "Because Brazil's state tax on goods, interstate rates and substitutions can decide whether a graphics card makes money in São Paulo and loses it elsewhere. Pricing without a tax model is guessing; you need Brazilian tax advice, and we build the commercial model around it."
  },
  {
    "q": "How do fees generally work?",
    "a": "Expect marketplace commission that can vary by category, plus freight, payment and promotional costs. Instalments — parcelamento — also shape what buyers see. We model commission, tax, freight and returns and check current terms."
  },
  {
    "q": "Do listings need Portuguese?",
    "a": "Yes, and technical Portuguese at that: sockets, chipsets, refresh rates, garantia and compatibility in the terms Brazilian gamers and IT buyers search."
  },
  {
    "q": "Can we compete with KaBuM! itself?",
    "a": "Sometimes you will sit beside the retailer's own offer. Winning takes stock, price, dispatch, warranty clarity and content — or choosing lines where you are not fighting the house on its best ground."
  },
  {
    "q": "What about warranty and returns?",
    "a": "Brazilian consumer law, manufacturer garantia, dead-on-arrival handling and reverse logistics are part of tech retail. Serial numbers, testing and clear policies prevent expensive arguments."
  },
  {
    "q": "When is the big season?",
    "a": "Black Friday above all, plus game launches, back-to-school, Christmas and major esports or hardware releases. Stock and tax planning happen months earlier or not at all."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gamepad",
    "value": "Tech & gaming",
    "label": "Curated, not general"
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "value": "Nota fiscal",
    "label": "CNPJ & ICMS"
  },
  {
    "icon": "fa-solid fa-microchip",
    "value": "Specs matter",
    "label": "Sockets & chipsets"
  },
  {
    "icon": "fa-solid fa-credit-card",
    "value": "Parcelamento",
    "label": "Instalments sell"
  }
];

const heroChecks = [
  "Curated retailer marketplace: category, brand and seller approval verified, with KaBuM!'s own retail offer often beside yours",
  "Brazilian company reality — CNPJ, nota fiscal, ICMS by state, local stock and Portuguese service",
  "Technical content gamers trust: compatibility, garantia, serial discipline and instalment-aware pricing"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "General catalogue, curated shop",
    "body": "Homeware and hope submitted to a tech and gaming retailer."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "No CNPJ or nota fiscal",
    "body": "A launch planned without the Brazilian company the law expects."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "ICMS discovered after pricing",
    "body": "Interstate tax turning a winning SKU into a loss by state."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Specs copied from a box",
    "body": "Sockets, chipsets and compatibility wrong in Portuguese."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Fighting the house blindly",
    "body": "Same GPU, slower dispatch, vaguer warranty, higher price."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Parcelamento ignored",
    "body": "A cash price nobody reads while buyers compare instalments."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Grey imports and garantia fog",
    "body": "Warranty origin unclear until the first failure."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Black Friday stock in November",
    "body": "Peak planned when suppliers and carriers are already full."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Serial numbers untracked",
    "body": "Returns, swaps and fraud impossible to untangle."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Freight across Brazil underestimated",
    "body": "Continental distances priced like a city delivery."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Open-box sold as new",
    "body": "Tech buyers notice, film it and tell everyone."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Launch-day content missing",
    "body": "New hardware with no compatibility or benchmark context."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "KaBuM! Seller Approval & Account Management",
    "body": "CNPJ route, category and brand approval, tax settings and the daily rhythm once accepted.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Tech Catalogue Management",
    "body": "Portuguese titles, specs, compatibility and garantia for PC hardware, peripherals, consoles, games and electronics."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "KaBuM! Search & Discovery",
    "body": "Model numbers, chipsets, sockets and the technical terms Brazilian buyers search.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaign and visibility spend where margin, stock and tax model justify it.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Black Friday & Launch Calendar",
    "body": "Hardware launches, games, back-to-school, Black Friday and Christmas planned with stock."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Product & Setup Creative",
    "body": "Hardware photography, scale, ports, builds and honest performance context.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Pricing, Instalments & Conversion",
    "body": "ICMS-aware pricing, parcelamento presentation and dispatch promises that win the comparison.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Margin by state and SKU, and an honest split with Mercado Livre, Amazon Brazil and your store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Model, chipset and compatibility demand in Portuguese",
      "Price comparison including KaBuM!'s own retail offer",
      "Rules mapping: approval, CNPJ, nota fiscal, ICMS, garantia and fees"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Content",
    "items": [
      "Titles with brand, model and decisive spec up front",
      "Sockets, memory, ports, dimensions and power needs",
      "Garantia origin, length and what is in the box",
      "Compatibility warnings before the return, not after"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Stock Structure",
    "items": [
      "Hero SKUs, bundles and accessories structured for builds",
      "New, open-box and refurbished never blurred",
      "Serial-tracked high-value stock",
      "Regional stock and freight logic by state"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Views, conversion and returns tracked per SKU",
      "Prices adjusted on tax, freight and competitor evidence",
      "Repeated compatibility questions fed back into content",
      "Warranty and DOA causes reviewed weekly"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — approval file, tax settings and category rules",
    "Catalogue, stock and price hygiene daily",
    "Pricing in reais (BRL) with ICMS, commission and freight included"
  ],
  [
    "Portuguese technical support and order messages",
    "Nota fiscal, packing and dispatch within promise",
    "Warranty, DOA and reverse logistics handled to policy"
  ],
  [
    "Promotion spend controlled per SKU",
    "Reporting on margin by state, sell-through and returns",
    "Exceptions — stockouts, tax issues, fraud — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Model numbers and technical Portuguese buyers actually type",
    "Chipset, socket and capacity in the title",
    "Category and attribute completeness"
  ],
  [
    "First image showing the real product and ports",
    "Instalment and freight competitiveness",
    "Stock and dispatch speed as ranking reality"
  ],
  [
    "Competitor and house offers tracked per SKU",
    "Launch terms ready before hardware drops",
    "No spec stuffing, fake benchmarks or blurred condition"
  ]
];

const paidLists: string[][] = [
  [
    "Visibility reserved for SKUs with stock and margin",
    "Black Friday and launch campaigns booked early",
    "Bundles promoted where builds make sense"
  ],
  [
    "Campaigns around games, esports, back-to-school and Christmas",
    "State and freight economics chosen before budget",
    "Creative refreshed with real hardware"
  ],
  [
    "Commission, ICMS, freight, instalments and returns in the model",
    "Budget split between KaBuM!, Mercado Livre and your store",
    "Measured on margin after tax, never on clicks"
  ]
];

const healthLists: string[][] = [
  [
    "Flagged listings and brand-approval risks monitored",
    "DOA, warranty and return causes logged",
    "Dispatch speed and stock accuracy tracked"
  ],
  [
    "Serial-number and fraud checks on high-value orders",
    "Nota fiscal and tax errors caught early",
    "Seller performance warnings watched"
  ],
  [
    "Compliance: CNPJ, ICMS, consumer law, garantia and import rules",
    "Privacy and platform rules kept current",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "title": "Headphones & audio"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A laptop, mouse and phone laid out on a desk for comparison",
    "title": "Laptop & peripherals"
  },
  {
    "img": "/images/usa-ind-electronics.webp",
    "alt": "Shelves of headphones and cameras in a dark electronics retail display",
    "title": "Cameras & tech"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "Cables, chargers and a mouse packed in an organiser case",
    "title": "Cables & accessories"
  },
  {
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop",
    "title": "Headphones & laptop"
  },
  {
    "img": "/images/elc-insight-conversion.webp",
    "alt": "Shelves of boxed smart plugs and bulbs in an electronics store",
    "title": "Smart home"
  },
  {
    "img": "/images/can-ind-electronics.webp",
    "alt": "Headphones and speakers displayed on wooden shelves in an audio store",
    "title": "Audio display"
  },
  {
    "img": "/images/aus-ind-b2b.webp",
    "alt": "Forklift moving wrapped pallets down a tall warehouse aisle of boxed building supplies",
    "title": "Warehouse stock"
  }
];

const creativeLists: string[][] = [
  [
    "Real hardware, ports and connectors shown close",
    "Scale against a hand, desk or case",
    "What is in the box in one frame",
    "Builds and setups without fake performance claims"
  ],
  [
    "Compatibility diagrams buyers can trust",
    "RGB and screens kept colour-honest",
    "Open-box condition photographed, never hidden",
    "Portuguese labels on decisive specs"
  ]
];

const journeyLabels = [
  "Model search",
  "Specs & garantia",
  "Instalments & freight",
  "Build delivered"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Prices with ICMS, commission and freight by state",
      "Bundles for complete builds",
      "Lines chosen where the house is beatable"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Compatibility and ports up front",
      "Garantia origin stated plainly",
      "Stock and dispatch kept current"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Nota fiscal on every order",
      "Serial discipline and honest condition",
      "Warranty process explained before failure"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Technical answers in Portuguese, fast",
      "DOA handled without a fight",
      "Upgrade paths for returning builders"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Approval & tax",
  "Catalogue ready",
  "Launch season",
  "Black Friday",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Brazil Tech Calendar",
    "items": [
      "Hardware and game launches, back-to-school, Black Friday, Christmas and esports moments",
      "Stock and tax planning months ahead",
      "Carrier and packing capacity for peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "ICMS-aware prices and parcelamento presentation",
      "Bundle and accessory attach logic",
      "Promotions only where margin survives tax"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Gamer Traffic",
    "items": [
      "Launch content, builds and compatibility help",
      "Visibility by category and model",
      "No fake benchmarks or invented scarcity"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after tax, commission, freight and returns",
      "Sell-through by SKU and state",
      "Buying decisions fed by build trends"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Approval fit, CNPJ, tax, stock, margins and house competition. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "SKU and state-level economics, plus a margin model with ICMS and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month launch and Black Friday calendar, channel choice per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Portuguese technical content, serial and dispatch routines fixed first."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Launches and selective retail media inside platform rules."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Warranty, fraud and margin monitored weekly, then more categories where approved."
  }
];

const fitRows = [
  {
    "goal": "Find out if you may sell here",
    "fit": "Approval review first: CNPJ, curated categories and brands — KaBuM! is not an open general marketplace."
  },
  {
    "goal": "Price Brazil properly",
    "fit": "ICMS, nota fiscal, commission, freight and instalments in one model."
  },
  {
    "goal": "Win the spec comparison",
    "fit": "Compatibility, garantia and dispatch clearer than the next offer."
  },
  {
    "goal": "Survive Black Friday",
    "fit": "Stock, tax and carrier planning months earlier."
  },
  {
    "goal": "Launch new hardware",
    "fit": "Content and compatibility ready on day one."
  },
  {
    "goal": "Cut warranty pain",
    "fit": "Serials, DOA policy and honest condition."
  },
  {
    "goal": "Stay lawful in Brazil",
    "fit": "Tax, consumer and import rules with proper advice."
  },
  {
    "goal": "Choose the right channel",
    "fit": "KaBuM! for tech intent, Mercado Livre or your store where they fit better."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Tech-First Thinking",
    "body": "We run KaBuM! as a curated gaming retailer, not a general mall."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Approval",
    "body": "CNPJ, categories and house competition stated first."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Spec Discipline",
    "body": "Compatibility and garantia treated as the product."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "DOA, fraud, tax errors and performance monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Launches and Black Friday planned while stock exists."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Margin by state drives decisions, not clicks."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net proceeds after ICMS, commission and returns."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "KaBuM!, Mercado Livre, Amazon Brazil and your store, each for what it is good at."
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
    "name": "PC components seller",
    "sub": "KaBuM! — hardware & builds",
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing electronics in a brightly lit store",
    "gallery": "Compatibility, clear",
    "challenge": "Good components returned because sockets and power needs were vague.",
    "services": "Portuguese technical content, bundles and ICMS-aware pricing.",
    "strategy": "Compatibility up front, serial discipline and build bundles.",
    "result": "Fewer returns and baskets that complete the build.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Better",
        "label": "Basket fit"
      },
      {
        "value": "Clearer",
        "label": "Margin by state"
      }
    ]
  },
  {
    "name": "Peripherals brand",
    "sub": "KaBuM! — gaming accessories",
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers arranged on slatted wooden shelving",
    "gallery": "Beyond the house offer",
    "challenge": "Sitting beside stronger offers with slower dispatch and thin content.",
    "services": "Line selection, garantia clarity and launch content.",
    "strategy": "Fought where stock and service could win, not everywhere.",
    "result": "Steadier sell-through without a price war.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Sell-through"
      },
      {
        "value": "Clearer",
        "label": "Garantia"
      },
      {
        "value": "Less",
        "label": "Price fighting"
      }
    ]
  },
  {
    "name": "Electronics retailer",
    "sub": "KaBuM! — Black Friday",
    "img": "/images/ind-ind-electronics.webp",
    "alt": "Headphones and speakers displayed on a retail wall",
    "gallery": "Peak, planned",
    "challenge": "Black Friday stock and tax questions arriving in November.",
    "services": "Peak calendar, state pricing and carrier capacity.",
    "strategy": "Hero SKUs, bundles and nota fiscal routines ready early.",
    "result": "A peak that shipped and still made margin.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Dispatch"
      },
      {
        "value": "Cleaner",
        "label": "Tax model"
      },
      {
        "value": "Fewer",
        "label": "Stockouts"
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
    <div className="kbm-card-head">
      <span className="kbm-tile kbm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="kbm-list-card">
      <div className="kbm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function KabumSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero kbm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">KaBuM! Seller Management</Pill>
              <h1>KaBuM! Seller Management for Brazilian Tech &amp; Gaming</h1>
              <p className="lead">KaBuM! is where Brazil builds its PCs: graphics cards compared by chipset, monitors by refresh rate, instalments read as carefully as prices, and garantia argued about with feeling. It is a curated tech and gaming retailer with a marketplace beside its own retail — not an open mall, and not a place a foreign catalogue lands without a CNPJ, nota fiscal and an ICMS model. We manage KaBuM! as Brazilian tech retail, specs, tax and Black Friday included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row kbm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a KaBuM! audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="kbm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-insight-seo.webp"
                  alt="A desk with a monitor, keyboard and headphones under pink light"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="kbm-hero-stats">
                {heroStats.map((s) => (
                  <div className="kbm-hero-stat" key={s.label}>
                    <span className="kbm-hero-stat-icon">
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
      <section className="section kbm-page">
        <div className="container">
          <div className="kbm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>KaBuM! seller challenges we solve</h2>
            <p className="lead">Most stalled sellers here have a tax, approval or compatibility problem dressed up as a marketing one. Gamers will forgive a plain photograph; they will not forgive the wrong socket or foggy warranty.</p>
          </div>
          <div className="kbm-prob-grid">
            {problems.map((pr) => (
              <article className="kbm-prob-card" key={pr.title}>
                <span className="kbm-tile kbm-tile-orange kbm-tile-lg">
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
      <section className="section section-soft kbm-page">
        <div className="container">
          <div className="kbm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our KaBuM! services</h2>
            <p className="lead">Eight services in the order this channel judges you: approval and tax, technical Portuguese content, then launches, instalments and dispatch.</p>
          </div>
          <div className="kbm-services-grid">
            {services.map((sv) => (
              <article className="kbm-service-card" key={sv.num}>
                <p className="kbm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="kbm-closing">Selling through Mercado Livre and Amazon Brazil too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft kbm-page">
        <div className="container">
          <div className="kbm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Brazil tech account management</h2>
            <p className="lead">Daily operations for tech in Brazil — nota fiscal issued, serials tracked, technical questions answered by someone who knows a chipset.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="kbm-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a Brazilian tax gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section kbm-page">
        <div className="container">
          <div className="kbm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Catalogue, specs &amp; compatibility optimization</h2>
            <p className="lead">Specs, compatibility, garantia and condition are the listing. In hardware, missing detail is not a conversion leak; it is the return, scheduled.</p>
          </div>
          <div className="kbm-ops-grid">
            {catalogCards.map((c) => (
              <article className="kbm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kbm-closing">On many catalogues we review, compatibility truth lives only in an engineer's head. Putting it in Portuguese is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft kbm-page">
        <div className="container">
          <div className="kbm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>KaBuM! search &amp; model discovery</h2>
            <p className="lead">Discovery is model numbers and technical Portuguese. Terms must match how builders actually search.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="kbm-closing">Tech retail search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  kbm-page">
        <div className="container">
          <div className="kbm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>KaBuM! promotions &amp; retail media</h2>
            <p className="lead">Paid visibility supports stocked SKUs with margin after tax. A correct price by state usually beats spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="kbm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, margin after ICMS sets the budget.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft kbm-page">
        <div className="container">
          <div className="kbm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Hardware photography &amp; creative</h2>
            <p className="lead">Creative must show ports, scale and what is in the box. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="kbm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="kbm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="kbm-bullets-card">
            <div className="kbm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="kbm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section kbm-page kbm-navy">
        <div className="container">
          <div className="kbm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from comparison to build</h2>
            <p className="lead">Conversion is the comparison: price with instalments and freight, garantia clarity, stock and dispatch against the house and everyone else.</p>
          </div>
          <div className="kbm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="kbm-journey-item">
                <h4 className="kbm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right kbm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kbm-conv-grid">
            {conversionCards.map((c) => (
              <article className="kbm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list kbm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="kbm-closing kbm-closing-navy">A correct build shipped with nota fiscal earns the upgrade. Compatibility and garantia quietly out-earn discounts.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  kbm-page">
        <div className="container">
          <div className="kbm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, warranty &amp; seller performance</h2>
            <p className="lead">The monitoring layer. DOA, warranty, fraud, tax errors and stock accuracy affect margin far more than clicks.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section kbm-page">
        <div className="container">
          <div className="kbm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Launches, Black Friday &amp; tech peaks</h2>
            <p className="lead">The calendar runs on hardware launches, games, back-to-school, Black Friday and Christmas — planned with stock and carriers months ahead.</p>
          </div>
          <div className="kbm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="kbm-timeline-item">
                <h4 className="kbm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right kbm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kbm-ops-grid">
            {campaignCards.map((c) => (
              <article className="kbm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kbm-closing">Black Friday is won on stock and tax planning months earlier, not on promotions improvised in November.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft kbm-page">
        <div className="container">
          <div className="kbm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our KaBuM! growth process</h2>
            <p className="lead">Six steps, with approval and ICMS deliberately first. Promoting SKUs that lose money by state is spend in the wrong order.</p>
          </div>
          <div className="kbm-steps-grid">
            {steps.map((st) => (
              <article className="kbm-step-card" key={st.num}>
                <p className="kbm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="kbm-closing">Promoting a mispriced SKU only loses money by state faster. Approval and ICMS come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section kbm-page">
        <div className="container">
          <div className="kbm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>KaBuM! services by business goal</h2>
            <p className="lead">Start from the outcome: approval, margin after tax, or a Black Friday that ships.</p>
          </div>
          <div className="kbm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`kbm-compare-row${i % 2 === 1 ? " kbm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft kbm-page">
        <div className="container">
          <div className="kbm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for KaBuM!</h2>
            <p className="lead">Eight reasons you can check. Ask us which SKUs we would not fight KaBuM! itself on — that answer tells you more than a portfolio.</p>
          </div>
          <div className="kbm-why-grid">
            {whyUs.map((w) => (
              <article className="kbm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section kbm-page">
        <div className="container">
          <div className="kbm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>KaBuM! results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for tech and gaming in Brazil — directional outcomes only, never guaranteed approval, prices or sales. Full write-ups on the case studies page.</p>
          </div>
          <div className="kbm-case-grid">
            {cases.map((c) => (
              <article className="kbm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="kbm-case-sub">{c.sub}</p>
                <Image className="kbm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="kbm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="kbm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="kbm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="kbm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="kbm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="kbm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="kbm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row kbm-case-btns">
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
      <section className="section kbm-page">
        <div className="container">
          <div className="kbm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>KaBuM! FAQs</h2>
            <p className="lead">Eight questions that come up in most KaBuM! conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section kbm-page final-cta-blue kbm-cta">
        <div className="container">
          <h2>Sell tech where Brazilian gamers actually compare</h2>
          <p className="lead">Book a KaBuM! audit. We will review CNPJ and approval fit, ICMS economics, catalogue, garantia, fees and fulfilment, and tell you which lines belong here, which belong on Mercado Livre and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row kbm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a KaBuM! audit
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
