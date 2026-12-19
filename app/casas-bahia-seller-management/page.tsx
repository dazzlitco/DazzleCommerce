import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Casas Bahia Seller Management Agency | Brazil Marketplace Growth",
  description: "Casas Bahia seller management in Brazil: sell on Casas Bahia — carnê and Pix buyers, Portuguese listings, CNPJ, frete and Black Friday.",
  alternates: { canonical: "https://dazzlecommerce.com/casas-bahia-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/casas-bahia-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Casas Bahia Seller Management Agency | Brazil Marketplace Growth",
    description: "Casas Bahia seller management in Brazil: sell on Casas Bahia — carnê and Pix buyers, Portuguese listings, CNPJ, frete and Black Friday.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Casas Bahia Seller Management Agency | Brazil Marketplace Growth",
    description: "Casas Bahia seller management in Brazil: sell on Casas Bahia — carnê and Pix buyers, Portuguese listings, CNPJ, frete and Black Friday.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Casas Bahia in Brazil?",
    "a": "Through the Grupo Casas Bahia marketplace and supplier routes, with CNPJ, tax and invoicing readiness, category approval and a Portuguese catalogue. We prepare the dossier; Casas Bahia decides on acceptance."
  },
  {
    "q": "What are Casas Bahia seller fees?",
    "a": "Commissions and any logistics or promotional charges vary by category and agreement, with tax, frete and instalment economics on top. We model actual offered terms, never invented percentages."
  },
  {
    "q": "Who is eligible to sell on Casas Bahia?",
    "a": "Businesses that can invoice in Brazil with nota fiscal, meet product rules and deliver reliably. Foreign brands generally need a Brazilian entity or local partner, which we flag early."
  },
  {
    "q": "Why do carnê, parcelas and Pix all matter?",
    "a": "Casas Bahia households include crediário families paying monthly, cartão shoppers using interest-free instalments and Pix buyers chasing instant discounts. Offers must speak to each separately."
  },
  {
    "q": "How important is frete outside the Sudeste?",
    "a": "Decisive. Delivery cost and time to Norte and Nordeste can erase margin or lose the sale, so regional stock, packaging and honest promises are planned state by state."
  },
  {
    "q": "What must Brazilian listings never leave vague?",
    "a": "Medidas, voltagem, material, garantia, assembly and delivery expectations — in Brazilian Portuguese. Ambiguity becomes returns travelling very long distances."
  },
  {
    "q": "When are Casas Bahia’s peaks?",
    "a": "Dia do Consumidor, Dia das Mães, Black Friday brasileira and Natal, with freight and stock decided months before November."
  },
  {
    "q": "Can Casas Bahia sit beside Mercado Livre and Amazon.com.br?",
    "a": "Yes. Casas Bahia reaches instalment-led home shoppers the others serve differently, provided parcelas, Pix prices and frete offers stay coherent."
  },
  {
    "q": "Does retira em loja matter on Casas Bahia?",
    "a": "Where the category and stock allow, yes. Store collection can beat slow or expensive frete, particularly for phones, small eletro and urgent purchases. Availability must be exact, because a wasted trip across a Brazilian city is remembered longer than a delivery delay."
  },
  {
    "q": "How do Casas Bahia and Ponto fit together for sellers?",
    "a": "Both sit in Grupo Casas Bahia, with different histories and customer habits. We plan range, parcelas and promotions across the group deliberately, rather than letting two fascias discount against each other with the same products."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Carnê",
    "label": "Instalment heritage"
  },
  {
    "icon": "fa-solid fa-credit-card",
    "value": "Pix",
    "label": "Instant-payment discounts"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Nationwide",
    "label": "Norte to Sul"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Home",
    "label": "Móveis & eletro"
  }
];

