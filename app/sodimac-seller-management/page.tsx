import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Sodimac Seller Management | Chile & LatAm DIY Growth",
  description: "Sell tools, materials and hogar through Sodimac in Chile and LatAm. Get a curated-route, bulky-freight and maestro-ready audit first.",
  alternates: { canonical: "https://dazzlecommerce.com/sodimac-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/sodimac-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Sodimac Seller Management | Chile & LatAm DIY Growth",
    description: "Sell tools, materials and hogar through Sodimac in Chile and LatAm. Get a curated-route, bulky-freight and maestro-ready audit first.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sodimac Seller Management | Chile & LatAm DIY Growth",
    description: "Sell tools, materials and hogar through Sodimac in Chile and LatAm. Get a curated-route, bulky-freight and maestro-ready audit first.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Sodimac — supplier, marketplace or neither?",
    "a": "Start by establishing the realistic door: supplying Sodimac's own range, selling through a third-party marketplace route where your category and country offer one, or building local presence first. Then prepare an aisle-fit case, local company and tax documents, fichas técnicas and a despacho model that survives pallets. We build that file and run the range if accepted; Sodimac decides, and anyone guaranteeing a listing is selling fiction."
  },
  {
    "q": "Who is eligible to sell on Sodimac?",
    "a": "Businesses that can invoice locally — RUT and SII in Chile, RUC and SUNAT in Peru, NIT and DIAN in Colombia — hold or access local stock, meet safety and labelling rules, serve customers and maestros in Spanish and deliver bulky goods reliably. Category fit is judged against construcción, herramientas, baño y cocina, pisos, pintura, jardín and hogar. Foreign brands usually need a local entity, importer or distributor first."
  },
  {
    "q": "What are Sodimac seller fees?",
    "a": "There is no honest single number. Sodimac seller fees and supplier terms vary by country, category and route — commission or wholesale margin, campaign contributions, logistics and returns responsibilities all differ. Once terms are on the table we model each SKU after pallet freight, despacho, daños, devoluciones and Cyber discounting, because a tineta and a mueble do not share economics."
  },
  {
    "q": "How does Sodimac despacho a obra change the operation?",
    "a": "Maestros and contratistas need materials at a site, on a date, sometimes with restricted access — not a parcel left at a door. Appointment windows, truck size, unloading, damage inspection and regional distances must be priced and stated in the ficha. Under-promising a window you then beat protects reputation far better than capital-city speed promised to regiones."
  },
  {
    "q": "What must a Sodimac ficha técnica contain?",
    "a": "Medidas reales and packaged dimensions, rendimiento or coverage, materials, compatibilidad — baterías, diámetros, roscas — carga, garantía, what is included and what the job still needs, plus safety and installation guidance in local trade Spanish. If a maestro cannot quote from it, it is not finished."
  },
  {
    "q": "Is Sodimac Peru or Colombia just Chile translated?",
    "a": "No. Terms for materials, climates, housing, currencies, tax systems and competitors differ — gasfitería is Chilean, Lima has no Chilean invierno, and Bogotá sits at altitude with its own seasons. Catalogues, pricing, stock and service are built per country; lessons transfer, feeds do not."
  },
  {
    "q": "Which categories suit Sodimac best?",
    "a": "Ranges that complete a project its aisles already serve: herramientas and battery platforms, cerámica and pisos, baño y gasfitería, pintura, calefacción and aislación, jardín y terraza, muebles and organización. Undifferentiated small merchandise usually belongs on an open marketplace, and we will say so."
  },
  {
    "q": "Who owns our Sodimac account and catalogue?",
    "a": "You do — accounts, fichas técnicas, imagery, registrations and trading history in each country. We work with granted access, document pricing and temporada decisions, and hand it all back cleanly if you build a team in Santiago, Lima or Bogotá."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Aisle-by-aisle access"
  },
  {
    "icon": "fa-solid fa-screwdriver-wrench",
    "value": "Maestro-ready",
    "label": "Fichas técnicas"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Truck-priced",
    "label": "Bulky freight modelled"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Temporada-led",
    "label": "Lluvias to terraza"
  }
];

