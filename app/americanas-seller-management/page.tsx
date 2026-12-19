import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Americanas Seller Management | Brazil Marketplace Agency",
  description: "Sell on Americanas in Brazil: CNPJ and tax setup, Portuguese listings, Pix and instalments, Americanas Entrega, Black Friday and marketplace operations.",
  alternates: { canonical: "https://dazzlecommerce.com/americanas-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/americanas-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Americanas Seller Management | Brazil Marketplace Agency",
    description: "Sell on Americanas in Brazil: CNPJ and tax setup, Portuguese listings, Pix and instalments, Americanas Entrega, Black Friday and marketplace operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Americanas Seller Management | Brazil Marketplace Agency",
    description: "Sell on Americanas in Brazil: CNPJ and tax setup, Portuguese listings, Pix and instalments, Americanas Entrega, Black Friday and marketplace operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Americanas?",
    "a": "Register as a marketplace seller with a Brazilian CNPJ, tax and bank details, accept the category terms, then publish catalogue directly or through an integrator such as Bling, Tiny or Plugg.To. We set up the account, fiscal configuration and first catalogue."
  },
  {
    "q": "What does Americanas charge sellers?",
    "a": "Generally category commission on sales, with possible fulfilment, delivery, advertising and campaign costs, and terms that vary by category and programme. Confirm the current table in the seller centre and model ICMS, freight and returns before pricing."
  },
  {
    "q": "Can a foreign brand sell on Americanas directly?",
    "a": "Practically, no. You need a Brazilian CNPJ, NF-e issuance, local bank and tax regime, or a Brazilian importer, distributor or seller of record. We help structure the partner route and protect your brand and catalogue."
  },
  {
    "q": "What happened to Submarino and Shoptime?",
    "a": "The group consolidated its e-commerce brands into Americanas, with Submarino's standalone site closing in 2024. Sellers should plan one Americanas catalogue and check legacy listings, reviews and redirects rather than running three stores."
  },
  {
    "q": "Who fulfils Americanas orders?",
    "a": "Sellers can ship themselves or use Americanas Entrega and fulfilment routes where eligible, which can improve prazos and buy-box competitiveness. Stock location matters: a São Paulo warehouse still faces long, expensive routes to the North."
  },
  {
    "q": "How do Pix and instalments affect pricing?",
    "a": "Brazilian shoppers compare the Pix price and the monthly parcelado amount as much as the headline. Discounts, interest and campaign mechanics must be modelled so instalment sales do not erase margin."
  },
  {
    "q": "What tax and compliance should we expect?",
    "a": "NF-e per order, ICMS interstate rules, DIFAL where applicable, product registrations for categories such as cosmetics, supplements and electronics, and Portuguese labelling. Brazilian accountants are not optional."
  },
  {
    "q": "Americanas, Mercado Livre, Magalu or Shopee?",
    "a": "Mercado Livre leads scale and logistics, Magalu has stores and Magalu Entregas, Shopee drives price-led volume, Amazon Brasil grows in key categories. Americanas offers household trust and consolidated Submarino demand; most brands sequence several."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Brazil",
    "label": "CNPJ, NF-e and Portuguese"
  },
  {
    "icon": "fa-solid fa-qrcode",
    "value": "Pix",
    "label": "Plus card instalments"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Entrega",
    "label": "Fulfilment and delivery routes"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Submarino",
    "label": "Folded into Americanas in 2024"
  }
];

