import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Éxito Seller Management | Colombia Marketplace Agency",
  description: "Éxito seller management in Colombia: curated retail marketplace across grocery and general merchandise, Spanish listings, NIT and local entity checks, COP pricing and Colombian logistics.",
  alternates: { canonical: "https://dazzlecommerce.com/exito-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/exito-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Éxito Seller Management | Colombia Marketplace Agency",
    description: "Éxito seller management in Colombia: curated retail marketplace across grocery and general merchandise, Spanish listings, NIT and local entity checks, COP pricing and Colombian logistics.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Éxito Seller Management | Colombia Marketplace Agency",
    description: "Éxito seller management in Colombia: curated retail marketplace across grocery and general merchandise, Spanish listings, NIT and local entity checks, COP pricing and Colombian logistics.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Éxito open to any seller?",
    "a": "No. Grupo Éxito curates its marketplace. Seller approval, category fit and brand authorisation come first, and grocery eligibility is stricter than general merchandise."
  },
  {
    "q": "Do we need a Colombian company and NIT?",
    "a": "Expect a local entity with NIT, RUT registration, electronic invoicing and local banking, or a local partner. We verify current onboarding terms in the audit."
  },
  {
    "q": "How do fees generally work?",
    "a": "Typically category commission plus promotional, retail-media or logistics costs where used. Terms vary by category and agreement, so we model your actual deal, not a rumour."
  },
  {
    "q": "Can we sell grocery as well as general merchandise?",
    "a": "Possibly, but they are different operations. Food brings INVIMA registration, shelf life, storage and freshness duties; appliances bring garantía and installation. We plan them separately."
  },
  {
    "q": "Must listings be in Spanish?",
    "a": "Yes — Colombian Spanish, with local product names, pack sizes, weights and promotion language shoppers recognise."
  },
  {
    "q": "Who delivers the order?",
    "a": "Depending on the agreement, seller delivery, retailer-linked logistics or collection where offered. Regional lead times across Colombia must be stated honestly."
  },
  {
    "q": "How important are promotions?",
    "a": "Very. Colombian retail runs on promotion moments, loyalty and instalments. Pricing needs headroom planned in, not discounts improvised out of margin."
  },
  {
    "q": "What compliance should we expect?",
    "a": "IVA and DIAN invoicing, INVIMA for regulated lines, Spanish labelling, electrical rules and consumer protection. We flag the list; Colombian advisers confirm it."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-cart-shopping",
    "value": "Hypermarket",
    "label": "Grocery plus retail"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Curated",
    "label": "Approved sellers"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Spanish",
    "label": "Colombian usage"
  },
  {
    "icon": "fa-solid fa-mountain",
    "value": "Andean",
    "label": "Geography sets lead times"
  }
];