const heroChecks = [
  "Curated supplier and marketplace routes: we build the aisle case and fichas, Sodimac decides — acceptance is never guaranteed",
  "Trade Spanish per country — gasfitería in Chile, local terms in Peru and Colombia — with rendimiento and medidas complete",
  "Margin modelled with pallet freight, despacho a obra, daños and devoluciones inside it, before stock is committed"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "A catalogue instead of an aisle case",
    "body": "Every SKU sent to a curated retailer with no argument about which project or price tier you fill."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "No local invoicing",
    "body": "RUT, RUC or NIT and importer arrangements unresolved while merchandising is already being promised."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Neutral Spanish, trade shoppers",
    "body": "Fichas that never say gasfitería, tineta or fragüe in Chile — and miss Peruvian and Colombian terms too."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Rendimiento missing",
    "body": "Pintura, adhesivo and cerámica listed without coverage, so maestros cannot quote the job."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pallets priced as parcels",
    "body": "Pallets, muebles and despacho a obra discovered after launch, turning Cyber into a loss."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Capital promises, obra reality",
    "body": "Delivery windows that fail in Antofagasta, Temuco, Arequipa or Medellín."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Temporada entered late",
    "body": "Calefacción listed after the first cold snap, terraza after the 18 de septiembre."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Daños and devoluciones unpriced",
    "body": "Chipped cerámica, wrong medidas and changed plans never built into the price."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Preguntas answered by non-tradespeople",
    "body": "A maestro mid-faena needs a diámetro answer today, not a script on Monday."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "The one batería, out of stock",
    "body": "The one batería, fitting or tineta everyone needs out of stock while slow variants fill space."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "One feed, three countries",
    "body": "Chilean invierno and pesos copied into Peru and Colombia without a thought."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "The SKU sold without the faena",
    "body": "Cerámica without adhesivo, taladro without baterías, pintura without rodillos."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Sodimac Account Management",
    "body": "Aisle case, category approach and weekly trading once Sodimac says yes.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Fichas Técnicas & Catalogue",
    "body": "Medidas, rendimiento, compatibilidad and garantías written for maestros and families."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Sodimac Search & Filters",
    "body": "Trade Spanish per country, attribute completeness and aisle-correct placement.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Cyber & Temporada Media",
    "body": "Event and sponsored visibility where eligible, only where freight-inclusive margin survives.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Lluvias-to-Terraza Planning",
    "body": "Invierno, Fiestas Patrias, summer and Cyber stocked ahead of weather and paydays."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "True-Scale Project Creative",
    "body": "True-scale rooms, measurement diagrams and rendimiento graphics that prevent returns.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Faena Completa Merchandising",
    "body": "Adhesivo with cerámica, baterías with taladros, primer with pintura — baskets built around jobs.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Peru & Colombia Analytics",
    "body": "Sell-through by SKU and temporada, then Peru or Colombia when Chile has earned it.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Aisle homework",
    "items": [
      "Sodimac assortment, price tiers and gaps mapped by category",
      "Trade vocabulary gathered per country, not translated",
      "Safety, labelling, voltaje and garantía needs listed"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "La ficha técnica",
    "items": [
      "Brand, product and deciding medida in the title",
      "Rendimiento, carga, diámetros, roscas and batería compatibilidad",
      "Installation, safety and care in local Spanish",
      "What is included, and what the faena still needs"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Range architecture",
    "items": [
      "Variants by medida, finish and capacity as filters work",
      "Category placement mirroring the Sodimac aisle",
      "Core construcción lines separated from temporada heroes",
      "Consumables and repuestos linked to parent products"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Keeping it true",
    "items": [
      "Sell-through and daño rate reviewed by SKU",
      "Devolución reasons fed back into diagrams and fichas",
      "Document and registration expiry tracked",
      "Temporada refresh before invierno and terraza"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Category liaison, range reviews and brand presentation",
    "Fichas, prices and documents kept current per country",
    "Price checks against Easy, Construmart and local rivals"
  ],
  [
    "Maestro and family preguntas answered at job speed",
    "Pallet, despacho a obra and daño performance tracked",
    "Devoluciones root-caused by SKU and carrier"
  ],
  [
    "Cyber and temporada deadlines owned",
    "Reporting on sell-through, freight and net contribution",
    "Weekly fixes queued by money at risk"
  ]
];

const organicLists: string[][] = [
  [
    "Trade keywords: taladro inalámbrico, gasfitería, tineta, fragüe",
    "Titles led by product and medida, not slogans",
    "Every filter filled — medida, material, colour, potencia"
  ],
  [
    "Category placement inside Sodimac's aisle logic",
    "Hero images that read in a dense results grid",
    "Ratings protected, because maestros read them"
  ],
  [
    "Delivered price checked against local home-improvement rivals",
    "Seasonal terms refreshed for lluvias, calefacción and terraza",
    "Peruvian and Colombian terms built locally"
  ]
];

const paidLists: string[][] = [
  [
    "Offers built per SKU with pallet freight inside",
    "Sponsored visibility where offered, tested by category",
    "Faena bundles: cerámica más adhesivo, taladro más baterías"
  ],
  [
    "Spend timed to weather, paydays, Cyber and the 18",
    "Installed creative for baño, cocina and terraza",
    "Launches separated from evergreen construcción"
  ],
  [
    "Discount depth checked against daños and devoluciones",
    "CMR cuotas mechanics planned, not improvised",
    "Judged on contribution after freight, never gross sales"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and unanswered maestro preguntas",
    "Suppressed or incomplete fichas flagged same week",
    "Dispatch, despacho a obra and daño tracking"
  ],
  [
    "Devoluciones by cause — medida, compatibilidad, daño, plan cambiado",
    "Stock cover on hero lines through temporada",
    "Price drift against Easy and Construmart"
  ],
  [
    "Tax, labelling and certificate expiry watch",
    "Cyber and temporada cut-offs owned",
    "One exception list weekly, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Living rooms, finished and furnished"
  },
  {
    "img": "/images/fur-acquisition-2.webp",
    "alt": "A table covered with fabric and material samples",
    "title": "Materials and finish samples"
  },
  {
    "img": "/images/fur-insight-conversion.webp",
    "alt": "Folded fabric swatches in bright colours arranged in rows",
    "title": "Colour swatches for pintura y telas"
  },
  {
    "img": "/images/lon-case-vac.webp",
    "alt": "A modern white kitchen with red cookware on the island hob",
    "title": "Cocina projects, installed"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Hogar with jardín views"
  },
  {
    "img": "/images/elc-insight-conversion.webp",
    "alt": "Shelves of boxed smart plugs and bulbs in an electronics store",
    "title": "Electrical and smart-home aisles"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery driver unloading furniture from the back of a truck",
    "title": "Bulky despacho from the truck"
  },
  {
    "img": "/images/aus-ind-home.webp",
    "alt": "A modern living room furnished around a large window",
    "title": "Room sets maestros can sell from"
  }
];

const creativeLists: string[][] = [
  [
    "Dimension diagrams, delivered and assembled",
    "Installed baño, cocina and terraza photography",
    "Rendimiento and coverage graphics",
    "Compatibilidad charts for baterías and fittings"
  ],
  [
    "Colour-true cerámica, madera and pintura",
    "Invierno and terraza campaign sets",
    "Short installation clips in local Spanish",
    "Pallet shots that set truck expectations"
  ]
];

const journeyLabels = [
  "Faena cotizada",
  "Ficha revisada",
  "Despacho agendado",
  "Próximo proyecto"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Priced for the pasillo",
    "items": [
      "Delivered price against local rivals",
      "Good-better-best tiers maestros can quote",
      "Cuotas and Cyber planned, not panicked"
    ]
  },
  {
    "title": "Measured and shown",
    "items": [
      "Medidas, rendimiento and compatibilidad up front",
      "Installed images beside the ficha técnica",
      "Honest stock and despacho windows"
    ]
  },
  {
    "title": "Trusted at the kerb",
    "items": [
      "Despacho a obra promises kept",
      "Daños and devoluciones explained before checkout",
      "Trade answers while the job is live"
    ]
  },
  {
    "title": "Back for the next faena",
    "items": [
      "Consumables and repuestos easy to reorder",
      "Batería platforms that keep maestros with you",
      "Temporada ranges worth returning for"
    ]
  }
];

const campaignTimeline = [
  "Caso de pasillo",
  "Documentos",
  "Fichas listas",
  "Stock",
  "Temporada",
  "Balance"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The Sodimac year",
    "items": [
      "Lluvias y calefacción, terraza y el 18, verano, Cyber",
      "Aislación and heating ready before invierno bills",
      "Stock committed a temporada ahead"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Offer mechanics",
    "items": [
      "Faena bundles over blanket percentage cuts",
      "Markdowns by stock age and weather",
      "Delivered price watched across local channels"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Temporada visibility",
    "items": [
      "Content refreshed before rain and Fiestas Patrias",
      "New SKUs ridden into temporada traffic",
      "Tool gifting planned for Navidad"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the temporada",
    "items": [
      "Contribution after freight, daños and devoluciones",
      "Terraza and calefacción leftovers moved before they strand",
      "Forecast errors written into next year"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Readiness audit",
    "body": "Aisle fit, local paperwork, fichas, freight economics and temporada timing. Yours either way."
  },
  {
    "num": "02",
    "title": "Aisle and freight study",
    "body": "What Sodimac sells, at what delivered price, and whether your SKU survives the truck."
  },
  {
    "num": "03",
    "title": "The aisle case",
    "body": "Projects, price tiers and service model — not a company brochure."
  },
  {
    "num": "04",
    "title": "Catalogue and documents",
    "body": "Fichas técnicas, diagrams, invoicing and registrations completed before anyone asks twice."
  },
  {
    "num": "05",
    "title": "Launch into a temporada",
    "body": "Stock, content and offers ahead of invierno, the 18 or Cyber."
  },
  {
    "num": "06",
    "title": "Trade, then expand",
    "body": "Despacho, daños and sell-through weekly; Peru or Colombia only when Chile works."
  }
];

const fitRows = [
  {
    "goal": "Get a hearing from Sodimac",
    "fit": "Aisle case, local documents and fichas as one credible approach."
  },
  {
    "goal": "Fix fichas maestros skip",
    "fit": "Rendimiento, medidas and compatibilidad rebuilt SKU by SKU."
  },
  {
    "goal": "Be found in trade search",
    "fit": "Local vocabulary, filters and aisle placement."
  },
  {
    "goal": "Stop bulky devoluciones",
    "fit": "True-scale imagery, honest despacho copy, cause-by-cause fixes."
  },
  {
    "goal": "Win invierno or terraza",
    "fit": "Stock, content and offers committed a temporada ahead."
  },
  {
    "goal": "Protect reputation",
    "fit": "Trade-speed preguntas, despacho discipline, daño reduction."
  },
  {
    "goal": "Clear temporada leftovers",
    "fit": "Faena bundles and timed markdowns before stock ages."
  },
  {
    "goal": "Expand to Peru or Colombia",
    "fit": "Local terms, currency, tax and freight, built properly."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Faenas, not SKUs",
    "body": "We merchandise jobs — cerámica, adhesivo, fragüe — because that is how Sodimac customers buy."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "No guaranteed-aisle stories",
    "body": "Sodimac decides. We prepare you and say when a range is not ready."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "RUT, RUC and NIT fluency",
    "body": "RUT, RUC and NIT, invoicing, labelling and garantías mapped early."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "The truck is in the maths",
    "body": "Pallets, despacho a obra and daños priced from the first model."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Lluvia-aware planning",
    "body": "Lluvias, calefacción and terraza stocked ahead of forecasts."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Trade Spanish",
    "body": "Gasfitería in Chile, local terms elsewhere — never one neutral feed."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Net-of-freight reporting",
    "body": "Net after fees, freight and devoluciones."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "One team, several countries",
    "body": "Chile, Peru and Colombia coordinated without pretending they match."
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
    "name": "Muebles and hogar range",
    "sub": "Illustrative — Sodimac Chile, muebles",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Medidas made believable",
    "challenge": "Sofas and muebles photographed beautifully, measured nowhere, devoluciones on every tight nicho.",
    "services": "Fichas, dimension diagrams, despacho.",
    "strategy": "Delivered and assembled medidas, room-scale imagery and appointment despacho stated plainly.",
    "result": "Fewer size returns and calmer delivery days.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Devoluciones"
      },
      {
        "value": "Clearer",
        "label": "Medidas"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Cocina and gasfitería fittings",
    "sub": "Illustrative — Sodimac Chile, baño y cocina",
    "img": "/images/case-kitchenary.webp",
    "alt": "Red enamel pots on a gas hob in a bright kitchen",
    "gallery": "Kits, not parts",
    "challenge": "Grifería sold singly while maestros needed seals, flexibles and diámetro guidance.",
    "services": "Merchandising, fichas técnicas, service.",
    "strategy": "Faena kits by installation type, diámetro charts and same-day trade preguntas.",
    "result": "Bigger orders and fewer mid-job tickets.",
    "metrics": [
      {
        "value": "Bigger",
        "label": "Orders"
      },
      {
        "value": "Fewer",
        "label": "Tickets"
      },
      {
        "value": "Healthier",
        "label": "Full-price mix"
      }
    ]
  },
  {
    "name": "Terraza range entering Peru",
    "sub": "Illustrative — Sodimac Peru, jardín",
    "img": "/images/fur-insight-retention.webp",
    "alt": "An orange sectional sofa in a living room with botanical wallpaper",
    "gallery": "Lima built from scratch",
    "challenge": "Chilean invierno logic and pesos copied into Lima, terms and seasons wrong.",
    "services": "Peruvian catalogue, pricing, freight.",
    "strategy": "Local trade Spanish, soles architecture and Peruvian temporada planning.",
    "result": "A range Peruvian families and maestros could buy.",
    "metrics": [
      {
        "value": "Local",
        "label": "Catalogue"
      },
      {
        "value": "Correct",
        "label": "Pricing"
      },
      {
        "value": "Earlier",
        "label": "Temporada cover"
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
    <div className="sod-card-head">
      <span className="sod-tile sod-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="sod-list-card">
      <div className="sod-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SodimacSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero sod-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Sodimac Homecenter · Falabella Group</Pill>
              <h1>Sodimac Seller Management for Home Improvement Brands</h1>
              <p className="lead">Sodimac Homecenter is the Falabella group's home-improvement arm — born in Chile, trading across countries including Peru and Colombia, and serving two customers at once: the family renovating a baño and the maestro or contratista buying for a faena. Cement, cerámica, herramientas, gasfitería, pintura by the tineta, jardín and muebles sit in one very large box, with despacho a domicilio y a obra behind it. We prepare brands for its curated supplier and marketplace routes and run the range in trade Spanish, country by country.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sod-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get a Sodimac readiness audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See our pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sod-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-hero.webp"
                  alt="A modern living room furnished around a large window"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="sod-hero-stats">
                {heroStats.map((s) => (
                  <div className="sod-hero-stat" key={s.label}>
                    <span className="sod-hero-stat-icon">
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
      <section className="section sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              Obra-Level Problems
            </Pill>
            <h2>Where materials and tool ranges stall on Sodimac</h2>
            <p className="lead">A maestro does not forgive a missing medida, a vague rendimiento or a truck that arrives after the cuadrilla. Most Sodimac failures are technical data, freight and seasonality — long before price.</p>
          </div>
          <div className="sod-prob-grid">
            {problems.map((pr) => (
              <article className="sod-prob-card" key={pr.title}>
                <span className="sod-tile sod-tile-orange sod-tile-lg">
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
      <section className="section section-soft sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Our Sodimac Work
            </Pill>
            <h2>Sodimac services for construcción, hogar and jardín</h2>
            <p className="lead">Eight services in the order Sodimac decides: does the range belong in the aisle, can you invoice and deliver locally, will the ficha survive a maestro's questions — and only then, how hard do we promote it?</p>
          </div>
          <div className="sod-services-grid">
            {services.map((sv) => (
              <article className="sod-service-card" key={sv.num}>
                <p className="sod-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="sod-closing">Mapping LatAm home improvement first? Browse <Link href="/platforms/">all platforms we support</Link> and we will sequence Chile, Peru and Colombia honestly.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-globe" center>
              Despacho &amp; Operations
            </Pill>
            <h2>Running Sodimac orders when the truck matters</h2>
            <p className="lead">Pallets, appointment despacho, daños en ruta, stock that moves with rain and paydays, and preguntas from people standing in a half-built baño. That operational layer is ours, weekly.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="sod-closing">The backbone is our <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to pallets, despacho a obra and maestros.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-box-open" center>
              Fichas Técnicas
            </Pill>
            <h2>Fichas técnicas a maestro can quote from</h2>
            <p className="lead">Rendimiento por tineta, medidas reales, compatibilidad de baterías, diámetro de cañería, carga y garantía. A ficha técnica that answers those questions gets quoted into jobs; one that does not gets skipped.</p>
          </div>
          <div className="sod-ops-grid">
            {catalogCards.map((c) => (
              <article className="sod-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sod-closing">Free conversion hides in the ficha técnica: rendimiento, medidas and compatibilidad added once, devoluciones avoided all temporada.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Found by Maestros
            </Pill>
            <h2>Search in trade Spanish: taladro, gasfitería, tineta</h2>
            <p className="lead">Chilean trade Spanish is specific — gasfitería, tineta, fragüe, volcanita — and Peru and Colombia have their own terms for the same materials. We write search and filters per country, never one neutral feed.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="sod-closing">Google.cl and Sodimac search reward different Spanish. The web side is on our <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Temporadas &amp; Cyber
            </Pill>
            <h2>Promotions for Cyber, invierno and the 18 de septiembre</h2>
            <p className="lead">Demand follows weather and the calendar: lluvias and calefacción in invierno, terraza and parrilla towards Fiestas Patrias and summer, Cyber events layered on top, CMR Falabella cuotas in the shopper's head throughout.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="sod-closing">Cyber visibility is one lever; the wider paid approach sits on our <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-camera" center>
              Images That Measure
            </Pill>
            <h2>Show the mueble, la cerámica and the fitting at true scale</h2>
            <p className="lead">A packshot tells nobody whether the mueble fits the nicho or the cerámica suits the piso. Dimension diagrams, installed photography and rendimiento graphics persuade — and prevent the most expensive returns in retail.</p>
          </div>
          <div className="sod-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="sod-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="sod-bullets-card">
            <div className="sod-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="sod-closing">Dimension diagrams, installed shots and temporada sets come from our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> studio.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section sod-page sod-navy">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              The Project Basket
            </Pill>
            <h2>Selling the whole faena, not one SKU</h2>
            <p className="lead">Cerámica needs adhesivo, fragüe and separadores; a taladro needs baterías and brocas; pintura needs primer, rodillos and cinta. Conversion on Sodimac means merchandising the faena completa.</p>
          </div>
          <div className="sod-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="sod-journey-item">
                <h4 className="sod-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sod-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sod-conv-grid">
            {conversionCards.map((c) => (
              <article className="sod-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list sod-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="sod-closing sod-closing-navy">Discounting cerámica while forgetting the adhesivo is how baskets stay small. Attach the faena first.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Service Standing
            </Pill>
            <h2>Despacho a obra, daños and reputation under watch</h2>
            <p className="lead">Reputation here is earned at the kerb: dispatch on time, despacho a obra kept, daños resolved, preguntas answered by someone who knows a fitting from a flange. We watch it before a temporada multiplies any weakness.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-compass" center>
              Invierno to Terraza
            </Pill>
            <h2>Lluvias, calefacción, terraza: the Sodimac year</h2>
            <p className="lead">Invierno brings lluvias, calefacción and aislación; spring brings terraza, jardín and the 18; summer brings ventilación and piscina; Cyber cuts across all of it. Ranges planned a temporada ahead win.</p>
          </div>
          <div className="sod-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="sod-timeline-item">
                <h4 className="sod-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sod-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sod-ops-grid">
            {campaignCards.map((c) => (
              <article className="sod-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sod-closing">Invierno is won in autumn, when stock and fichas can still be fixed. By the first lluvia you only choose markdowns.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              Route to the Aisle
            </Pill>
            <h2>How to sell on Sodimac, without the sales pitch</h2>
            <p className="lead">Supplier and marketplace routes are curated, categories approved, local invoicing and freight examined first. Here is the honest sequence, with no guaranteed listing at the end of it.</p>
          </div>
          <div className="sod-steps-grid">
            {steps.map((st) => (
              <article className="sod-step-card" key={st.num}>
                <p className="sod-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="sod-closing">Promoting a range whose freight or ficha is shaky just fails faster, in front of maestros.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Goals by Faena
            </Pill>
            <h2>Sodimac help matched to your next temporada</h2>
            <p className="lead">A first Chilean listing, a Peruvian or Colombian extension, or a range that sells only when discounted — start from the row that matches your faena.</p>
          </div>
          <div className="sod-compare-head">
            <h4>Your faena</h4>
            <h4>What we put on site</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`sod-compare-row${i % 2 === 1 ? " sod-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-award" center>
              Why Dazzle Commerce
            </Pill>
            <h2>Home-improvement operators, not fashion marketplace tactics</h2>
            <p className="lead">We will tell you when Easy or Construmart should come first, when freight kills a hero SKU, and when your ficha would not survive a maestro. That candour is the service.</p>
          </div>
          <div className="sod-why-grid">
            {whyUs.map((w) => (
              <article className="sod-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Illustrative Examples
            </Pill>
            <h2>Illustrative Sodimac scenarios, clearly labelled</h2>
            <p className="lead">Illustrative scenarios based on common Sodimac problems, directional outcomes only — not named clients, no invented percentages. Your forecast comes from your SKUs and your truck costs.</p>
          </div>
          <div className="sod-case-grid">
            {cases.map((c) => (
              <article className="sod-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="sod-case-sub">{c.sub}</p>
                <Image className="sod-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="sod-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="sod-case-label">LA FALLA</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="sod-case-label">TRABAJO</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="sod-case-label">SOLUCIÓN</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="sod-case-label">TENDENCIA</p>
                  <p>{c.result}</p>
                </div>
                <div className="sod-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="sod-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row sod-case-btns">
            <Link className="btn" href="/case-studies/">
              Read our case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              Browse the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-circle-question" center>
              Sodimac Questions
            </Pill>
            <h2>Sodimac seller fees, eligibility and FAQs</h2>
            <p className="lead">Eligibility, Sodimac seller fees, despacho a obra and Chile versus Peru and Colombia, answered straight. General questions live on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section sod-page final-cta-blue sod-cta">
        <div className="container">
          <h2>Before you approach Sodimac, price the truck</h2>
          <p className="lead">Ask for a Sodimac audit and we will score aisle fit, local paperwork, ficha técnica quality, bulky-freight economics and temporada timing — then name the two fixes that matter before you apply.</p>
          <div className="btn-row sod-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get a Sodimac readiness audit
            </Link>
            <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>
              View packages and fees <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