const heroChecks = [
  "Americanas is a Brazilian household name with stores, a marketplace and the former Submarino and Shoptime audiences folded in — Submarino's site closed into Americanas in 2024, so one catalogue now serves that demand",
  "Brazil means CNPJ, NF-e invoices, ICMS by state, Portuguese service and Pix or parcelado pricing; foreign brands need a local entity or partner, not a translated listing",
  "São Paulo delivery is not Manaus delivery: freight, prazos and Americanas Entrega options decide conversion state by state"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-building",
    "title": "No CNPJ, big plans",
    "body": "A foreign brand discovering marketplaces need a Brazilian tax identity."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "NF-e and ICMS improvised",
    "body": "Invoices, interstate tax and DIFAL errors blocking dispatch."
  },
  {
    "icon": "fa-solid fa-credit-card",
    "title": "Portuguese by translation app",
    "body": "Listings no Brazilian shopper searches for, service nobody understands."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Freight priced for São Paulo",
    "body": "Manaus, Belém and interior orders destroying margin or prazos."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Pix price, parcelado surprise",
    "body": "Instalment and campaign costs never modelled into the headline."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Legacy Submarino listings forgotten",
    "body": "Duplicate catalogue and lost reviews after consolidation into Americanas."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Category registrations missing",
    "body": "ANVISA, INMETRO or ANATEL requirements surfacing after stock lands."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Buy box lost on prazo",
    "body": "Cheaper product, slower delivery, invisible listing."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Black Friday stock in one warehouse",
    "body": "National campaign, regional stockouts, cancelled orders."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Returns across a continent",
    "body": "Reverse freight from the North costing more than the product."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Integrator feed chaos",
    "body": "Bling or Tiny mappings duplicating SKUs across marketplaces."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Dia do Consumidor ignored",
    "body": "March, Dia das Mães and 11.11 absent from a calendar copied from the US."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Americanas Seller Centre Management",
    "body": "Account, catalogue, campaigns and reputation run in Portuguese.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Brazilian Catalogue and Fiscal Setup",
    "body": "NF-e, tax codes, categories and integrator mapping done with your accountant."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Portuguese Search Optimisation",
    "body": "The terms Brazilians type, including brand misspellings and voltagem.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Americanas Ads and Campaigns",
    "body": "Sponsored visibility and campaign mechanics judged after commission and freight.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Brazilian Retail Calendar",
    "body": "Dia do Consumidor, Dia das Mães, Black Friday and Natal planned regionally."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography and Product Content",
    "body": "Voltagem, dimensions and what is in the box, shown clearly.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Freight and Conversion Work",
    "body": "Prazos, Entrega options, Pix and parcelado presentation by region.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Brazil Channel Planning",
    "body": "Americanas beside Mercado Livre, Magalu, Shopee and Amazon Brasil.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Entry Structure",
    "items": [
      "CNPJ, partner or seller of record decided",
      "Tax regime and NF-e routine agreed",
      "Category registrations checked early"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Data",
    "items": [
      "Portuguese titles with brand and model",
      "Voltagem, dimensions and warranty",
      "EAN, NCM and fiscal fields",
      "ANVISA, INMETRO or ANATEL data where needed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Regional Offers",
    "items": [
      "Freight and prazos by state",
      "Entrega or own dispatch by SKU",
      "Pix and instalment price architecture",
      "Stock split beyond São Paulo where volume justifies"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Maintenance",
    "items": [
      "Legacy Submarino duplicates cleaned",
      "Reputation and cancellation causes fixed",
      "Campaign stock ring-fenced",
      "Return reasons by region reviewed"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Orders, NF-e and labels issued correctly",
    "Dispatch cut-offs and carrier collections",
    "Customer questions answered in Portuguese"
  ],
  [
    "Returns and reverse freight triaged",
    "Reputation metrics watched daily in peak",
    "Stock by warehouse and marketplace synced"
  ],
  [
    "Commission, freight and ads reconciled",
    "ICMS and DIFAL records with your accountant",
    "Weekly note by state and category"
  ]
];

const organicLists: string[][] = [
  [
    "Portuguese keywords and common misspellings",
    "Voltagem and compatibility terms in titles",
    "Category and filter attributes completed"
  ],
  [
    "Buy-box factors: price, prazo, reputation",
    "Reviews and questions answered well",
    "Campaign edits and seasonal searches"
  ],
  [
    "Dia das Mães and Black Friday content early",
    "Mercado Livre and Magalu prices watched",
    "Legacy Submarino demand captured in one catalogue"
  ]
];

const paidLists: string[][] = [
  [
    "Americanas ads where margin supports them",
    "Campaign coupons and Pix discounts modelled",
    "Parcelado mechanics costed, not assumed"
  ],
  [
    "Dia do Consumidor in March",
    "Dia das Mães and Dia dos Namorados",
    "Black Friday and Natal depth by region"
  ],
  [
    "Freight subsidies judged state by state",
    "No discount that ICMS turns into a loss",
    "Clearance of regional overstock"
  ]
];

const healthLists: string[][] = [
  [
    "Cancellations, late dispatch and reputation",
    "NF-e rejections and fiscal errors",
    "Delivery prazos by state"
  ],
  [
    "Returns and reverse-freight cost",
    "Stockouts in campaign weeks",
    "Listing blocks and registration gaps"
  ],
  [
    "Commission and ad spend versus margin",
    "Integrator sync errors",
    "Exception list in English, detail in Portuguese"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing electronics in a brightly lit store",
    "title": "Electronics with voltagem"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "title": "Home and cookware"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Beauty with ANVISA data"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Toys for Natal"
  },
  {
    "img": "/images/sft-merchandising.webp",
    "alt": "Dumbbells and a resistance band laid out on a wooden surface",
    "title": "Pix price clarity"
  },
  {
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "title": "Regional delivery"
  },
  {
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Shelves of jars and pouches of pantry foods in a shop",
    "title": "Black Friday stock"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "What is in the box"
  }
];

const creativeLists: string[][] = [
  [
    "Product, scale and in-the-box photography",
    "Voltagem and plug type shown",
    "Portuguese infographics shoppers can scan",
    "Dimensions for furniture and appliances"
  ],
  [
    "Beauty texture and shade accuracy",
    "Campaign creative for Black Friday",
    "Trust and warranty badges used honestly",
    "Short demonstration videos where useful"
  ]
];

const journeyLabels = [
  "Search in Portuguese",
  "Pix or parcelado",
  "Prazo checked",
  "Delivered by state"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Price Brazilian-Style",
    "items": [
      "Pix discount and monthly instalment clear",
      "Freight shown before checkout",
      "Campaign coupons without margin accidents"
    ]
  },
  {
    "title": "Delivery",
    "items": [
      "Prazos honest for North and Northeast",
      "Entrega where it wins the buy box",
      "Stock nearer demand in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "NF-e, warranty and Portuguese service",
      "Registrations visible for regulated goods",
      "Questions answered quickly"
    ]
  },
  {
    "title": "Catalogue",
    "items": [
      "Voltagem and compatibility unmissable",
      "One clean catalogue after Submarino",
      "Reviews protected and earned"
    ]
  }
];

const campaignTimeline = [
  "CNPJ and fiscal",
  "Catalogue live",
  "Dia do Consumidor",
  "Dia das Mães",
  "Black Friday",
  "Natal"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Brazilian Peaks",
    "items": [
      "Dia do Consumidor and 11.11",
      "Dia das Mães, Namorados and Pais",
      "Volta às aulas in January"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Black Friday",
    "items": [
      "Regional stock and freight capacity",
      "Pix and parcelado mechanics tested",
      "Reputation protected under volume"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Natal",
    "items": [
      "Toys, electronics and beauty gifts",
      "Delivery cut-offs by state",
      "January returns and exchanges staffed"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Regional Trading",
    "items": [
      "São Paulo speed, Northern honesty",
      "Freight subsidies where they pay",
      "Assortment by climate and income"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Entry structure",
    "body": "CNPJ, importer or partner, tax regime and registrations settled first."
  },
  {
    "num": "02",
    "title": "Economics",
    "body": "Commission, ICMS, freight, Pix, instalments and returns by state."
  },
  {
    "num": "03",
    "title": "Seller setup",
    "body": "Account, NF-e, integrator and Portuguese catalogue tested with real orders."
  },
  {
    "num": "04",
    "title": "Regional launch",
    "body": "Southeast first where prazos work, then widen with stock and Entrega."
  },
  {
    "num": "05",
    "title": "Campaign proof",
    "body": "Dia do Consumidor or Dia das Mães traded before Black Friday scale."
  },
  {
    "num": "06",
    "title": "Multi-marketplace Brazil",
    "body": "Mercado Livre, Magalu or Shopee added on one governed catalogue."
  }
];

const fitRows = [
  {
    "goal": "Enter Brazil properly",
    "fit": "Entity or partner, fiscal setup and registrations."
  },
  {
    "goal": "Capture Submarino demand",
    "fit": "One clean Americanas catalogue, duplicates removed."
  },
  {
    "goal": "Fix prazos and buy box",
    "fit": "Entrega, stock location and freight by state."
  },
  {
    "goal": "Price for Pix and parcelado",
    "fit": "Instalment maths in every campaign."
  },
  {
    "goal": "Sell regulated categories",
    "fit": "ANVISA, INMETRO or ANATEL data prepared."
  },
  {
    "goal": "Win Black Friday",
    "fit": "Regional stock, freight and reputation protection."
  },
  {
    "goal": "Clean integrator chaos",
    "fit": "Bling, Tiny or Plugg.To mappings governed."
  },
  {
    "goal": "Sequence Brazilian marketplaces",
    "fit": "Americanas with Mercado Livre and Magalu roles clear."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Fiscal Brazil, Not Just Listings",
    "body": "CNPJ, NF-e, ICMS and DIFAL planned with accountants."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Portuguese Trading",
    "body": "Copy, questions and campaigns in the language shoppers use."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Continental Logistics",
    "body": "São Paulo to Manaus treated as the journey it is."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Pix and Parcelado Fluency",
    "body": "Headline, Pix and monthly prices modelled together."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Consolidation Aware",
    "body": "Submarino and Shoptime legacy cleaned into Americanas."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Reputation Discipline",
    "body": "Cancellations and late dispatch watched like revenue."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Regional Calendars",
    "body": "Climate, income and freight differ by state; plans do too."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Partner Protection",
    "body": "Brand, catalogue and data safeguards in seller-of-record deals."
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
    "name": "Illustrative: Electronics brand, voltagem chaos",
    "sub": "Americanas scenario — electronics",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop",
    "gallery": "Compatibility rebuild",
    "challenge": "A hypothetical appliance range hides 110V and 220V in small print.",
    "services": "Catalogue, imagery, regional offers.",
    "strategy": "Voltagem in titles and images, stock matched to regional grids.",
    "result": "Illustrative outcome: fewer returns and angry questions; no client figures claimed.",
    "metrics": [
      {
        "value": "Clear",
        "label": "Voltagem"
      },
      {
        "value": "Regional",
        "label": "Stock"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      }
    ]
  },
  {
    "name": "Illustrative: Beauty brand entering Brazil",
    "sub": "Americanas scenario — ANVISA route",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Registration-first launch",
    "challenge": "An imagined cosmetics brand ships stock before registrations and Portuguese labels.",
    "services": "Entry structure, compliance, catalogue.",
    "strategy": "Partner, ANVISA route and NF-e routine before launch.",
    "result": "Illustrative outcome: legal stock that can actually be sold.",
    "metrics": [
      {
        "value": "Registered",
        "label": "Products"
      },
      {
        "value": "Local",
        "label": "Partner"
      },
      {
        "value": "Clean",
        "label": "NF-e"
      }
    ]
  },
  {
    "name": "Illustrative: Black Friday beyond São Paulo",
    "sub": "Americanas scenario — regional peak",
    "img": "/images/bty-conversion.webp",
    "alt": "Three skincare products arranged on a white table",
    "gallery": "State-by-state stock",
    "challenge": "A sample seller campaigns nationally from one warehouse and cancels Northern orders.",
    "services": "Freight, Entrega, campaign planning.",
    "strategy": "Regional stock, honest prazos, Pix mechanics modelled.",
    "result": "Illustrative outcome: volume without reputation damage.",
    "metrics": [
      {
        "value": "Regional",
        "label": "Prazos"
      },
      {
        "value": "Modelled",
        "label": "Pix"
      },
      {
        "value": "Protected",
        "label": "Reputation"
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
    <div className="ame-card-head">
      <span className="ame-tile ame-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ame-list-card">
      <div className="ame-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function AmericanasSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ame-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Americanas Seller Management</Pill>
              <h1>Americanas Seller Management for Brands Selling in Brazil</h1>
              <p className="lead">Americanas combines a famous Brazilian retailer, a marketplace and the audiences of Submarino and Shoptime, consolidated into one storefront. Selling well takes a CNPJ, NF-e discipline, Portuguese content, Pix and instalment pricing, and freight plans for a continent. That is the work we manage.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ame-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Americanas audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ame-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-hero.webp"
                  alt="A retail display of headphones, audio devices and a speaker"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ame-hero-stats">
                {heroStats.map((s) => (
                  <div className="ame-hero-stat" key={s.label}>
                    <span className="ame-hero-stat-icon">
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
      <section className="section ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Brazil is not a translation job</h2>
            <p className="lead">Tax identity, ICMS, voltagem and Northern freight cause more failures than competitors.</p>
          </div>
          <div className="ame-prob-grid">
            {problems.map((pr) => (
              <article className="ame-prob-card" key={pr.title}>
                <span className="ame-tile ame-tile-orange ame-tile-lg">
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
      <section className="section section-soft ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Americanas services, fiscal to freight</h2>
            <p className="lead">Seller centre, fiscal setup, search, ads, calendar and regional logistics.</p>
          </div>
          <div className="ame-services-grid">
            {services.map((sv) => (
              <article className="ame-service-card" key={sv.num}>
                <p className="ame-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ame-closing">Sequencing Brazil? Compare <Link href="/mercado-libre-seller-management/">Mercado Livre</Link> or see <Link href="/platforms/">all platforms we manage</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>NF-e, dispatch and Portuguese service</h2>
            <p className="lead">Orders invoiced correctly, questions answered in Portuguese, reputation protected.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ame-closing">Operating discipline from our <Link href="/ecommerce-management/">eCommerce management</Link> practice.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Catalogue for a consolidated Americanas</h2>
            <p className="lead">One clean catalogue after Submarino, with NCM, registrations and compatibility complete.</p>
          </div>
          <div className="ame-ops-grid">
            {catalogCards.map((c) => (
              <article className="ame-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ame-closing">Voltagem in the title is cheaper than reverse freight from Belém.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Found in Portuguese, chosen on prazo</h2>
            <p className="lead">Buyers compare Pix price, monthly instalment, prazo and reputation in one glance.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ame-closing">Portuguese keyword work follows our <Link href="/ecommerce-seo/">eCommerce SEO</Link> method.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Ads, Pix and campaign mechanics</h2>
            <p className="lead">Campaigns modelled after commission, ICMS, freight and parcelado costs.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ame-closing">Ad economics as set out on <Link href="/ecommerce-ppc/">PPC and paid advertising</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Content that prevents returns</h2>
            <p className="lead">In the box, voltagem, dimensions and warranty, shown before the question is asked.</p>
          </div>
          <div className="ame-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ame-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ame-bullets-card">
            <div className="ame-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ame-closing">Studio process: <Link href="/ecommerce-creative-content/">creative and content</Link>.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ame-page ame-navy">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Price, prazo and trust</h2>
            <p className="lead">Checkout is theirs; price architecture, delivery honesty and trust are yours.</p>
          </div>
          <div className="ame-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ame-journey-item">
                <h4 className="ame-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ame-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ame-conv-grid">
            {conversionCards.map((c) => (
              <article className="ame-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ame-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ame-closing ame-closing-navy">A low price with a twenty-day prazo is not competitive in Brazil.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Reputation, fiscal errors and regions</h2>
            <p className="lead">Cancellations, NF-e rejections and state-by-state prazos, weekly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Dia do Consumidor to Natal</h2>
            <p className="lead">Volta às aulas, Dia do Consumidor, Dia das Mães, Black Friday and Natal.</p>
          </div>
          <div className="ame-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ame-timeline-item">
                <h4 className="ame-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ame-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ame-ops-grid">
            {campaignCards.map((c) => (
              <article className="ame-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ame-closing">Black Friday reputation damage lasts longer than Black Friday revenue.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>CNPJ first, Black Friday later</h2>
            <p className="lead">Entity and economics first, Southeast launch, then the continent.</p>
          </div>
          <div className="ame-steps-grid">
            {steps.map((st) => (
              <article className="ame-step-card" key={st.num}>
                <p className="ame-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ame-closing">Brazil rewards local structure and punishes remote improvisation.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Jobs Americanas does well</h2>
            <p className="lead">Entry, buy box, regulated categories or Black Friday.</p>
          </div>
          <div className="ame-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ame-compare-row${i % 2 === 1 ? " ame-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why brands use us for Brazil</h2>
            <p className="lead">Fiscal competence, Portuguese trading and regional logistics.</p>
          </div>
          <div className="ame-why-grid">
            {whyUs.map((w) => (
              <article className="ame-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative Americanas scenarios</h2>
            <p className="lead">Worked examples of typical situations. Illustrative scenarios, not named client results.</p>
          </div>
          <div className="ame-case-grid">
            {cases.map((c) => (
              <article className="ame-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ame-case-sub">{c.sub}</p>
                <Image className="ame-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ame-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ame-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ame-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ame-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ame-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ame-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ame-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ame-case-btns">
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
      <section className="section ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Americanas seller FAQs</h2>
            <p className="lead">CNPJ, Submarino, Pix and fees answered. More on <Link href="/faqs/">our FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ame-page final-cta-blue ame-cta">
        <div className="container">
          <h2>Ready for Brazil, properly?</h2>
          <p className="lead">Tell us your category, Brazilian partner status and warehouse plan. We will map entity, tax, freight and marketplace sequence before stock moves.</p>
          <div className="btn-row ame-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Americanas audit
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