const heroChecks = [
  "Curated sellers only: Grupo Éxito approval, Colombian entity with NIT and category fit verified before a single listing is built",
  "Grocery and general merchandise are different disciplines — shelf life, pack sizes and freshness promises on one side, garantías and installation on the other",
  "Colombian Spanish, COP promotion pricing and delivery planned for Bogotá, Medellín, Cali and a country where mountains set the lead time"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Treating a hypermarket like a bazaar",
    "body": "An undifferentiated catalogue sent to a retailer that curates what sits beside its own shelves."
  },
  {
    "icon": "fa-solid fa-id-card",
    "title": "No NIT, no local entity",
    "body": "Cross-border hopes where Colombian invoicing, banking and stock are what onboarding asks for."
  },
  {
    "icon": "fa-solid fa-carrot",
    "title": "Grocery sold like hardware",
    "body": "No shelf-life, storage, pack-size or freshness discipline on food lines."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "INVIMA discovered late",
    "body": "Food, beauty or health products listed in a plan before registration exists."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Spanish that is not Colombian",
    "body": "Imported copy missing local product words, measures and promotion language."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "COP prices blind to promotions",
    "body": "Everyday prices set with no room for the discount moments Colombians wait for."
  },
  {
    "icon": "fa-solid fa-plug",
    "title": "Appliances without garantía clarity",
    "body": "Installation, service network and warranty terms left for the complaint to define."
  },
  {
    "icon": "fa-solid fa-mountain",
    "title": "Bogotá lead times promised nationally",
    "body": "Mountains, distance and regional carriers ignored in the delivery promise."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Navidad stock planned in December",
    "body": "Peak inventory and campaign slots chased after competitors booked them."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Consumer rights handled slowly",
    "body": "Estatuto del Consumidor returns and reversión requests treated as optional."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Pack sizes that confuse",
    "body": "Grocery units, weights and multipacks described so shoppers compare wrongly."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Discount celebrated, margin buried",
    "body": "Commission, promotion, freight and spoilage never in one model."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Éxito Account & Approval Management",
    "body": "Approval first: Grupo Éxito seller approval, a Colombian company with NIT and RUT registration, local invoicing and banking, brand authorisation and a range that fits a hypermarket shopper, then the daily rhythm of a curated retail account.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalogue Management",
    "body": "Spanish titles, specifications, sizes, materials and terms for grocery and pantry, appliances, electronics, home, fashion, beauty, sport and children's goods."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Éxito Search & Discovery",
    "body": "Research built on Colombian Spanish product and grocery words, brands, pack sizes, models and occasion terms, and the filters retail shoppers actually use.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Retail Media & Paid Visibility",
    "body": "Retail media, sponsored placement and promotional slots where Grupo Éxito offers them — bought only where margin and stock justify it.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaigns & Seasonal Trading",
    "body": "Stock and pricing timed to Día sin IVA style promotion moments where they run, Día de la Madre, Amor y Amistad, Black Days, Navidad and back-to-school, not to a warehouse clear-out alone."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Product Photography & Content",
    "body": "The real product, scale, detail and in-use frames to the retailer's standard — not supplier leftovers.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Pricing & Conversion",
    "body": "Local price architecture, complete detail and service promises that turn comparison into orders.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Margin after commission, freight and returns, sell-through by category, and an honest route to other channels where they fit better.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Spanish keyword and category research by brand, model, size and occasion",
      "Price comparison across Bogotá, Medellín, Cali, Barranquilla, Bucaramanga and regional Colombia",
      "Rules mapping: approval, INVIMA registration for food, cosmetics and health lines, Spanish labelling, RETIE and related rules for electrical goods and honest garantía terms"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles in Spanish with brand, model or range and key specification up front",
      "Sizes, dimensions, materials and compatibility stated plainly",
      "Warranty, installation or care terms where they apply",
      "Delivery, collection and returns terms before checkout, not after"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "A curated range the retailer wants, not every SKU you own",
      "Variants and categories matched to how shoppers filter",
      "Seasonal, core and clearance lines separated deliberately",
      "Out-of-stock and discontinued lines cleaned up promptly"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Views, conversion, returns and margin tracked per line",
      "Price and promotion changes timed, not panicked",
      "Repeated questions fed back into the listing",
      "Rejections, complaints and return causes reviewed weekly"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — approval file and retailer standards in Colombia",
    "Listing, price, stock and promotion hygiene",
    "Pricing in Colombian pesos (COP) against local comparables"
  ],
  [
    "Spanish customer questions answered plainly and fast",
    "Fulfilment: seller or retailer-linked delivery, store collection where offered, cold-chain or freshness handling for grocery and Andean regional lead times",
    "Returns and warranty cases handled to retail standard"
  ],
  [
    "Campaign and retail-media spend controlled by category",
    "Reporting on margin, sell-through and service levels",
    "Exceptions — rejections, late orders, complaints — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Spanish search terms, brands, models and occasion words",
    "Key specification in the title, not buried",
    "Category and filter completeness"
  ],
  [
    "First photograph that earns the click honestly",
    "Price positioned against the retailer's own range too",
    "Stock, ratings and service levels kept healthy"
  ],
  [
    "Competitor ranges tracked category by category",
    "Seasonal words added before demand peaks",
    "No keyword stuffing, duplicate listings or borrowed brands"
  ]
];

