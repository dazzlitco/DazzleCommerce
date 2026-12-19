import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Ripley Seller Management | Chile & Peru Retail Growth",
  description: "Sell on Ripley.com in Chile and Peru with Spanish catalogues, cuotas-aware pricing and Cyber readiness. Get an honest eligibility audit.",
  alternates: { canonical: "https://dazzlecommerce.com/ripley-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ripley-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Ripley Seller Management | Chile & Peru Retail Growth",
    description: "Sell on Ripley.com in Chile and Peru with Spanish catalogues, cuotas-aware pricing and Cyber readiness. Get an honest eligibility audit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ripley Seller Management | Chile & Peru Retail Growth",
    description: "Sell on Ripley.com in Chile and Peru with Spanish catalogues, cuotas-aware pricing and Cyber readiness. Get an honest eligibility audit.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Ripley — what does the process look like?",
    "a": "You apply as a selected marketplace seller (or, for some ranges, pursue a supplier relationship), with company and tax documents, a category case, a Spanish catalogue and a despacho and returns model that meets Ripley standards. Categories are approved and listings reviewed before publication. We prepare the file, fichas and operations; Ripley makes the decision, so treat any guaranteed-acceptance offer as a warning sign."
  },
  {
    "q": "Who is eligible to sell on Ripley in Chile or Peru?",
    "a": "Businesses that can invoice locally — in Chile that means RUT, SII registration and boletas or facturas; in Peru, RUC and SUNAT-compliant invoicing — hold or reliably access local stock, serve customers in Spanish and meet dispatch and cambios standards. Foreign brands usually need a local entity, importer or partner first. Category fit matters too: moda, belleza, deporte, hogar, electro and infantil extend the store; random general merchandise does not."
  },
  {
    "q": "What are Ripley seller fees?",
    "a": "Ripley seller fees sit in the seller agreement and generally centre on category-based commission, with possible charges around services, campaigns or logistics depending on the model and country. We will not quote an invented percentage. Once terms are offered we model every SKU after commission, despacho a regiones, cambios, Cyber discounting and the cost of cuotas promotions where they apply."
  },
  {
    "q": "Why do cuotas and the Tarjeta Ripley matter to pricing?",
    "a": "Because many Ripley shoppers judge electro, hogar and even moda by the monthly cuota, and cardholder campaigns can move demand sharply. A price that looks fine as a total can read badly in cuotas, and event mechanics need margin room. We plan price architecture and campaign participation with that behaviour in mind, not as an afterthought."
  },
  {
    "q": "Is Ripley Peru just Chile with soles?",
    "a": "No. Vocabulary, climate, school and holiday calendars, competitors and delivery geography all differ — Peru's Fiestas Patrias fall in July, Chile's in September, and Lima is not Santiago with different currency. Catalogues, pricing, stock and service are built per country; lessons transfer, feeds do not."
  },
  {
    "q": "Who handles Ripley despacho, retiro and cambios?",
    "a": "It depends on the agreed model, but shoppers expect clear despacho a domicilio dates, retiro en tienda where offered, and painless cambios — especially de talla in moda and calzado. Delivery to regiones costs and takes longer than Santiago or Lima, so promises and prices must say so honestly before checkout, not after."
  },
  {
    "q": "What makes a Ripley listing convert during Cyber?",
    "a": "Stock in the tallas people want, a ficha that answers sizing and specification questions without a message, a credible before-and-after price, cuotas clarity and despacho dates the operation can keep. Cyber multiplies whatever is already true about your tienda, good or bad."
  },
  {
    "q": "Who owns our Ripley tienda and catalogue?",
    "a": "You do — the seller account, fichas, imagery, customer ratings and trading history, in each country. We work with the access you grant, document campaign and pricing decisions, and hand everything back cleanly if you build an in-house team in Santiago or Lima."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Selected sellers"
  },
  {
    "icon": "fa-solid fa-bolt",
    "value": "2 countries",
    "label": "Chile & Peru"
  },
  {
    "icon": "fa-solid fa-shirt",
    "value": "Cuotas-aware",
    "label": "Tarjeta Ripley pricing"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Cyber-ready",
    "label": "Event operations"
  }
];

