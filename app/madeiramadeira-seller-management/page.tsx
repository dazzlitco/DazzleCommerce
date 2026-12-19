import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "MadeiraMadeira Seller Management | Brazil Home Agency",
  description: "MadeiraMadeira seller management: CNPJ onboarding, cubic freight, assembly clarity and damage control. See which states your furniture profits in.",
  alternates: { canonical: "https://dazzlecommerce.com/madeiramadeira-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/madeiramadeira-seller-management/",
    siteName: "Dazzle Commerce",
    title: "MadeiraMadeira Seller Management | Brazil Home Agency",
    description: "MadeiraMadeira seller management: CNPJ onboarding, cubic freight, assembly clarity and damage control. See which states your furniture profits in.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MadeiraMadeira Seller Management | Brazil Home Agency",
    description: "MadeiraMadeira seller management: CNPJ onboarding, cubic freight, assembly clarity and damage control. See which states your furniture profits in.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on MadeiraMadeira?",
    "a": "Register your Brazilian company, pass category and document review, integrate catalogue, stock and nota fiscal, then prove you can deliver bulky goods at the promised prazo. How to sell on MadeiraMadeira profitably is freight, assembly clarity and damage control."
  },
  {
    "q": "What are MadeiraMadeira seller fees?",
    "a": "MadeiraMadeira seller fees are generally category-based commission with possible campaign and logistics-related costs under your contract. Check the current rate card, then add cubic freight, avaria, returns of wardrobes and instalment costs — that total is the real fee."
  },
  {
    "q": "Who can sell on MadeiraMadeira — what is the eligibility?",
    "a": "Brazilian businesses with CNPJ, tax regularity, nota fiscal issuance and home, furniture, decor or renovation ranges the marketplace approves. Individuals and sellers who cannot handle bulky delivery and consumer-law returns are not eligible in practice."
  },
  {
    "q": "Who delivers a wardrobe to Recife?",
    "a": "You, your carrier, or marketplace logistics options where your programme offers them. Cubic weight, remote CEPs and delivery attempts decide profit, so freight tables are built state by state, never as a national guess."
  },
  {
    "q": "Is assembly included?",
    "a": "Only if you say so, clearly, in Portuguese, on the product page. Montagem expectations cause more one-star reviews than wood quality; we state tools, time, service availability and cost before checkout."
  },
  {
    "q": "MadeiraMadeira, Mobly, Tok&Stok or Mercado Livre?",
    "a": "MadeiraMadeira is the home specialist with deep furniture intent; Mobly and Tok&Stok are retail-led; Mercado Livre is generalist volume. Considered furniture deserves the specialist; small decor can travel anywhere."
  },
  {
    "q": "What about ICMS, nota fiscal and returns law?",
    "a": "Interstate furniture brings ICMS and transport documents your contador must configure, and Brazilian consumer law gives distance buyers return rights. A returned sofa is a logistics budget, not a surprise."
  },
  {
    "q": "When does home sell in Brazil?",
    "a": "January moves, Dia das Mães, winter comfort, Black Friday and Christmas, with production and carrier capacity booked months ahead because factories cannot improvise November."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-couch",
    "value": "Home-first",
    "label": "Furniture shoppers"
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
    "icon": "fa-solid fa-truck-ramp-box",
    "value": "Bulky-ready",
    "label": "Freight planned first"
  }
];