const paidLists: string[][] = [
  [
    "Sponsored placement reserved for lines whose margin can carry it",
    "Campaign slots booked before peaks, not during them",
    "Retail media tested by category, not bought by habit"
  ],
  [
    "Campaigns around Día sin IVA style promotion moments where they run, Día de la Madre, Amor y Amistad, Black Days, Navidad and back-to-school",
    "Audience and category chosen before budget",
    "Creative refreshed when a range or season changes"
  ],
  [
    "Fees in the model: category commissions, promotional participation and logistics or fulfilment charges where those services are used",
    "Budget split between this retailer and your other channels",
    "Measured on margin and sell-through, never clicks alone"
  ]
];

const healthLists: string[][] = [
  [
    "Rejected, suppressed or out-of-stock listings monitored",
    "Late dispatch and delivery complaints logged",
    "Ratings, questions and return rates tracked"
  ],
  [
    "Returns and warranty cases by cause, with listing fixes",
    "Stock accuracy before every campaign",
    "Brand authorisation and compliance checks before listing"
  ],
  [
    "Compliance: Colombian IVA, electronic invoicing, DIAN obligations and consumer rules under the Estatuto del Consumidor",
    "Product rules: INVIMA registration for food, cosmetics and health lines, Spanish labelling, RETIE and related rules for electrical goods and honest garantía terms",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Shelves of jars and pouches of pantry foods in a shop",
    "title": "Pantry and grocery"
  },
  {
    "img": "/images/fdb-insight-cro.webp",
    "alt": "A table covered with fresh vegetables",
    "title": "Fresh categories"
  },
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing electronics in a brightly lit store",
    "title": "Electronics"
  },
  {
    "img": "/images/fur-hero.webp",
    "alt": "A modern living room furnished around a large window",
    "title": "Home"
  },
  {
    "img": "/images/can-ind-fashion.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "title": "Fashion"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "title": "Beauty and care"
  },
  {
    "img": "/images/ind-journey-deliver.webp",
    "alt": "A courier handing parcels to a customer at her front door",
    "title": "Home delivery"
  },
  {
    "img": "/images/aus-ind-sports.webp",
    "alt": "Athletes training with resistance equipment in a gym",
    "title": "Sport"
  }
];

const creativeLists: string[][] = [
  [
    "The actual product from every side, to retailer standard",
    "Scale, dimensions and detail shown, not claimed",
    "Materials, finishes and colours kept honest",
    "Everything included in the box in one frame"
  ],
  [
    "In-use and lifestyle frames that do not overpromise",
    "Spanish graphics and measurement callouts",
    "Short demonstration clips where the category rewards them",
    "No supplier stock passed off as a different model"
  ]
];