const heroChecks = [
  "Prices tested as parcelas — carnê, cartão sem juros and Pix discount — not only as ticket prices",
  "Brazilian Portuguese listings with medidas, voltagem, material, garantia and assembly explicit",
  "CNPJ, nota fiscal, ICMS-aware pricing and frete by region planned before onboarding"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "São Paulo assumptions",
    "body": "Delivery and frete written for the Sudeste, broken in Norte and Nordeste."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Voltagem left ambiguous",
    "body": "127V and 220V confusion sending appliances straight back."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Parcela nobody can carry",
    "body": "Ticket price defended while the monthly payment loses the family."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Frete surprise at checkout",
    "body": "Furniture economics destroyed by delivery cost discovered late."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Medidas missing on móveis",
    "body": "Sofas and wardrobes that do not fit homes, lifts or doorways."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Nota fiscal and tax gaps",
    "body": "CNPJ, ICMS and invoicing problems stalling the seller account."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Black Friday without trucks",
    "body": "November demand advertised against unbooked freight."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Assembly never explained",
    "body": "Wardrobes and kitchens arriving as intimidating flat packs."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Pix and carnê confused",
    "body": "One offer for cash discount hunters and instalment families alike."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Damage on long roads",
    "body": "Furniture packaging designed for short, gentle journeys."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Garantia with no local route",
    "body": "Warranty promised where no assistência técnica exists."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Ponto and Casas Bahia unplanned",
    "body": "Group fascias priced incoherently against each other."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Casas Bahia Marketplace Onboarding",
    "body": "CNPJ, tax, documentation and category approval in sequence.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Portuguese Catalogue Management",
    "body": "Medidas, voltagem, materials and garantia verified per line."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Categories, Filters & Discovery",
    "body": "Placement matched to parcela and frete-led browsing.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Parcela, Pix & Cupom Design",
    "body": "Instalment and instant-payment offers modelled properly.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Regional Logistics Coordination",
    "body": "Frete, packaging, assembly and retira em loja awareness."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Brazilian Home Creative",
    "body": "Real rooms, scale diagrams and material detail.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Household Conversion",
    "body": "Monthly payment, delivery and warranty certainty.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Regional Analytics",
    "body": "Sell-through and damage by state, plus channel advice.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Household Research",
    "items": [
      "Parcelas families accept by category",
      "Regional demand, voltage and freight realities",
      "Incumbent and own-range price points"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listings in Brazilian Portuguese",
    "items": [
      "Medidas, material, capacidade and voltagem",
      "Garantia and assistência técnica routes",
      "Assembly, tools and time stated honestly",
      "Delivery expectations by region, not promises"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Architecture",
    "items": [
      "Móveis by room and size as families shop",
      "Eletro by capacity and household",
      "First-home sets: bed, mattress, wardrobe",
      "Retira em loja lines kept visible"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Continental Care",
    "items": [
      "Damage and returns traced by route and cause",
      "Tax and document changes applied promptly",
      "Slow lines repriced through the parcela",
      "Seasonal ranges ready for Mães and Black Friday"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Stock and dispatch accuracy across regions",
    "Frete and delivery exceptions chased daily",
    "Nota fiscal issued correctly, every order"
  ],
  [
    "Portuguese atendimento that respects the instalment relationship",
    "Damage, assembly and garantia cases tracked",
    "Returns handled without blaming the customer"
  ],
  [
    "Consumer Day, Mães and Black Friday calendars aligned",
    "Reporting by state, category and payment type",
    "Weekly fixes ranked by orders at risk"
  ]
];

const organicLists: string[][] = [
  [
    "Brazilian product terms, not translated catalogue jargon",
    "Category and filter attributes complete",
    "Parcela and frete legible wherever displayed"
  ],
  [
    "Mobile-first titles for phone-led shopping",
    "Ratings protected by honest medidas and voltagem",
    "Mães, winter and Black Friday terms in season"
  ],
  [
    "Sets and accessories surfaced with main products",
    "Regional availability kept truthful",
    "Dead lines tidied so trust is not wasted"
  ]
];

const paidLists: string[][] = [
  [
    "Offers built from the parcela and the Pix price separately",
    "Cupons and sponsored visibility where available, tested",
    "First-home and room bundles financed sensibly"
  ],
  [
    "Dia do Consumidor, Mães and Black Friday separated by intent",
    "Frete incentives where geography allows them",
    "Cartão sem juros moments planned, not assumed"
  ],
  [
    "Margin after tax, frete, damage and returns",
    "Spend weighed across Brazilian marketplaces",
    "Judged on kept orders by region"
  ]
];

const healthLists: string[][] = [
  [
    "Complaint themes read in Portuguese weekly",
    "Listing, tax and document flags cleared fast",
    "Delivery performance by state and carrier"
  ],
  [
    "Damage rate by route and product",
    "Garantia and assembly case ageing",
    "Stock age before Black Friday clears rivals"
  ],
  [
    "CNPJ, nota fiscal and ICMS obligations current",
    "Holiday, payday and freight calendar awareness",
    "Exceptions with owners and dates"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "title": "Audio & electronics range"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Furniture & living imagery"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red enamel pots on a gas hob in a bright kitchen",
    "title": "Kitchen & appliances"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers arranged on slatted wooden shelving",
    "title": "Electronics presentation"
  },
  {
    "img": "/images/fur-insight-retention.webp",
    "alt": "An orange sectional sofa in a living room with botanical wallpaper",
    "title": "Sofa & upholstery imagery"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "A case filled with cables and electronic accessories",
    "title": "Cables & accessories"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery driver unloading furniture from the back of a truck",
    "title": "Bulky-goods logistics"
  },
  {
    "img": "/images/elc-insight-conversion.webp",
    "alt": "Shelves of boxed smart plugs and bulbs in an electronics store",
    "title": "Smart-home range"
  }
];

const creativeLists: string[][] = [
  [
    "Furniture at scale in believable Brazilian homes",
    "Fabric, wood and finish close-ups",
    "Refrigerator and washer capacity with family loads",
    "Medidas and doorway diagrams"
  ],
  [
    "Assembly steps photographed honestly",
    "Voltagem and connection detail in Portuguese",
    "First-home room sets",
    "Mães and Natal campaign versions"
  ]
];

const journeyLabels = [
  "Browse the room",
  "Compare the parcela",
  "Check frete",
  "Delivered or collected"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "The Monthly Payment",
    "items": [
      "Parcela a family can sustain",
      "Pix price for cash buyers",
      "Bundles financed sensibly"
    ]
  },
  {
    "title": "The Home Fit",
    "items": [
      "Medidas, voltagem and material certain",
      "Assembly explained before purchase",
      "Reviews from households like theirs"
    ]
  },
  {
    "title": "The Arrival",
    "items": [
      "Frete and timing honest by state",
      "Packaging for Brazilian roads",
      "Retira em loja where it helps"
    ]
  },
  {
    "title": "The Relationship",
    "items": [
      "Carnê trust earned over months",
      "Garantia honoured locally",
      "Next room furnished in the same place"
    ]
  }
];

const campaignTimeline = [
  "CNPJ & tax",
  "Portuguese catalogue",
  "Freight proof",
  "Launch",
  "Mães / Black Friday",
  "Regional review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Brazil’s Retail Year",
    "items": [
      "Dia do Consumidor in March",
      "Dia das Mães home and eletro gifting",
      "Black Friday brasileira and Natal"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Payment Mechanics",
    "items": [
      "Parcela, Pix and cupom levers chosen deliberately",
      "Frete offers by region, not blanket promises",
      "Price integrity across Brazilian channels"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Peak Logistics",
    "items": [
      "Trucks and warehouses booked months ahead",
      "Regional stock beyond the Sudeste",
      "Portuguese atendimento staffed for delivery questions"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After November",
    "items": [
      "Kept orders once damage and returns settle",
      "Which parcelas families accepted",
      "State-by-state lessons for next year"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Parcela Test",
    "body": "Prices converted to monthly payments and Pix prices, judged by category."
  },
  {
    "num": "02",
    "title": "Tax & Setup",
    "body": "CNPJ, nota fiscal, ICMS and marketplace documents."
  },
  {
    "num": "03",
    "title": "Portuguese Build",
    "body": "Medidas, voltagem, garantia and creative line by line."
  },
  {
    "num": "04",
    "title": "Freight Proof",
    "body": "Packaging and delivery tested on real Brazilian routes."
  },
  {
    "num": "05",
    "title": "Seasonal Trading",
    "body": "Consumidor, Mães, Black Friday and Natal."
  },
  {
    "num": "06",
    "title": "Widen by Region",
    "body": "States added where frete and service can follow."
  }
];

const fitRows = [
  {
    "goal": "Enter the Casas Bahia marketplace",
    "fit": "Tax readiness, catalogue and freight proof."
  },
  {
    "goal": "Make parcelas sell",
    "fit": "Instalment, Pix and cupom engineering."
  },
  {
    "goal": "Cut furniture damage and returns",
    "fit": "Medidas, packaging and assembly clarity."
  },
  {
    "goal": "Reach Norte and Nordeste",
    "fit": "Regional stock and honest frete."
  },
  {
    "goal": "Win Black Friday brasileira",
    "fit": "Trucks, stock and offers planned months out."
  },
  {
    "goal": "Fix voltagem returns",
    "fit": "Electrical data verified per model and region."
  },
  {
    "goal": "Protect family trust",
    "fit": "Garantia, atendimento and nota fiscal discipline."
  },
  {
    "goal": "Balance Brazilian channels",
    "fit": "Casas Bahia, Ponto and rivals kept coherent."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Carnê Fluency",
    "body": "Monthly payments first, ticket prices second."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Continental Realism",
    "body": "Frete, voltage and service planned state by state."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Brazilian Portuguese Properly",
    "body": "Terms families use, not translations."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Tax Without Drama",
    "body": "CNPJ, nota fiscal and ICMS in the plan from day one."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Furniture and Eletro Craft",
    "body": "Medidas, assembly and damage taken seriously."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Payday and Peak Timing",
    "body": "Consumidor to Black Friday prepared early."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Kept-Order Reporting",
    "body": "Damage, frete and tax inside the result."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Respect for the Household",
    "body": "Instalment customers treated with dignity."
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
    "name": "Illustrative: furniture maker",
    "sub": "Casas Bahia — móveis scenario",
    "img": "/images/lon-case-kitchenary.webp",
    "alt": "A bright kitchen with red cookware on a gas hob",
    "gallery": "Medidas and first-home sets",
    "challenge": "Sofas and wardrobes without usable measurements, sold singly, damaged on long routes.",
    "services": "Portuguese catalogue, bundles and packaging.",
    "strategy": "Medidas diagrams, room sets priced by parcela and road-worthy packaging.",
    "result": "The intended direction: fewer fit returns and homes furnished room by room.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Fit returns"
      },
      {
        "value": "Larger",
        "label": "Room baskets"
      },
      {
        "value": "Lower",
        "label": "Damage"
      }
    ]
  },
  {
    "name": "Illustrative: appliance brand",
    "sub": "Casas Bahia — eletro scenario",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop",
    "gallery": "Voltagem and garantia fix",
    "challenge": "Refrigerators with ambiguous voltage and warranty routes absent in the Nordeste.",
    "services": "Technical data, service mapping and offers.",
    "strategy": "Voltagem explicit, assistência técnica stated, Pix and parcela offers separated.",
    "result": "The intended direction: appliances families can commit to confidently.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Voltage returns"
      },
      {
        "value": "Clearer",
        "label": "Garantia"
      },
      {
        "value": "Steadier",
        "label": "Kept orders"
      }
    ]
  },
  {
    "name": "Illustrative: phone accessories range",
    "sub": "Casas Bahia — mobile scenario",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Compatibility and Black Friday",
    "challenge": "Cases and chargers unattached to handsets, November stock improvised.",
    "services": "Catalogue structure, bundles and freight planning.",
    "strategy": "Model fitment, financed bundles and freight booked months ahead.",
    "result": "The intended direction: accessories riding handset demand through Black Friday.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Attachment"
      },
      {
        "value": "Earlier",
        "label": "Freight"
      },
      {
        "value": "Fewer",
        "label": "Wrong-fit returns"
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
    <div className="cbh-card-head">
      <span className="cbh-tile cbh-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="cbh-list-card">
      <div className="cbh-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function CasasBahiaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero cbh-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Casas Bahia Seller Management</Pill>
              <h1>Casas Bahia Seller Management for Brands Selling in Brazil</h1>
              <p className="lead">Casas Bahia, founded by Samuel Klein and now the flagship of Grupo Casas Bahia alongside Ponto, taught generations of Brazilian families to furnish a home on the carnê — the instalment booklet — long before Pix existed. Today the same customer compares the parcela on a phone, pays by Pix when there is a discount, checks frete to the Nordeste and collects in store when delivery is slow. To sell on Casas Bahia is to sell móveis, eletrodomésticos and phones to households budgeting month by month. We manage brands with that maths in front of us.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row cbh-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Casas Bahia audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="cbh-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-ind-home.webp"
                  alt="A modern living room furnished around a large window"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="cbh-hero-stats">
                {heroStats.map((s) => (
                  <div className="cbh-hero-stat" key={s.label}>
                    <span className="cbh-hero-stat-icon">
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
      <section className="section cbh-page">
        <div className="container">
          <div className="cbh-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Casas Bahia customers buy furniture on the carnê</h2>
            <p className="lead">A sofa or refrigerator here is a family commitment, often paid over many months. Vague dimensions, surprise frete or a missing nota fiscal destroy trust faster than a rival’s discount.</p>
          </div>
          <div className="cbh-prob-grid">
            {problems.map((pr) => (
              <article className="cbh-prob-card" key={pr.title}>
                <span className="cbh-tile cbh-tile-orange cbh-tile-lg">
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
      <section className="section section-soft cbh-page">
        <div className="container">
          <div className="cbh-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Marketplace services for Grupo Casas Bahia</h2>
            <p className="lead">Marketplace onboarding, Portuguese catalogue, instalment-aware pricing, regional logistics and Brazil’s promotional calendar, in that order.</p>
          </div>
          <div className="cbh-services-grid">
            {services.map((sv) => (
              <article className="cbh-service-card" key={sv.num}>
                <p className="cbh-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="cbh-closing">Casas Bahia is one leg of a Brazilian mix — see <Link href="/platforms/">all platforms we support</Link> for the rest.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft cbh-page">
        <div className="container">
          <div className="cbh-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Operating a Casas Bahia seller account</h2>
            <p className="lead">Brazil is a continent with tax rules. Dispatch, frete by region, nota fiscal, returns and Portuguese atendimento are the daily work.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="cbh-closing">The backbone is our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to Brazilian tax and freight.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section cbh-page">
        <div className="container">
          <div className="cbh-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Portuguese listings for móveis, eletro and phones</h2>
            <p className="lead">Medidas, material, voltagem, garantia and assembly — in Brazilian Portuguese, with 127V and 220V never left ambiguous.</p>
          </div>
          <div className="cbh-ops-grid">
            {catalogCards.map((c) => (
              <article className="cbh-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cbh-closing">A refrigerator listing without voltagem or medidas is a return travelling across a continent.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft cbh-page">
        <div className="container">
          <div className="cbh-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Discovery on Casas Bahia: categories, frete, parcelas</h2>
            <p className="lead">Shoppers filter by category, parcela, frete and delivery time as much as they search. Complete attributes and honest logistics are visibility.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="cbh-closing">Casas Bahia filters and Google Brasil reward different work; our web method is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  cbh-page">
        <div className="container">
          <div className="cbh-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Carnê, Pix, cartão and promotional maths</h2>
            <p className="lead">Carnê and crediário habits, cartão parcelado sem juros, Pix discounts and cupons all coexist. Promotion means choosing which lever moves the monthly payment.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="cbh-closing">Cupons and Black Friday media need discipline — see <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft cbh-page">
        <div className="container">
          <div className="cbh-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Photography for Brazilian homes and real rooms</h2>
            <p className="lead">Real Brazilian rooms, true scale, fabric and finish close up. A family paying monthly wants certainty, not showroom fantasy.</p>
          </div>
          <div className="cbh-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="cbh-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="cbh-bullets-card">
            <div className="cbh-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="cbh-closing">Room sets and Portuguese graphics come from our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> team.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section cbh-page cbh-navy">
        <div className="container">
          <div className="cbh-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Converting shoppers who compare the parcela</h2>
            <p className="lead">The decisive questions are the parcela, the frete, whether it fits the home and whether the garantia is real. We answer all four on the page.</p>
          </div>
          <div className="cbh-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="cbh-journey-item">
                <h4 className="cbh-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cbh-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cbh-conv-grid">
            {conversionCards.map((c) => (
              <article className="cbh-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list cbh-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="cbh-closing cbh-closing-navy">A Pix discount and a longer parcela persuade different households. Know which customer you are talking to.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  cbh-page">
        <div className="container">
          <div className="cbh-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Frete, nota fiscal and seller health in Brazil</h2>
            <p className="lead">Delivery performance by region, damage, nota fiscal accuracy and complaint themes are monitored because marketplaces and customers both remember.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section cbh-page">
        <div className="container">
          <div className="cbh-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Dia do Consumidor to Black Friday brasileira</h2>
            <p className="lead">Dia do Consumidor in March, Dia das Mães, winter home lines, Black Friday brasileira in November and Natal. Freight capacity decides who wins.</p>
          </div>
          <div className="cbh-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="cbh-timeline-item">
                <h4 className="cbh-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cbh-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cbh-ops-grid">
            {campaignCards.map((c) => (
              <article className="cbh-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cbh-closing">Black Friday freight in Brazil is booked months ahead, or it is apologised for in November.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft cbh-page">
        <div className="container">
          <div className="cbh-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>From CNPJ to first Casas Bahia order</h2>
            <p className="lead">CNPJ and tax readiness first, catalogue second, campaigns third. Six stages for Brazilian reality.</p>
          </div>
          <div className="cbh-steps-grid">
            {steps.map((st) => (
              <article className="cbh-step-card" key={st.num}>
                <p className="cbh-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="cbh-closing">Tax, frete and honest medidas first; promotion once the order can actually arrive.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section cbh-page">
        <div className="container">
          <div className="cbh-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Casas Bahia help by commercial goal</h2>
            <p className="lead">Entry, frete rescue, regional growth or Black Friday — the goal shapes the work.</p>
          </div>
          <div className="cbh-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`cbh-compare-row${i % 2 === 1 ? " cbh-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft cbh-page">
        <div className="container">
          <div className="cbh-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Mass-market Brazil, managed without illusions</h2>
            <p className="lead">We do not run Casas Bahia like a premium boutique or a São Paulo-only store. It is mass-market Brazil, region by region.</p>
          </div>
          <div className="cbh-why-grid">
            {whyUs.map((w) => (
              <article className="cbh-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section cbh-page">
        <div className="container">
          <div className="cbh-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Casas Bahia scenarios, clearly illustrative</h2>
            <p className="lead">Illustrative scenarios only: typical Casas Bahia situations and the work they need. No invented clients, no precise statistics.</p>
          </div>
          <div className="cbh-case-grid">
            {cases.map((c) => (
              <article className="cbh-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="cbh-case-sub">{c.sub}</p>
                <Image className="cbh-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="cbh-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="cbh-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="cbh-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="cbh-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="cbh-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="cbh-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="cbh-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row cbh-case-btns">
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
      <section className="section cbh-page">
        <div className="container">
          <div className="cbh-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Casas Bahia seller questions, answered straight</h2>
            <p className="lead">CNPJ, fees, carnê and frete raise the questions below. General matters are on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section cbh-page final-cta-blue cbh-cta">
        <div className="container">
          <h2>Reach the households Casas Bahia has served for decades</h2>
          <p className="lead">To sell on Casas Bahia, send your range, Brazilian prices and where your stock sits. We will test the parcela, the frete map and the tax paperwork before onboarding.</p>
          <div className="btn-row cbh-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Casas Bahia audit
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