const heroChecks = [
  "Honest model first: local entity, CNPJ, nota fiscal, tax advice and Brazilian stock are foundations — bulky furniture does not work as a cross-border afterthought",
  "Portuguese listings with exact dimensions, materials, finish, assembly and what is and is not included, room by room",
  "Freight, damage, returns and instalment economics modelled by region before a national price is promised"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No Brazilian foundation",
    "body": "Range planned before CNPJ, nota fiscal, tax and local stock exist."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Dimensions in the wrong units",
    "body": "Inches, vague sizes or no packed dimensions on room-defining furniture."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Assembly ambiguity",
    "body": "Customers discovering at delivery that assembly was never included."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Materials overstated",
    "body": "Finish and board descriptions that photographs and reviews then contradict."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "National freight fantasy",
    "body": "One delivery promise from São Paulo to Manaus, priced for neither."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Packaging underbuilt",
    "body": "Corners, panels and mirrors travelling thousands of kilometres in parcel-grade boxes."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Damage equals full return",
    "body": "No spare parts or panel replacement, so small faults reverse whole orders."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Colour disappointment",
    "body": "Studio lighting that makes finishes unrecognisable in a Brazilian living room."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Instalment economics ignored",
    "body": "Ticket price set without parcelamento, Pix and campaign mechanics."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Black Friday stock gamble",
    "body": "Hero pieces discounted deeply with no production or freight capacity behind them."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Room logic missing",
    "body": "Sofas, racks and tables listed alone instead of as a room a household can finish."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Slow Portuguese support",
    "body": "Delivery and assembly questions answered after the customer has already complained."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "MadeiraMadeira Onboarding",
    "body": "CNPJ, category approval, ERP, nota fiscal and freight tables ready before listings.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Portuguese Furniture Catalogue",
    "body": "Dimensions, materials, finish, weight and montagem stated like a tape measure, not a brochure."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Home Search Visibility",
    "body": "Ambiente, material, cor and size filters completed for shoppers furnishing a real room.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Campaigns With Capacity",
    "body": "Black Friday and Dia das Mães entered only where factory and carriers can deliver.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Production Calendar",
    "body": "Moves, winter and November demand mapped to factory lead times."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Room-Scale Imagery",
    "body": "Furniture in rooms, with people, doors and measurements for scale.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Damage and Return Reduction",
    "body": "Packaging, assembly clarity and expectation-setting per SKU.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Margin by Cubic Metre",
    "body": "Commission, frete, avaria and returns reported by state and product.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Room Fit",
    "items": [
      "Sala, quarto, cozinha and home office gaps",
      "Price bands Brazilian families finance in parcelas",
      "Finishes and sizes that turn by region"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Truth",
    "items": [
      "Height, width, depth and packaged dimensions",
      "MDF, MDP, solid wood and fabric named honestly",
      "Weight, boxes and lift requirements",
      "Montagem: included, optional or yours"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Range Shape",
    "items": [
      "Hero wardrobes and sofas deep, decor broad",
      "Modular pieces explained as systems",
      "Colourways disciplined by factory reality",
      "Discontinued lines removed before campaigns"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "In-Season Care",
    "items": [
      "Avaria and return reasons by SKU",
      "Prazo accuracy watched by state",
      "Reviews answered and pages corrected",
      "Stock between factory, ERP and marketplace reconciled"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Orders, nota fiscal and collection windows daily",
    "Carrier pickups and bulky SLAs tracked",
    "Prazo by CEP honest for North and Northeast"
  ],
  [
    "Damage claims photographed and resolved fast",
    "Assembly questions answered in Portuguese",
    "Delivery attempts and remote areas managed"
  ],
  [
    "Price, Pix and parcelas files checked",
    "Seller metrics reviewed before penalties",
    "Weekly ledger by ambiente, state and cubic metre"
  ]
];

const organicLists: string[][] = [
  [
    "Portuguese room words shoppers type: guarda-roupa, rack, escrivaninha",
    "Ambiente, material and colour filters complete",
    "Dimensions in titles where they decide"
  ],
  [
    "Reviews and customer photos encouraged",
    "Season words for mudança and inverno",
    "Rival prazos watched, not just prices"
  ],
  [
    "Guides on measuring and assembly",
    "Modular compatibility explained",
    "No renders passed off as photographs"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign slots behind factory capacity only",
    "Sponsored visibility where eligible, by ambiente",
    "Black Friday freight pre-booked, not hoped for"
  ],
  [
    "Dia das Mães and January moves timed",
    "Parcelas presented as the real price",
    "Room bundles over single-item coupons"
  ],
  [
    "Commission, cubic frete and avaria in margin",
    "Spend compared with Mobly and Mercado Livre",
    "Judged on delivered, undamaged, kept orders"
  ]
];

const healthLists: string[][] = [
  [
    "Delivery SLA and avaria by carrier lane",
    "Returns by expectation, damage or delay",
    "Assembly complaints traced to page copy"
  ],
  [
    "Nota fiscal and transport documents exact",
    "Stock-outs on campaign heroes prevented",
    "Ratings answered in Portuguese, with fixes"
  ],
  [
    "ICMS configured with your contador",
    "Warranty and spare-parts routines ready",
    "Penalty risks raised early"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "Bright minimalist living space with curved white seating",
    "title": "Living-room settings"
  },
  {
    "img": "/images/fur-acquisition.webp",
    "alt": "Moody living room with sofas, timber and stone finishes",
    "title": "Premium finish imagery"
  },
  {
    "img": "/images/fur-insight-retention.webp",
    "alt": "Living room with an orange sofa and tropical wall panels",
    "title": "Colour in real rooms"
  },
  {
    "img": "/images/fur-insight-seo.webp",
    "alt": "Large lounge with sofas and sunset windows",
    "title": "Scale & room context"
  },
  {
    "img": "/images/fur-acquisition-2.webp",
    "alt": "Material swatches in stone, fabric, mesh and board",
    "title": "Materials & finishes"
  },
  {
    "img": "/images/fur-insight-conversion.webp",
    "alt": "Colourful upholstery fabric swatches fanned out",
    "title": "Upholstery accuracy"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "Boxed furniture being unloaded from a delivery truck",
    "title": "Bulky delivery clarity"
  },
  {
    "img": "/images/aus-ind-home.webp",
    "alt": "Sunlit living room with a grey sofa and garden windows",
    "title": "Everyday home settings"
  }
];

const creativeLists: string[][] = [
  [
    "Furniture in a real room, human scale",
    "Dimensions drawn on the product",
    "Wood grain, fabric and hardware close",
    "Doors, drawers and mechanisms open"
  ],
  [
    "Packaging and box count shown",
    "Assembly steps in pictures",
    "Colour true in daylight",
    "No render hiding a cheaper finish"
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
    "title": "Fits the Room",
    "items": [
      "Measurements and door access",
      "Modular options explained",
      "Finish shown in daylight"
    ]
  },
  {
    "title": "Fits the Budget",
    "items": [
      "Parcelas and Pix clear",
      "Frete by CEP up front",
      "Room bundles that save freight"
    ]
  },
  {
    "title": "Arrives Intact",
    "items": [
      "Packaging worthy of the road",
      "Prazo Brazil can keep",
      "Damage process stated plainly"
    ]
  },
  {
    "title": "Gets Assembled",
    "items": [
      "Montagem terms unambiguous",
      "Tools and time listed",
      "Spare parts without a fight"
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
    "title": "Home Year",
    "items": [
      "January moves, Dia das Mães, winter, Black Friday",
      "Factory slots booked seasons ahead",
      "Carrier capacity before campaign slots"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Capacity Mechanics",
    "items": [
      "Heroes deep, long tail honest on prazo",
      "Production triggers by ambiente",
      "End-of-line cleared locally where freight kills"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Traffic",
    "items": [
      "Specialist campaigns with stock behind them",
      "Room content in Portuguese",
      "Price parity defended across channels"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Delivered margin after avaria and returns",
      "States that lost money, named",
      "Next range and freight tables rebuilt"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Eligibility and Freight Audit",
    "body": "CNPJ, factory, carriers and cubic maths before SKUs."
  },
  {
    "num": "02",
    "title": "Margin by State",
    "body": "Commission, frete, damage and returns by CEP band."
  },
  {
    "num": "03",
    "title": "Range and Production Plan",
    "body": "Ambientes, heroes and lead times for two seasons."
  },
  {
    "num": "04",
    "title": "Catalogue Build",
    "body": "Measurements, montagem and room imagery in Portuguese."
  },
  {
    "num": "05",
    "title": "Trade With Capacity",
    "body": "Campaigns only where delivery promises survive."
  },
  {
    "num": "06",
    "title": "Fix the Damage",
    "body": "Packaging, pages and lanes rewritten from claims."
  }
];

const fitRows = [
  {
    "goal": "Launch bulky goods properly",
    "fit": "Freight tables and nota fiscal before listings."
  },
  {
    "goal": "Stop assembly complaints",
    "fit": "Montagem terms on every page, unambiguously."
  },
  {
    "goal": "Sell beyond the Southeast",
    "fit": "Prazo and cubic margin honest by state."
  },
  {
    "goal": "Win Black Friday without avaria",
    "fit": "Factory, packaging and carriers booked early."
  },
  {
    "goal": "Reduce wardrobe returns",
    "fit": "Dimensions, lift and expectation-setting first."
  },
  {
    "goal": "Finance-friendly pricing",
    "fit": "Parcelas and Pix presented as Brazilians buy."
  },
  {
    "goal": "Know margin per cubic metre",
    "fit": "Commission, frete and damage in one ledger."
  },
  {
    "goal": "Choose specialist or generalist",
    "fit": "MadeiraMadeira, Mobly or Mercado Livre by range."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Bulky Realism",
    "body": "A wardrobe is a logistics project with a price tag."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Cubic Maths",
    "body": "Freight by volume and state, never national averages."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Montagem Honesty",
    "body": "Assembly stated before checkout, not in reviews."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Factory Calendar",
    "body": "November capacity booked in winter."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Damage as Data",
    "body": "Avaria traced to packaging, lane or page."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Portuguese Measurements",
    "body": "Written for a family with a tape measure."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Consumer Law Ready",
    "body": "Returns budgeted, not resented."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Channel Honesty",
    "body": "Small decor sent where it travels cheapest."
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
    "name": "Wardrobe and bedroom maker",
    "sub": "MadeiraMadeira Marketplace — bedroom",
    "img": "/images/aus-ind-electronics.webp",
    "alt": "Timber shelving with neatly arranged home products",
    "gallery": "Dimensions and assembly rebuild",
    "challenge": "Good furniture returned over size, finish and assembly expectations the listings never set.",
    "services": "Portuguese catalogue, imagery and operations.",
    "strategy": "Centimetre dimension graphics, materials honesty, assembly scope and packed-size detail on every piece.",
    "result": "Fewer expectation returns and calmer reviews.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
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
    "name": "Sofa and living-room brand",
    "sub": "MadeiraMadeira Marketplace — living room",
    "img": "/images/mel-delivery-promise.webp",
    "alt": "A courier loading stacked cartons into a delivery van",
    "gallery": "Freight-zone margin reset",
    "challenge": "National delivery pricing that lost money far from the factory and hid it in volume.",
    "services": "Pricing, logistics and promotions.",
    "strategy": "Regional freight model, packaging upgrade, damage triage with spare parts and campaign depth by zone.",
    "result": "Profitable distant orders instead of impressive losses.",
    "metrics": [
      {
        "value": "Healthier",
        "label": "Net margin"
      },
      {
        "value": "Fewer",
        "label": "Damage returns"
      },
      {
        "value": "Clearer",
        "label": "Lead times"
      }
    ]
  },
  {
    "name": "Home office and décor seller",
    "sub": "MadeiraMadeira Marketplace — office & décor",
    "img": "/images/fsh-acquisition.webp",
    "alt": "A creator filming home content in a bright living room",
    "gallery": "Room-based merchandising",
    "challenge": "Desks, chairs and décor listed as isolated SKUs with no finished-room story.",
    "services": "Creative, merchandising and campaigns.",
    "strategy": "Room bundles, matching-piece recommendations and Black Friday stock planned by size and finish.",
    "result": "Larger baskets and steadier sales outside campaign peaks.",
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
        "label": "Repeat rooms"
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
    <div className="mad-card-head">
      <span className="mad-tile mad-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mad-list-card">
      <div className="mad-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MadeiraMadeiraSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mad-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">MadeiraMadeira Marketplace Seller Management</Pill>
              <h1>MadeiraMadeira Seller Management for Home and Furniture Brands in Brazil</h1>
              <p className="lead">MadeiraMadeira is one of Brazil's best-known online destinations for home and furniture — sofas, wardrobes, beds, kitchens, office, décor and appliances bought room by room, often in instalments. The catalogue is only half the job: a Brazilian entity and CNPJ, nota fiscal and ICMS-aware pricing, Portuguese dimensions and materials, assembly expectations, and bulky freight across Brazil decide whether an order is profit or a complaint. We run MadeiraMadeira as a furniture operation first and a marketplace listing second.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mad-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a MadeiraMadeira audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mad-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-hero.webp"
                  alt="Calm living room with a light sofa, shelving and large garden windows"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mad-hero-stats">
                {heroStats.map((s) => (
                  <div className="mad-hero-stat" key={s.label}>
                    <span className="mad-hero-stat-icon">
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
      <section className="section mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>MadeiraMadeira Marketplace seller challenges we solve</h2>
            <p className="lead">Furniture sellers lose money after the sale: cubic freight to the Northeast, a wardrobe that fits no lift, montagem assumed included, and avaria on a road nobody priced.</p>
          </div>
          <div className="mad-prob-grid">
            {problems.map((pr) => (
              <article className="mad-prob-card" key={pr.title}>
                <span className="mad-tile mad-tile-orange mad-tile-lg">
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
      <section className="section section-soft mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our MadeiraMadeira Marketplace services</h2>
            <p className="lead">Eight jobs from CNPJ onboarding to damage reduction — the bulky-goods operation end to end.</p>
          </div>
          <div className="mad-services-grid">
            {services.map((sv) => (
              <article className="mad-service-card" key={sv.num}>
                <p className="mad-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mad-closing">Selling elsewhere in Brazil too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">Collections, carrier SLAs, damage claims and assembly questions, run daily in Portuguese.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mad-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to MadeiraMadeira Marketplace.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>How to sell on MadeiraMadeira, run daily</h2>
            <p className="lead">How to sell on MadeiraMadeira starts with measurements. MadeiraMadeira seller fees are visible; a returned sofa is the hidden commission.</p>
          </div>
          <div className="mad-ops-grid">
            {catalogCards.map((c) => (
              <article className="mad-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mad-closing">If reviews mention assembly, the product page failed first. We rewrite the page before blaming the customer.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>MadeiraMadeira search &amp; organic visibility</h2>
            <p className="lead">Shoppers filter by ambiente, material, colour and size, then check prazo. Complete data and honest delivery rank together.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mad-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>MadeiraMadeira advertising &amp; paid growth</h2>
            <p className="lead">Campaign visibility without factory and carrier capacity manufactures late orders. We buy slots behind stock only.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mad-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>MadeiraMadeira seller fees, campaigns and capacity</h2>
            <p className="lead">Eight image types for furniture bought with a tape measure. Illustrative pool photography below; your pieces are shot in rooms.</p>
          </div>
          <div className="mad-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mad-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mad-bullets-card">
            <div className="mad-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mad-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mad-page mad-navy">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">Checkout is theirs. Yours is fit, freight, assembly and a sofa arriving undamaged in Recife.</p>
          </div>
          <div className="mad-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mad-journey-item">
                <h4 className="mad-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mad-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mad-conv-grid">
            {conversionCards.map((c) => (
              <article className="mad-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mad-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mad-closing mad-closing-navy">Parcelas sell furniture in Brazil, but trust closes it. Measurements beat another discount.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">Avaria, SLA, returns and ratings — monitored lane by lane.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">January moves, Dia das Mães, winter and Black Friday, with factories booked seasons ahead.</p>
          </div>
          <div className="mad-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mad-timeline-item">
                <h4 className="mad-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mad-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mad-ops-grid">
            {campaignCards.map((c) => (
              <article className="mad-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mad-closing">November furniture is produced in winter or apologised for in December.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our MadeiraMadeira Marketplace growth process</h2>
            <p className="lead">Six stages, freight audit before catalogue volume.</p>
          </div>
          <div className="mad-steps-grid">
            {steps.map((st) => (
              <article className="mad-step-card" key={st.num}>
                <p className="mad-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mad-closing">Promoting a wardrobe you cannot deliver to Belém is paid disappointment.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>MadeiraMadeira Marketplace services by business goal</h2>
            <p className="lead">Launch, damage, assembly or Black Friday capacity — name the job.</p>
          </div>
          <div className="mad-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mad-compare-row${i % 2 === 1 ? " mad-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for MadeiraMadeira Marketplace</h2>
            <p className="lead">Ask us which states we would not ship your sofa to. The map is the strategy.</p>
          </div>
          <div className="mad-why-grid">
            {whyUs.map((w) => (
              <article className="mad-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>MadeiraMadeira Marketplace results &amp; case studies</h2>
            <p className="lead">Three illustrative patterns from Brazilian furniture, decor and renovation — directional only, never guaranteed results. Full write-ups on the case studies page.</p>
          </div>
          <div className="mad-case-grid">
            {cases.map((c) => (
              <article className="mad-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mad-case-sub">{c.sub}</p>
                <Image className="mad-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mad-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mad-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mad-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mad-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mad-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mad-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mad-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mad-case-btns">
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
      <section className="section mad-page">
        <div className="container">
          <div className="mad-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>MadeiraMadeira Marketplace FAQs</h2>
            <p className="lead">CNPJ, commission, montagem and ICMS, answered. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mad-page final-cta-blue mad-cta">
        <div className="container">
          <h2>Find out what your brand could do on MadeiraMadeira Marketplace</h2>
          <p className="lead">Book a MadeiraMadeira audit. We will model cubic freight and damage by state, check catalogue measurements and assembly terms, and tell you what to sell nationally, regionally or not at all — whether or not you hire us.</p>
          <div className="btn-row mad-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a MadeiraMadeira audit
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
