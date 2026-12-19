import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Worten Seller Management | Portugal Marketplace Agency",
  description: "Worten seller management in Portugal: marketplace onboarding, Portuguese catalogue data, appliance delivery, saldos and Black Friday trading.",
  alternates: { canonical: "https://dazzlecommerce.com/worten-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/worten-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Worten Seller Management | Portugal Marketplace Agency",
    description: "Worten seller management in Portugal: marketplace onboarding, Portuguese catalogue data, appliance delivery, saldos and Black Friday trading.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Worten Seller Management | Portugal Marketplace Agency",
    description: "Worten seller management in Portugal: marketplace onboarding, Portuguese catalogue data, appliance delivery, saldos and Black Friday trading.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Worten Marketplace?",
    "a": "Apply with company and tax details, a defined electronics or home range, EANs, European Portuguese data, delivery and returns terms and warranty cover. Worten curates sellers who sit beside its own stores, so category fit and service in Portugal are judged before catalogue volume."
  },
  {
    "q": "Who is eligible for a Worten seller account?",
    "a": "Generally a registered business able to invoice for Portugal, support customers in Portuguese and honour EU consumer guarantees. Sellers outside Portugal need credible VAT, carriage, returns and repair arrangements, especially for large appliances."
  },
  {
    "q": "What do Worten fees usually include?",
    "a": "Commission typically varies by department and agreement; budget also for transport, installation or removal where offered, returns, REEE and packaging obligations, and campaign funding. A washing machine and a phone charger must never share a margin model."
  },
  {
    "q": "Why do MB WAY and Multibanco matter if Worten runs checkout?",
    "a": "Because they shape Portuguese buying habits and campaign expectations. Instalments, MB WAY convenience and Multibanco references are part of why shoppers trust a national retailer over a foreign site."
  },
  {
    "q": "Must listings be in European Portuguese?",
    "a": "Yes. Brazilian Portuguese specifications, English manuals and Spanish warranty text all read as imported risk. Energy labels, dimensions and installation notes need local language and units."
  },
  {
    "q": "Who installs appliances and removes the old one?",
    "a": "Only whoever your agreement and service network actually provide. Never borrow Worten Resolve or store-service promises for a marketplace SKU unless that service is contracted for it."
  },
  {
    "q": "Can we sell from Spain into Portugal?",
    "a": "Often, with eyes open: Portuguese support, realistic CTT or carrier times, returns that do not punish the buyer, and repair cover. Small electronics travel; fridges need a local plan."
  },
  {
    "q": "How does Worten compare with Fnac, Radio Popular and Amazon.es?",
    "a": "Worten offers national stores and appliance trust; Fnac leans culture and tech, Radio Popular is a local specialist, Amazon.es ships cross-border without a Portuguese store estate. Ranges should be assigned accordingly."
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
  "European Portuguese catalogue with energy labels, dimensions and installation reality",
  "Large-appliance logistics separated from parcels: delivery slots, removal, REEE and repair cover",
  "MB WAY, Multibanco and instalment habits understood, even though Worten owns checkout"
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
    "title": "Worten Seller Onboarding",
    "body": "Category case, tax file and service evidence for a Sonae retailer Portuguese families already visit.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Portuguese Catalogue Build",
    "body": "EANs, specifications and manuals in European Portuguese for TVs, appliances, computing and small electronics."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Appliance Content",
    "body": "Capacity, noise, energy class, door swing and installation space written for real kitchens in Lisbon and Porto flats.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Worten Search Visibility",
    "body": "Model numbers, screen sizes, capacities and Portuguese department terms mapped to filters.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign and Saldos Trading",
    "body": "Black Friday, January saldos, summer cooling and back-to-school planned with stock in Portugal."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Delivery and Installation Design",
    "body": "Parcel, two-person and installation routes, old-appliance removal and island exceptions made explicit.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "After-Sales in Portuguese",
    "body": "Warranty triage, repair partners and spare-parts answers that protect seller standing.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Iberian Channel Planning",
    "body": "Worten coordinated with Fnac Portugal, Radio Popular, MediaMarkt and Spanish channels without copy-pasting Spanish.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Specifications Shoppers Filter",
    "items": [
      "Screen size, panel and refresh for televisions",
      "Capacity, spin, noise and energy class for laundry",
      "Storage, memory and keyboard layout for computing"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Portuguese Product Pages",
    "items": [
      "European Portuguese manuals and warranty terms",
      "Dimensions including doors, hoses and ventilation",
      "Voltage, plug and installation requirements",
      "Energy label and product fiche attached"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Department Fit",
    "items": [
      "Marketplace lines that complement store ranges",
      "Accessories matched by model, not by hope",
      "Refurbished condition separated clearly",
      "Bundles for installation and care"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Range Maintenance",
    "items": [
      "New model years and energy classes updated",
      "Discontinued appliances retired with parts advice",
      "Price history checked before saldos claims",
      "Return reasons fed into dimensions and notes"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Seller back office checked for suppressed EANs",
    "Stock in Portugal separated from Spanish warehouse stock",
    "Portuguese questions answered within service levels"
  ],
  [
    "Mainland, Madeira and Azores promises kept apart",
    "Appliance delivery slots confirmed by phone where needed",
    "Damaged white goods photographed and graded"
  ],
  [
    "Fnac, Radio Popular and Amazon.es prices tracked",
    "Campaign stock ring-fenced",
    "Euro reporting after commission, transport and repairs"
  ]
];

const organicLists: string[][] = [
  [
    "Portuguese search terms and model numbers researched",
    "Filters completed for capacity, size and energy class",
    "Department placement checked as a store shopper browses"
  ],
  [
    "Reviews mined for noise, size and installation surprises",
    "Television panels described without invented superlatives",
    "Summer cooling content ready before heat arrives"
  ],
  [
    "Duplicate EANs merged",
    "Accessory compatibility linked by model",
    "Local spelling checked by a Portuguese reader"
  ]
];

const paidLists: string[][] = [
  [
    "Saldos prices checked against prior price history",
    "Instalment-led offers where the platform provides them",
    "Installation or removal bundled only when staffed"
  ],
  [
    "Black Friday stock secured in Portugal",
    "Air conditioning and fans bought before summer",
    "Back-to-school laptops with Portuguese keyboards"
  ],
  [
    "Retail media where eligible, by department",
    "Spend paused when repair queues grow",
    "Kept margin after transport and returns"
  ]
];

const healthLists: string[][] = [
  [
    "Damaged appliance rate by carrier",
    "Installation failures and missing parts",
    "Island deliveries ageing beyond promise"
  ],
  [
    "Portuguese support response times",
    "Warranty cases by brand and repair partner",
    "Suppressed EANs and missing energy fiches"
  ],
  [
    "IVA, REEE and packaging records",
    "Review themes: noise, size, delivery, repair",
    "Weekly exception note in euros"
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
    "Appliances in Portuguese-sized kitchens",
    "Door swing and ventilation graphics",
    "Television ports and stand footprint",
    "Washer capacity shown with real laundry"
  ],
  [
    "Portuguese keyboard and plug close-ups",
    "Energy label legible, not decorative",
    "Installation kit laid out",
    "Noise and cooling explained without theatre"
  ]
];

const journeyLabels = [
  "Compare models",
  "Measure the space",
  "Book delivery",
  "Repair if needed"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "It Fits the Kitchen",
    "items": [
      "Dimensions, doors and hoses in centimetres",
      "Capacity translated into household size",
      "Noise and energy class plain"
    ]
  },
  {
    "title": "Portuguese Trust",
    "items": [
      "Manual, invoice and warranty in European Portuguese",
      "Repair route inside Portugal",
      "Returns that do not end in Spain"
    ]
  },
  {
    "title": "Delivery with a Slot",
    "items": [
      "Two-person and installation options clear",
      "Madeira and Azores dated separately",
      "Old appliance removal stated, not implied"
    ]
  },
  {
    "title": "Paying the Portuguese Way",
    "items": [
      "MB WAY, Multibanco and instalments understood",
      "Campaign price history honest",
      "Accessories that complete installation"
    ]
  }
];

const campaignTimeline = [
  "Stock to Portugal",
  "EANs approved",
  "Prices agreed",
  "Saldos live",
  "Installation peak",
  "Repairs review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Portugal's Retail Year",
    "items": [
      "January and summer saldos",
      "Black Friday for TVs and computing",
      "Christmas and back-to-school"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Weather Lines",
    "items": [
      "Fans and air conditioning before heatwaves",
      "Heaters and dehumidifiers for damp winters",
      "Small appliances for holiday homes"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Appliance Peaks",
    "items": [
      "Delivery and installation crews booked early",
      "Old-unit removal capacity planned",
      "Spare parts for campaign models"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After Saldos",
    "items": [
      "Damaged and returned white goods graded",
      "Price claims audited",
      "Next buy set by kept margin"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Range and Store Fit",
    "body": "We compare your SKUs with Worten shelves and Portuguese rivals before applying."
  },
  {
    "num": "02",
    "title": "Tax, REEE and Repair",
    "body": "IVA, recycling duties, warranty and repair partners settled first."
  },
  {
    "num": "03",
    "title": "Portuguese Data Build",
    "body": "EANs, energy fiches and installation detail in local language."
  },
  {
    "num": "04",
    "title": "Delivery Rehearsal",
    "body": "A parcel, a television and an appliance followed to the door."
  },
  {
    "num": "05",
    "title": "Saldos Rhythm",
    "body": "Stock and crews committed ahead of national peaks."
  },
  {
    "num": "06",
    "title": "Widen Iberia Carefully",
    "body": "Spanish channels added without recycling Portuguese copy."
  }
];

const fitRows = [
  {
    "goal": "Enter Portugal credibly",
    "fit": "Local language, repair cover and stock that is actually near."
  },
  {
    "goal": "Sell appliances online",
    "fit": "Dimensions, slots, installation and removal made explicit."
  },
  {
    "goal": "Fix invisible TVs",
    "fit": "Panel, size and refresh filters completed."
  },
  {
    "goal": "Win Black Friday",
    "fit": "Secured stock and honest price history."
  },
  {
    "goal": "Reduce damaged white goods",
    "fit": "Carrier, packaging and grading discipline."
  },
  {
    "goal": "Serve Madeira and Azores",
    "fit": "Separate promises instead of mainland copy."
  },
  {
    "goal": "Clear model years",
    "fit": "Saldos offers labelled by generation."
  },
  {
    "goal": "Expand across Iberia",
    "fit": "One EAN master, two languages, two service networks."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "European Portuguese, Not Brazilian",
    "body": "Copy and support that sound local."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Kitchens Measured",
    "body": "Doors, hoses and ventilation before adjectives."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Appliances Are Logistics",
    "body": "Slots, crews, removal and repair planned."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Islands Named",
    "body": "Madeira and Azores never inherit mainland dates."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Payment Habits Understood",
    "body": "MB WAY, Multibanco and instalments in the plan."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "No Borrowed Store Services",
    "body": "Installation claimed only when contracted."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "REEE and IVA Faced Early",
    "body": "Compliance before campaign volume."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Margin After the Truck",
    "body": "Transport and repairs inside every euro figure."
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
    "name": "Illustrative: Lisbon Sound Co.",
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
    "name": "Illustrative: Douro Home Appliances",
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
    "name": "Illustrative: Porto Cooling Living",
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
              <p className="lead">Worten seller management puts your range beside a retailer Portuguese families visit for televisions, washing machines and laptops — then asks whether your delivery slot, repair partner and European Portuguese manual deserve that trust. We handle Worten Marketplace onboarding, catalogue data, saldos trading and appliance logistics, from Lisbon flats to Madeira and the Azores.</p>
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
            <h2>Where Worten sellers lose Portuguese shoppers</h2>
            <p className="lead">Spanish copy, a fridge that will not fit the alcove, an installation promise nobody staffed. National trust is unforgiving about local detail.</p>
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
            <h2>Worten marketplace services</h2>
            <p className="lead">Onboarding, Portuguese data, appliance delivery and campaign trading, sequenced around service capacity.</p>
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
            <h2>Trading beside the store estate</h2>
            <p className="lead">EAN suppressions, stock in Portugal, delivery slots and repair queues watched daily.</p>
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
            <h2>Catalogue pages for real kitchens</h2>
            <p className="lead">Energy class, noise, capacity and centimetres — the fields Portuguese shoppers filter and measure by.</p>
          </div>
          <div className="wor-ops-grid">
            {catalogCards.map((c) => (
              <article className="wor-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wor-closing">Most appliance returns we see were decided by a missing dimension. The tape measure belongs in the catalogue.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft wor-page">
        <div className="container">
          <div className="wor-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Found by model, size and energy class</h2>
            <p className="lead">Worten search is model numbers and department filters in Portuguese, not translated Spanish keywords.</p>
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
            <h2>Saldos, Black Friday and summer cooling</h2>
            <p className="lead">Campaigns follow Portugal's sales law, weather and instalment habits, with stock already in the country.</p>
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
            <h2>Imagery with doors open</h2>
            <p className="lead">Ventilation, stand footprint, Portuguese plugs and keyboards, shown before the truck is booked.</p>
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
            <h2>Conversion is a delivery slot you can keep</h2>
            <p className="lead">Worten runs checkout, MB WAY and Multibanco included. We make the product, price and installation promise believable.</p>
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
          <p className="wor-closing wor-closing-navy">A cheaper washing machine that arrives without a crew is not cheaper. Service clarity sells white goods.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  wor-page">
        <div className="container">
          <div className="wor-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Repairs, damage and seller standing</h2>
            <p className="lead">Damaged units, ageing warranty cases and island delays decide whether a curated seller stays welcome.</p>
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
            <h2>Portugal's electronics calendar</h2>
            <p className="lead">January saldos, summer heat, September laptops and Black Friday concentrate demand and installation crews.</p>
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
          <p className="wor-closing">Buying fans during a heatwave is a donation to competitors. We commit stock while the weather is mild.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft wor-page">
        <div className="container">
          <div className="wor-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>From category case to installed appliance</h2>
            <p className="lead">Six stages, with REEE, repair and transport settled before volume.</p>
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
          <p className="wor-closing">Uploading a Spanish feed and changing the flag is not a Portuguese launch.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section wor-page">
        <div className="container">
          <div className="wor-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Start with the service bottleneck</h2>
            <p className="lead">Entry, appliances, or repairs — the constraint first, campaigns second.</p>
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
            <h2>Why electronics brands use us in Portugal</h2>
            <p className="lead">Local language, appliance logistics and margin after the truck.</p>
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
            <h2>Illustrative Worten patterns</h2>
            <p className="lead">Three illustrative patterns across televisions, appliances and computing — directional examples, not promised results.</p>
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
          <h2>Would your range earn a place beside Worten stores?</h2>
          <p className="lead">Send the assortment and service plan. We will check category fit, Portuguese data, delivery, repair and euro margin, then name the first repairs.</p>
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