const heroChecks = [
  "Selected sellers, approved categories: we build the application and catalogue, Ripley decides — acceptance is never guaranteed",
  "Chilean and Peruvian Spanish, CLP and PEN pricing, boletas and local tax readiness handled per country",
  "Cuotas, Cyber discounts, despacho a regiones and cambios modelled before any campaign price is agreed"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No category case",
    "body": "A catalogue sent to a department store that selects sellers by assortment fit, then silence."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Paperwork not local",
    "body": "RUT, RUC, boletas or importer arrangements unresolved while merchandising is already being discussed."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Neutral Spanish, local shoppers",
    "body": "Titles that never say zapatillas or polerón in Chile, and Peruvian terms ignored entirely."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "No tabla de tallas",
    "body": "Moda and calzado listed without real measurements, guaranteeing cambios and bad reviews."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Cuotas ignored",
    "body": "Electro and hogar priced as totals while shoppers read the monthly payment first."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Santiago promises, regiones reality",
    "body": "Despacho dates that work in the capital and fail in Antofagasta, Concepción or Arequipa."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Cyber entered unprepared",
    "body": "Hero tallas out of stock, fichas unfinished and discounts agreed without margin maths."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Cambios treated as losses",
    "body": "Size exchanges and returns unpriced, then resented on every order."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Preguntas answered late",
    "body": "Shoppers comparing Falabella and Paris will not wait two days for a sizing answer."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Store-standard traffic, bazaar imagery",
    "body": "Cluttered marketplace photos beside Ripley's own styled department-store content."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "One feed, two countries",
    "body": "Chilean seasons and prices copied into Peru, soles and July holidays forgotten."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Waiting for the next Cyber",
    "body": "Full-price listings never earning trust, so every month waits for the next event."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Ripley Account Management",
    "body": "Seller application, category approvals and daily tienda trading per country.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Spanish Catalogue & Fichas",
    "body": "Tallas, composición, garantías and specifications written to department-store standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Ripley.com Search & Filters",
    "body": "Chilean and Peruvian vocabulary, attribute completeness and category placement.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Cyber & Campaign Media",
    "body": "Event and sponsored visibility where eligible, modelled with cuotas and returns inside.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Andean Calendar Planning",
    "body": "Vuelta a clases, Fiestas Patrias, Cyber and Navidad stocked ahead, per country."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Styled Creative",
    "body": "On-model moda, belleza texture, hogar rooms and electro specification graphics.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Work",
    "body": "Size guidance, complete-the-look bundles and despacho certainty that beats another tab.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Peru Expansion & Analytics",
    "body": "Sell-through by talla and campaign, then Lima when Santiago is stable.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Before the feed",
    "items": [
      "Ripley assortment and marketplace gaps mapped by category",
      "Local search vocabulary gathered per country",
      "Invoicing, labelling and garantía requirements listed"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "The ficha",
    "items": [
      "Title with brand, product and deciding detail, in local Spanish",
      "Tabla de tallas with real measurements, composición and cuidados",
      "Electro specifications, voltaje and garantía stated plainly",
      "Despacho, retiro and cambios expectations set honestly"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Range structure",
    "items": [
      "Variants by talla and colour as filters expect",
      "Collections and temporadas kept together",
      "Core lines separated from Cyber heroes",
      "Accessories linked: cinturones, fundas, repuestos"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "After publication",
    "items": [
      "Suppressed fichas and missing attributes fixed weekly",
      "Cambio reasons fed back into size guides",
      "Seasonal refresh before Fiestas Patrias and Navidad",
      "Peruvian catalogue maintained as its own asset"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Tienda account, categories and range reviews",
    "Fichas, prices and documents kept current",
    "Price checks against Falabella, Paris and Mercado Libre"
  ],
  [
    "Preguntas answered in local Spanish, fast",
    "Despacho a regiones and retiro performance tracked",
    "Cambios and devoluciones handled without friction"
  ],
  [
    "Campaign and Cyber deadlines owned per country",
    "Reporting on sell-through, cambios and net margin",
    "Weekly fixes ordered by campaign risk"
  ]
];

const organicLists: string[][] = [
  [
    "Local keywords: zapatillas, polerón, chaqueta, licuadora",
    "Titles led by product and deciding detail",
    "Every filter filled — talla, colour, material, capacity"
  ],
  [
    "Category placement inside Ripley's department tree",
    "Styled first images that win the grid",
    "Reputation guarded as a discovery input"
  ],
  [
    "Delivered price and cuotas checked against rivals",
    "Seasonal terms refreshed for clases, Patrias and Navidad",
    "Peruvian search built from Peruvian language"
  ]
];

const paidLists: string[][] = [
  [
    "Cyber offers modelled after commission, despacho and cambios",
    "Sponsored visibility where Ripley offers it, tested by category",
    "Bundles that complete the look or the room"
  ],
  [
    "Spend following CyberDay, Fiestas Patrias and Navidad",
    "Tarjeta Ripley and cuotas mechanics planned, not improvised",
    "Launches separated from evergreen trading"
  ],
  [
    "Discount depth checked against cambio rates",
    "Chile and Peru budgets kept from distorting each other",
    "Judged on contribution, not event revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Dispatch, preguntas and cancellation service levels",
    "Unpublished or incomplete fichas flagged fast",
    "Despacho performance by region, not just capital"
  ],
  [
    "Cambios by cause — talla, colour, damage, expectation",
    "Stock cover in hero tallas through Cyber",
    "Price and cuota drift against Falabella and Paris"
  ],
  [
    "Tax, labelling and document expiry watch",
    "Campaign cut-offs owned per country",
    "A brief weekly exception note"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Clothing rails of colourful dresses and shirts in a fashion studio",
    "title": "Moda rails, department-store styled"
  },
  {
    "img": "/images/uk-ind-beauty.webp",
    "alt": "Blue and white pump bottles arranged on white shelves",
    "title": "Belleza and skincare shelves"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Hogar: living rooms shoppers copy"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers arranged on slatted wooden shelving",
    "title": "Audio and tecnología detail"
  },
  {
    "img": "/images/aus-ind-jewelry.webp",
    "alt": "Delicate necklaces and earrings laid out for display",
    "title": "Joyería and accessories"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Apparel flat lays with tallas"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "title": "Skincare routines, shade-true"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home lifestyle for Navidad"
  }
];

const creativeLists: string[][] = [
  [
    "On-model fashion with size reference",
    "Colour-true belleza and textiles",
    "Tabla de tallas as a designed graphic",
    "Electro specification and voltaje visuals"
  ],
  [
    "Hogar rooms shoppers can copy",
    "Cyber and Navidad campaign sets",
    "Short fit and texture clips",
    "Packaging shots that set despacho expectations"
  ]
];

const journeyLabels = [
  "Descubre",
  "Compara cuotas",
  "Despacho o retiro",
  "Vuelve en Cyber"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Priced as shoppers read",
    "items": [
      "Total and cuota both credible",
      "Good-better-best tiers per department",
      "Event prices planned, not panicked"
    ]
  },
  {
    "title": "Sized and specified",
    "items": [
      "Real measurements and composición",
      "Styled imagery beside honest detail",
      "Stock by talla kept truthful"
    ]
  },
  {
    "title": "Delivered as promised",
    "items": [
      "Regiones dates stated honestly",
      "Cambios made painless",
      "Preguntas answered in local Spanish"
    ]
  },
  {
    "title": "Back next campaign",
    "items": [
      "Temporadas worth returning for",
      "Belleza and hogar replenishment",
      "A tienda shoppers bookmark"
    ]
  }
];

const campaignTimeline = [
  "Postulación",
  "Documentos",
  "Catálogo",
  "Stock",
  "Campaña",
  "Balance"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Two calendars",
    "items": [
      "Chile: clases, Patrias en septiembre, Cyber, Navidad",
      "Peru: clases, Patrias en julio, campaigns and Navidad",
      "Stock committed while fichas can still be fixed"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Offer design",
    "items": [
      "Cuotas-aware price architecture",
      "Bundles over blanket percentage cuts",
      "Markdowns by talla and stock age"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Event visibility",
    "items": [
      "Content refreshed before Cyber traffic",
      "New lines launched into existing demand",
      "Media only where contribution survives"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the event",
    "items": [
      "Margin after commission, despacho and cambios",
      "Leftover tallas dealt with early",
      "Lessons adapted for the other country, not copied"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Eligibility audit",
    "body": "Category fit, RUT or RUC readiness, Spanish data, despacho economics and timing."
  },
  {
    "num": "02",
    "title": "Market and margin study",
    "body": "Ripley's assortment, Falabella and Paris prices, cuotas and cambio costs per SKU."
  },
  {
    "num": "03",
    "title": "Application and paperwork",
    "body": "Seller file, invoicing and importer arrangements completed before merchandising."
  },
  {
    "num": "04",
    "title": "Catalogue in local Spanish",
    "body": "Fichas, tallas, imagery and filters to department-store standard."
  },
  {
    "num": "05",
    "title": "Launch into a campaign",
    "body": "Stock and content ready ahead of Patrias, Cyber or Navidad."
  },
  {
    "num": "06",
    "title": "Trade, then extend",
    "body": "Service and sell-through weekly; Peru as a second launch, not a copy."
  }
];

const fitRows = [
  {
    "goal": "Get accepted in Chile",
    "fit": "Category case, local paperwork and fichas as one credible application."
  },
  {
    "goal": "Fix fichas that do not sell",
    "fit": "Tallas, composición, specifications and imagery rebuilt."
  },
  {
    "goal": "Be found on Ripley.com",
    "fit": "Local vocabulary, filters and department placement."
  },
  {
    "goal": "Win Cyber without losing money",
    "fit": "Stock, cuotas maths and despacho capacity planned early."
  },
  {
    "goal": "Cut cambios",
    "fit": "Real size guides, colour accuracy and honest expectations."
  },
  {
    "goal": "Protect reputation",
    "fit": "Fast preguntas, dispatch discipline and clean returns."
  },
  {
    "goal": "Clear leftover tallas",
    "fit": "Bundles and timed markdowns before temporada ends."
  },
  {
    "goal": "Launch in Peru",
    "fit": "Peruvian Spanish, soles and local delivery, built properly."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Department-store standard",
    "body": "We merchandise for Ripley's shopper, not for an open bazaar."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Straight about seller selection",
    "body": "Sellers are chosen. We prepare you well and never sell acceptance."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Local paperwork fluency",
    "body": "RUT and SII, RUC and SUNAT, boletas, labelling and garantías mapped early."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Spanish that sounds local",
    "body": "Chilean and Peruvian catalogues written separately."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Cuotas in the maths",
    "body": "Tarjeta Ripley behaviour and Cyber discounts modelled per SKU."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Regiones respected",
    "body": "Despacho promises built for Antofagasta and Arequipa, not only capitals."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Net-of-cambios reporting",
    "body": "Net after commission, despacho and cambios."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Two countries, one team",
    "body": "Chile and Peru coordinated without pretending they are one market."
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
    "name": "Moda brand",
    "sub": "Illustrative — Ripley Chile, vestuario",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Fashion studio with a clothing rack and styled garments",
    "gallery": "Tallas made trustworthy",
    "challenge": "Strong garments, no real size guide, cambios eating every Cyber gain.",
    "services": "Fichas, tabla de tallas, operations.",
    "strategy": "Measured size charts, fit notes by model and hero-talla stock planning before Cyber.",
    "result": "Fewer cambios and calmer event trading.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Cambios"
      },
      {
        "value": "Better",
        "label": "Talla cover"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Belleza and skincare range",
    "sub": "Illustrative — Ripley Chile, belleza",
    "img": "/images/case-studies-sabaa-beauty.webp",
    "alt": "Skincare oil bottles and a cream jar among dried leaves",
    "gallery": "Routines, not bottles",
    "challenge": "Good formulas listed singly, shade and skin-type guidance missing, shoppers leaving for clearer rivals.",
    "services": "Catalogue, routines, campaigns.",
    "strategy": "Skin-type and shade guidance, ingrediente detail and routine bundles priced for Cyber and cuotas.",
    "result": "More confident comparison and larger baskets.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Guidance"
      },
      {
        "value": "Larger",
        "label": "Baskets"
      },
      {
        "value": "Fewer",
        "label": "Questions"
      }
    ]
  },
  {
    "name": "Audio brand entering Peru",
    "sub": "Illustrative — Ripley Peru",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop",
    "gallery": "A second launch, not a copy",
    "challenge": "Chilean feed copied to Lima: wrong seasons, prices and vocabulary.",
    "services": "Peruvian catalogue, pricing, service.",
    "strategy": "Local Spanish, soles architecture and Peruvian campaign calendar.",
    "result": "A tienda Peruvian shoppers could actually buy from.",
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
        "value": "Fewer",
        "label": "Returns"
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
    <div className="rip-card-head">
      <span className="rip-tile rip-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="rip-list-card">
      <div className="rip-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function RipleySellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero rip-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Ripley.com · Chile &amp; Peru</Pill>
              <h1>Ripley Seller Management for Chile and Peru</h1>
              <p className="lead">Ripley is one of the great Andean department stores: Chilean-born, with stores and Ripley.com in Chile and Peru, its own bank and Tarjeta Ripley, and a shopper who comes for moda, belleza, deporte, hogar and electro — often paying in cuotas. Its online marketplace widened that assortment with selected third-party sellers, but the standard stayed department-store. We prepare brands for that curated bar and run the tienda in Chilean or Peruvian Spanish, pesos or soles, campaign by campaign.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row rip-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request a Ripley audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  View our pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="rip-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Rails of colourful garments in a fashion boutique"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="rip-hero-stats">
                {heroStats.map((s) => (
                  <div className="rip-hero-stat" key={s.label}>
                    <span className="rip-hero-stat-icon">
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
      <section className="section rip-page">
        <div className="container">
          <div className="rip-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              Where Brands Lose the Sale
            </Pill>
            <h2>Why department-store shoppers skip your Ripley listings</h2>
            <p className="lead">Ripley traffic is not the problem. Listings with no size guide, delivery promises written for Santiago and broken in Antofagasta, and prices that ignore cuotas and Cyber expectations are.</p>
          </div>
          <div className="rip-prob-grid">
            {problems.map((pr) => (
              <article className="rip-prob-card" key={pr.title}>
                <span className="rip-tile rip-tile-orange rip-tile-lg">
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
      <section className="section section-soft rip-page">
        <div className="container">
          <div className="rip-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Our Ripley Work
            </Pill>
            <h2>Ripley services for fashion, beauty, hogar and electro</h2>
            <p className="lead">Eight services sequenced for a curated retailer: seller approval and local paperwork first, a Spanish catalogue that passes review second, and campaign visibility only once despacho and cambios can cope.</p>
          </div>
          <div className="rip-services-grid">
            {services.map((sv) => (
              <article className="rip-service-card" key={sv.num}>
                <p className="rip-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="rip-closing">Mapping the Andes before you commit? Browse <Link href="/platforms/">all platforms we support</Link> and we will sequence Chile and Peru honestly.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft rip-page">
        <div className="container">
          <div className="rip-head">
            <Pill icon="fa-solid fa-globe" center>
              Tienda Operations
            </Pill>
            <h2>Running your Ripley tienda across Santiago and Lima</h2>
            <p className="lead">Orders, preguntas, cambios de talla, boletas and stock that has to survive a Cyber weekend. We run the daily tienda so service levels never become the reason a category team stops answering.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="rip-closing">The backbone is our <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to Ripley service levels, cambios and campaign weekends.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section rip-page">
        <div className="container">
          <div className="rip-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catálogo en Español
            </Pill>
            <h2>Spanish product pages with tallas, medidas and no guesswork</h2>
            <p className="lead">A Ripley product page competes with the store's own buyers. Tallas with real measurements, composición, garantía, model specifications and honest despacho dates are the minimum, in Spanish that sounds local.</p>
          </div>
          <div className="rip-ops-grid">
            {catalogCards.map((c) => (
              <article className="rip-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="rip-closing">A real tabla de tallas is cheaper than any Cyber discount: it converts better and comes back less.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft rip-page">
        <div className="container">
          <div className="rip-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Found on Ripley.com
            </Pill>
            <h2>Search on Ripley.com: zapatillas, polerón, chaqueta</h2>
            <p className="lead">Chilean shoppers search zapatillas, polerón and chaqueta; Peruvians have their own vocabulary and seasons. We build titles and filters per country instead of shipping one neutral-Spanish feed to both.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="rip-closing">Google.cl and Ripley.com reward different Spanish. The web side is on our <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  rip-page">
        <div className="container">
          <div className="rip-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Cyber &amp; Campaigns
            </Pill>
            <h2>Campaigns built for CyberDay, cuotas and the Tarjeta Ripley</h2>
            <p className="lead">Chile trades in events: CyberDay and CyberMonday, Fiestas Patrias, Navidad — and the Tarjeta Ripley shopper reads the cuota before the total. Promotions have to be modelled that way, returns included.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="rip-closing">Campaign visibility is one lever; the wider paid approach sits on our <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft rip-page">
        <div className="container">
          <div className="rip-head">
            <Pill icon="fa-solid fa-camera" center>
              Department-Store Creative
            </Pill>
            <h2>Imagery that belongs in a department store, not a bazaar</h2>
            <p className="lead">Department-store presentation means styled, consistent and credible: on-model fashion, beauty texture, hogar in real rooms, electro with specification graphics. Marketplace clutter loses here.</p>
          </div>
          <div className="rip-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="rip-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="rip-bullets-card">
            <div className="rip-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="rip-closing">On-model, styled and specification creative comes from our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> studio.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section rip-page rip-navy">
        <div className="container">
          <div className="rip-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              The Ripley Shopper
            </Pill>
            <h2>Converting browsers who compare Falabella, Paris and you</h2>
            <p className="lead">Your shopper has Falabella and Paris open in other tabs. Conversion is won on talla availability, despacho or retiro certainty, cuotas clarity and reviews — rarely on one more discount.</p>
          </div>
          <div className="rip-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="rip-journey-item">
                <h4 className="rip-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right rip-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="rip-conv-grid">
            {conversionCards.map((c) => (
              <article className="rip-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list rip-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="rip-closing rip-closing-navy">Training shoppers to wait for Cyber is easy and expensive. Full-price credibility between events is the real work.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  rip-page">
        <div className="container">
          <div className="rip-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Reputation &amp; Service
            </Pill>
            <h2>Despacho, cambios and reputation kept under control</h2>
            <p className="lead">Reputation on Ripley is service: dispatch on time, cambios without drama, preguntas answered in Spanish. We monitor it weekly, by country, before a campaign multiplies any weakness.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section rip-page">
        <div className="container">
          <div className="rip-head">
            <Pill icon="fa-solid fa-compass" center>
              CyberDay to Navidad
            </Pill>
            <h2>Vuelta a clases, Fiestas Patrias, Cyber and Navidad</h2>
            <p className="lead">Vuelta a clases, Día de la Madre, Fiestas Patrias in September, Cyber, Navidad in summer heat — and Peru's own July Fiestas Patrias and school calendar. Two calendars, planned separately.</p>
          </div>
          <div className="rip-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="rip-timeline-item">
                <h4 className="rip-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right rip-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="rip-ops-grid">
            {campaignCards.map((c) => (
              <article className="rip-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="rip-closing">Cyber is won in the quiet months, when stock, tallas and fichas can still be fixed. By event week you only choose discounts.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft rip-page">
        <div className="container">
          <div className="rip-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              Becoming a Seller
            </Pill>
            <h2>How to sell on Ripley, honestly explained</h2>
            <p className="lead">Sellers are selected and categories approved; local entity, tax and invoicing questions come before merchandising. Here is the sequence, without the guaranteed-acceptance sales pitch.</p>
          </div>
          <div className="rip-steps-grid">
            {steps.map((st) => (
              <article className="rip-step-card" key={st.num}>
                <p className="rip-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="rip-closing">Applying before invoicing, despacho and Spanish fichas exist just earns a slower no.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section rip-page">
        <div className="container">
          <div className="rip-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Goals in Two Countries
            </Pill>
            <h2>Ripley help matched to your next campaign</h2>
            <p className="lead">A first Chilean launch, a Peruvian extension in soles, or a tienda that only sells during Cyber — start from the row that describes your quarter.</p>
          </div>
          <div className="rip-compare-head">
            <h4>Your next campaign</h4>
            <h4>What we prepare</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`rip-compare-row${i % 2 === 1 ? " rip-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft rip-page">
        <div className="container">
          <div className="rip-head">
            <Pill icon="fa-solid fa-award" center>
              Why Dazzle Commerce
            </Pill>
            <h2>Andean retail fluency, not translated marketplace tactics</h2>
            <p className="lead">We will tell you when Ripley should follow Mercado Libre, when your RUT and invoicing setup is not ready, and when Cyber discounting would lose money. Candour first, campaigns second.</p>
          </div>
          <div className="rip-why-grid">
            {whyUs.map((w) => (
              <article className="rip-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section rip-page">
        <div className="container">
          <div className="rip-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Illustrative Examples
            </Pill>
            <h2>Illustrative Ripley scenarios, clearly labelled</h2>
            <p className="lead">Illustrative scenarios drawn from common Ripley problems, with directional outcomes only — not named clients and no invented percentages. Your numbers come from your catalogue and your margins.</p>
          </div>
          <div className="rip-case-grid">
            {cases.map((c) => (
              <article className="rip-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="rip-case-sub">{c.sub}</p>
                <Image className="rip-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="rip-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="rip-case-label">EL PROBLEMA</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="rip-case-label">TRABAJO</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="rip-case-label">ENFOQUE</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="rip-case-label">TENDENCIA</p>
                  <p>{c.result}</p>
                </div>
                <div className="rip-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="rip-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row rip-case-btns">
            <Link className="btn" href="/case-studies/">
              See our case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              Open the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section rip-page">
        <div className="container">
          <div className="rip-head">
            <Pill icon="fa-solid fa-circle-question" center>
              Ripley Questions
            </Pill>
            <h2>Ripley seller fees, eligibility and FAQs</h2>
            <p className="lead">Eligibility, Ripley seller fees, boletas, cuotas and Chile-versus-Peru, answered straight. General questions live on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section rip-page final-cta-blue rip-cta">
        <div className="container">
          <h2>Find out if Ripley is your right first door in Chile</h2>
          <p className="lead">Ask for a Ripley audit and we will score category fit, Chilean and Peruvian paperwork, Spanish catalogue quality, despacho economics and Cyber readiness — then name the two fixes to make first.</p>
          <div className="btn-row rip-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request a Ripley audit
            </Link>
            <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>
              Compare packages <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