const journeyLabels = [
  "Spanish search",
  "Éxito listing",
  "Promotion and loyalty",
  "Delivery or collection"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price in Colombian pesos (COP) against local retail, fees included",
      "Bundles and ranges where single lines cannot carry freight",
      "Promotions planned with headroom, not begged from margin"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Retail-standard photographs with detail visible",
      "Dimensions, specifications and compatibility up front",
      "Stock and delivery promises kept current"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Brand authorisation and honest warranties",
      "Compliance and labelling settled before launch",
      "Returns terms stated plainly"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Fast answers in Spanish",
      "Orders dispatched to the promise made",
      "Complaints fixed at the listing, not just refunded"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Approval & compliance",
  "Catalogue ready",
  "Season launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Colombia Calendar",
    "items": [
      "Día sin IVA style promotion moments where they run, Día de la Madre, Amor y Amistad, Black Days, Navidad and back-to-school",
      "Stock in country and priced before demand arrives",
      "Warehouse and carrier capacity planned for peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Local price architecture with promotion headroom",
      "Discount cadence by category and season",
      "Campaigns only where margin survives"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Retail Traffic",
    "items": [
      "Visibility across Bogotá, Medellín, Cali, Barranquilla, Bucaramanga and regional Colombia",
      "Seasonal content and photographs refreshed",
      "Retail media tied to stock, never to hope"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Margin after commission, freight, discount and returns",
      "Sell-through by category and region",
      "Learnings fed into the next season"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Approval fit, entity, tax, compliance, fees and logistics in Colombia. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local prices and sell-through, plus a margin model with commission, freight, promotions, returns and duties where they apply."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month retail calendar, with channel choice — this retailer, open marketplaces or your store — decided per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Spanish listings, photography and service routines fixed before any retail media is bought."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal campaigns and selective visibility, inside the retailer's rules."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Service levels, returns and sell-through monitored weekly, then more categories only where the model works."
  }
];

const fitRows = [
  {
    "goal": "Find out if you may sell here",
    "fit": "Approval review first: Grupo Éxito seller approval, a Colombian company with NIT and RUT registration, local invoicing and banking, brand authorisation and a range that fits a hypermarket shopper. Éxito is a curated retail marketplace, so seller acceptance, categories, grocery eligibility and promotional access are Grupo Éxito's decision — never guaranteed by an agency."
  },
  {
    "goal": "Launch a curated range",
    "fit": "The lines the retailer wants, presented to its standard, stocked locally."
  },
  {
    "goal": "Stop preventable returns",
    "fit": "Sizes, dimensions, specifications and terms in the listing, in Spanish."
  },
  {
    "goal": "Price like local retail",
    "fit": "Evidence from Bogotá, Medellín, Cali, Barranquilla, Bucaramanga and regional Colombia, in Colombian pesos (COP)."
  },
  {
    "goal": "Win a season",
    "fit": "Stock ready for Día sin IVA style promotion moments where they run, Día de la Madre, Amor y Amistad, Black Days, Navidad and back-to-school."
  },
  {
    "goal": "Protect service levels",
    "fit": "Dispatch, delivery and returns run to the retailer's standard, weekly."
  },
  {
    "goal": "Stay compliant",
    "fit": "INVIMA registration for food, cosmetics and health lines, Spanish labelling, RETIE and related rules for electrical goods and honest garantía terms, plus Colombian IVA, electronic invoicing, DIAN obligations and consumer rules under the Estatuto del Consumidor."
  },
  {
    "goal": "Choose the right channel",
    "fit": "Curated retail for trust and basket, open marketplaces and your store where they genuinely fit better."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Retail-First Thinking",
    "body": "We run Éxito as curated retail, not as an open marketplace with better lighting."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Approval",
    "body": "Éxito is a curated retail marketplace, so seller acceptance, categories, grocery eligibility and promotional access are Grupo Éxito's decision — never guaranteed by an agency — we say so first."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Specifications, sizes and terms treated as the product, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Rejections, late orders, returns and complaints monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Local seasons planned while stock can still be moved."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Conversion, returns and margin drive decisions, not views."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Margin after commission, freight and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Curated retailers, open marketplaces and your own store, each used for what it is good at."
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
    "name": "Pantry brand",
    "sub": "Éxito — Colombian grocery",
    "img": "/images/fdb-hero.webp",
    "alt": "Bags of roasted coffee lined up on a shelf",
    "gallery": "Pack sizes shoppers can compare",
    "challenge": "Good pantry lines with confusing units and no promotion headroom.",
    "services": "INVIMA and labelling gate, Spanish listing rebuild and COP price architecture.",
    "strategy": "Clear weights and multipacks, bundles for peak moments, shelf-life discipline in the warehouse.",
    "result": "Cleaner comparison and steadier repeat orders.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Pack sizes"
      },
      {
        "value": "Steadier",
        "label": "Repeats"
      },
      {
        "value": "Fewer",
        "label": "Complaints"
      }
    ]
  },
  {
    "name": "Appliance seller",
    "sub": "Éxito — home appliances",
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers arranged on slatted wooden shelving",
    "gallery": "Garantía up front",
    "challenge": "Appliances sold on specifications while installation and warranty questions killed conversion.",
    "services": "Content rebuild, service terms and regional delivery planning.",
    "strategy": "Garantía, installation and lead times by city stated before checkout.",
    "result": "Fewer cancellations and calmer peak weeks.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Cancellations"
      },
      {
        "value": "Clearer",
        "label": "Garantía"
      },
      {
        "value": "Honester",
        "label": "Lead times"
      }
    ]
  },
  {
    "name": "Fashion range",
    "sub": "Éxito — general merchandise",
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing packed into a box ready for delivery or return",
    "gallery": "Seasonal, not permanent",
    "challenge": "A static catalogue ignoring Día de la Madre, Amor y Amistad and Navidad.",
    "services": "Colombian Spanish copy, sizing and a promotion calendar.",
    "strategy": "Ranges and stock timed to the moments Colombians actually buy for.",
    "result": "Better sell-through without permanent discounting.",
    "metrics": [
      {
        "value": "Better",
        "label": "Sell-through"
      },
      {
        "value": "Timed",
        "label": "Promotions"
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
    <div className="exi-card-head">
      <span className="exi-tile exi-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="exi-list-card">
      <div className="exi-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ExitoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero exi-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Éxito Seller Management</Pill>
              <h1>Éxito Seller Management for Colombia's Grocery and Retail Shopper</h1>
              <p className="lead">Éxito is where Colombia buys the weekly shop and the washing machine in the same basket. Grupo Éxito's marketplace extends a hypermarket Colombians already trust, so grocery habits, Puntos Colombia loyalty and general merchandise sit side by side — and a seller is judged against that retail standard, not against a classifieds feed. Curated onboarding, a Colombian NIT, Spanish content, COP pricing that respects local promotion culture and delivery across Andean geography decide whether the channel works. We manage Éxito as Colombian retail, grocery logic included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row exi-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Éxito audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="exi-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/cs-verdano-hero.webp"
                  alt="Packaged food products displayed on a retail shelf"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="exi-hero-stats">
                {heroStats.map((s) => (
                  <div className="exi-hero-stat" key={s.label}>
                    <span className="exi-hero-stat-icon">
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
      <section className="section exi-page">
        <div className="container">
          <div className="exi-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Éxito seller challenges we solve</h2>
            <p className="lead">Most stalled sellers here have a fit, compliance or logistics problem dressed up as a marketing one. A retail shopper comparing you with the retailer's own range will forgive a plain listing; they will not forgive a broken promise.</p>
          </div>
          <div className="exi-prob-grid">
            {problems.map((pr) => (
              <article className="exi-prob-card" key={pr.title}>
                <span className="exi-tile exi-tile-orange exi-tile-lg">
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
      <section className="section section-soft exi-page">
        <div className="container">
          <div className="exi-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Éxito services</h2>
            <p className="lead">Eight services in the order this channel judges you: approval and compliance, a curated catalogue, then discovery, selective retail media and service.</p>
          </div>
          <div className="exi-services-grid">
            {services.map((sv) => (
              <article className="exi-service-card" key={sv.num}>
                <p className="exi-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="exi-closing">Selling through other marketplaces, delivery apps and your own store too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft exi-page">
        <div className="container">
          <div className="exi-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Colombia retail account management</h2>
            <p className="lead">Daily operations for a curated marketplace — stock, prices, dispatch, returns and Spanish service to the retailer's standard.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="exi-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with an approval and compliance gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section exi-page">
        <div className="container">
          <div className="exi-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listings, catalogue and compliance optimization</h2>
            <p className="lead">Specifications, sizes, dimensions, warranties and terms are the listing. In curated retail, missing detail is not a conversion leak; it is the return, scheduled.</p>
          </div>
          <div className="exi-ops-grid">
            {catalogCards.map((c) => (
              <article className="exi-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="exi-closing">On many catalogues we review, the real delivery and warranty terms live only in the seller's head. Putting them in the Spanish listing is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft exi-page">
        <div className="container">
          <div className="exi-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Éxito search and retail visibility</h2>
            <p className="lead">Discovery is Spanish search, categories, filters and the retailer's own merchandising. Words must match how shoppers in Colombia actually look.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="exi-closing">Retailer search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  exi-page">
        <div className="container">
          <div className="exi-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Éxito retail media and paid visibility</h2>
            <p className="lead">Paid visibility here means sponsored placement and campaign slots, not a media plan. Stock, price and the first photograph usually beat spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="exi-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, restraint is the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft exi-page">
        <div className="container">
          <div className="exi-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product photography and creative</h2>
            <p className="lead">Photographs must meet a retail standard and show the actual product. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="exi-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="exi-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="exi-bullets-card">
            <div className="exi-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="exi-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section exi-page exi-navy">
        <div className="container">
          <div className="exi-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from comparison to order</h2>
            <p className="lead">You sit beside the retailer's own range, so conversion is earned: the right lines, a local price, complete detail and a delivery promise that holds.</p>
          </div>
          <div className="exi-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="exi-journey-item">
                <h4 className="exi-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right exi-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="exi-conv-grid">
            {conversionCards.map((c) => (
              <article className="exi-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list exi-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="exi-closing exi-closing-navy">A fairly priced line in stock locally is worth more than a proud price and a late container. Detail and service quietly out-earn retail media.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  exi-page">
        <div className="container">
          <div className="exi-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Performance
            </Pill>
            <h2>Operations, service and seller performance</h2>
            <p className="lead">The monitoring layer. Rejections, late orders, returns and complaints affect standing far more than view counts.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section exi-page">
        <div className="container">
          <div className="exi-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Seasons, campaigns and retail peaks</h2>
            <p className="lead">The calendar runs on Día sin IVA style promotion moments where they run, Día de la Madre, Amor y Amistad, Black Days, Navidad and back-to-school — planned with stock in country and capacity ready.</p>
          </div>
          <div className="exi-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="exi-timeline-item">
                <h4 className="exi-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right exi-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="exi-ops-grid">
            {campaignCards.map((c) => (
              <article className="exi-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="exi-closing">Retail peaks are won on stock and slots decided weeks earlier, not on discounts invented during the rush in Colombia.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft exi-page">
        <div className="container">
          <div className="exi-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Éxito growth process</h2>
            <p className="lead">Six steps, with approval and compliance deliberately first. Photographing a range the retailer has not accepted is money spent in the wrong order.</p>
          </div>
          <div className="exi-steps-grid">
            {steps.map((st) => (
              <article className="exi-step-card" key={st.num}>
                <p className="exi-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="exi-closing">Promoting an unapproved or non-compliant listing only gets it rejected faster. Approval and evidence come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section exi-page">
        <div className="container">
          <div className="exi-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Éxito services by business goal</h2>
            <p className="lead">Start from the outcome: a lawful approval, a curated launch, or fewer returns that should never have happened.</p>
          </div>
          <div className="exi-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`exi-compare-row${i % 2 === 1 ? " exi-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft exi-page">
        <div className="container">
          <div className="exi-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Éxito</h2>
            <p className="lead">Eight reasons you can check. Ask us what we would refuse to list on Éxito, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="exi-why-grid">
            {whyUs.map((w) => (
              <article className="exi-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section exi-page">
        <div className="container">
          <div className="exi-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Éxito results and case studies</h2>
            <p className="lead">Three illustrative engagement patterns for grocery and pantry, appliances, electronics, home, fashion, beauty, sport and children's goods in Colombia — directional outcomes only, never guaranteed sales, prices or approval. Full write-ups on the case studies page.</p>
          </div>
          <div className="exi-case-grid">
            {cases.map((c) => (
              <article className="exi-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="exi-case-sub">{c.sub}</p>
                <Image className="exi-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="exi-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="exi-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="exi-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="exi-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="exi-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="exi-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="exi-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row exi-case-btns">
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
      <section className="section exi-page">
        <div className="container">
          <div className="exi-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Éxito FAQs</h2>
            <p className="lead">Eight questions that come up in most Éxito conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section exi-page final-cta-blue exi-cta">
        <div className="container">
          <h2>Sell where Colombia does the weekly shop</h2>
          <p className="lead">Book an Éxito audit. We will review Grupo Éxito fit, NIT and entity readiness, INVIMA and labelling, Colombian Spanish content, COP promotion pricing, grocery discipline and regional delivery, and tell you which lines belong here and which do not — whether or not you hire us.</p>
          <div className="btn-row exi-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Éxito audit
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
