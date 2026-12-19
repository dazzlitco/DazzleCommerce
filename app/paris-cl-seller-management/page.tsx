import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Paris.cl Seller Management | Chile Marketplace Agency",
  description: "Paris.cl seller management in Chile: curated Cencosud department-store marketplace, Spanish listings, RUT and local entity checks, CLP pricing, Cyber events and Chilean logistics.",
  alternates: { canonical: "https://dazzlecommerce.com/paris-cl-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/paris-cl-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Paris.cl Seller Management | Chile Marketplace Agency",
    description: "Paris.cl seller management in Chile: curated Cencosud department-store marketplace, Spanish listings, RUT and local entity checks, CLP pricing, Cyber events and Chilean logistics.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paris.cl Seller Management | Chile Marketplace Agency",
    description: "Paris.cl seller management in Chile: curated Cencosud department-store marketplace, Spanish listings, RUT and local entity checks, CLP pricing, Cyber events and Chilean logistics.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Paris.cl open to any seller?",
    "a": "No. It is Cencosud's curated department-store marketplace in Chile. Seller, brand and assortment approval come first, and some categories may simply be closed or covered by Paris's own buying team."
  },
  {
    "q": "Do we need a Chilean company and RUT?",
    "a": "In practice, expect local entity, RUT, invoicing and banking requirements, or a local partner structure. We verify current onboarding terms before any catalogue work begins."
  },
  {
    "q": "How do fees generally work?",
    "a": "Typically category commission plus any campaign, retail-media or logistics costs you opt into. Rates vary by category and agreement, so we model your actual terms rather than quoting a headline number."
  },
  {
    "q": "What sells well beside a department store?",
    "a": "Brands and ranges that fit Paris shoppers: fashion, home, beauty, appliances, electronics, sport and children's goods with presentation to match. Undifferentiated imports usually do not."
  },
  {
    "q": "Must listings be in Spanish?",
    "a": "Yes, and Chilean Spanish at that — despacho, cuotas, tallas and garantía in local usage, with sizes and materials a shopper can act on."
  },
  {
    "q": "Who handles delivery?",
    "a": "It depends on the agreement: seller despacho, retailer-linked logistics or collection options where offered. Regional lead times and bulky-goods handling must be planned, not assumed."
  },
  {
    "q": "Why do Cyber events matter so much?",
    "a": "Cyber Day and Cyber Monday concentrate Chilean online demand. Stock, pricing, staffing and carrier capacity are decided weeks ahead or the event simply exposes the gaps."
  },
  {
    "q": "What compliance catches sellers out?",
    "a": "IVA and invoicing, SERNAC consumer rights, SEC certification for electrical goods, ISP rules for cosmetics and Spanish labelling. We flag them in the audit; local advisers confirm them."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Cencosud",
    "label": "Department-store trust"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Curated",
    "label": "Approval before listings"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Spanish",
    "label": "Chilean, not translated"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Local stock",
    "label": "Despacho that holds"
  }
];

const heroChecks = [
  "Curated, not open: seller and assortment approval, a Chilean entity with RUT and local invoicing are the starting questions, not an afterthought",
  "Spanish written for Chile — sizes, materials, garantías and despacho terms in the words Santiago and regional shoppers actually use",
  "Local logistics planned honestly: Santiago speed is not regional speed, and Cyber Day volume exposes every weak warehouse"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Applying like it is an open marketplace",
    "body": "A generic catalogue sent to a curated department store that buys ranges, not SKUs."
  },
  {
    "icon": "fa-solid fa-id-card",
    "title": "No Chilean entity, no RUT",
    "body": "Foreign stock and foreign invoicing presented as if despacho will sort itself out."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Spanish from another country",
    "body": "Peninsular or machine Spanish that reads wrong to a Chilean shopper in seconds."
  },
  {
    "icon": "fa-solid fa-shirt",
    "title": "Sizing nobody can trust",
    "body": "Fashion listings without Chilean size guidance, fabric or fit — returns by design."
  },
  {
    "icon": "fa-solid fa-couch",
    "title": "Furniture without dimensions",
    "body": "Sofas and wardrobes sold on lifestyle photos, with no measurements or assembly terms."
  },
  {
    "icon": "fa-solid fa-plug",
    "title": "Electrical goods uncertified",
    "body": "Appliances listed before SEC certification and Spanish manuals are settled."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "CLP pricing with no instalment logic",
    "body": "Prices set without regard to cuotas, card promotions or Paris's own comparable range."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Santiago promises, regional reality",
    "body": "One delivery promise for a country thousands of kilometres long."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Cyber Day discovered in Cyber week",
    "body": "Stock, prices and warehouse capacity unplanned for Chile's biggest online events."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns treated as an insult",
    "body": "SERNAC rights and store-return expectations handled slowly and grudgingly."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock that is not in Chile",
    "body": "Listings live while the container is still on the water."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Campaign discount, invisible margin",
    "body": "Commission, discount, freight and returns never modelled together."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Paris.cl Account & Approval Management",
    "body": "Approval first: Cencosud seller approval, a Chilean company with RUT, local bank and invoicing, brand authorisation and an assortment Paris actually wants beside its own ranges, then the daily rhythm of a curated retail account.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalogue Management",
    "body": "Spanish titles, specifications, sizes, materials and terms for fashion, footwear, home and furniture, appliances, electronics, beauty, sport and children's goods."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Paris.cl Search & Discovery",
    "body": "Research built on Chilean Spanish product words, brands, sizes, materials and occasion terms, and the filters retail shoppers actually use.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Retail Media & Paid Visibility",
    "body": "Retail media, sponsored placement and campaign slots where Cencosud offers them — bought only where margin and stock justify it.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaigns & Seasonal Trading",
    "body": "Stock and pricing timed to Cyber Day and Cyber Monday, Fiestas Patrias in September, Día de la Madre, back-to-school in late summer and Navidad, not to a warehouse clear-out alone."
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
      "Price comparison across Santiago, Valparaíso, Concepción, Antofagasta and the regions",
      "Rules mapping: approval, Spanish labelling, SEC electrical certification where it applies, ISP rules for cosmetics and honest garantía terms"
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
    "Account management — approval file and retailer standards in Chile",
    "Listing, price, stock and promotion hygiene",
    "Pricing in Chilean pesos (CLP) against local comparables"
  ],
  [
    "Spanish customer questions answered plainly and fast",
    "Fulfilment: seller or retailer-linked despacho, store collection where offered, and regional lead times that differ sharply from Santiago",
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
    "Campaigns around Cyber Day and Cyber Monday, Fiestas Patrias in September, Día de la Madre, back-to-school in late summer and Navidad",
    "Audience and category chosen before budget",
    "Creative refreshed when a range or season changes"
  ],
  [
    "Fees in the model: category commissions, campaign participation costs and fulfilment or shipping charges where those services are used",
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
    "Compliance: Chilean IVA, boleta and factura invoicing, SERNAC consumer rules and import duties where stock is brought in",
    "Product rules: Spanish labelling, SEC electrical certification where it applies, ISP rules for cosmetics and honest garantía terms",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/can-ind-fashion.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "title": "Fashion"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Home and furniture"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "title": "Electronics"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Beauty"
  },
  {
    "img": "/images/usa-case-kitchenary.webp",
    "alt": "A red enamel pot on a hob in a bright kitchen",
    "title": "Kitchen and appliances"
  },
  {
    "img": "/images/aus-ind-sports.webp",
    "alt": "Athletes training with resistance equipment in a gym",
    "title": "Sport"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery driver unloading boxed furniture from the back of a truck",
    "title": "Bulky despacho"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Folded shirt, wallet, glasses and accessories arranged as a flat lay",
    "title": "Size and detail"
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
  "Paris.cl listing",
  "Cuotas and despacho",
  "Delivery or collection"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price in Chilean pesos (CLP) against local retail, fees included",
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
    "title": "Chile Calendar",
    "items": [
      "Cyber Day and Cyber Monday, Fiestas Patrias in September, Día de la Madre, back-to-school in late summer and Navidad",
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
      "Visibility across Santiago, Valparaíso, Concepción, Antofagasta and the regions",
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
    "body": "Approval fit, entity, tax, compliance, fees and logistics in Chile. You keep the document either way."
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
    "fit": "Approval review first: Cencosud seller approval, a Chilean company with RUT, local bank and invoicing, brand authorisation and an assortment Paris actually wants beside its own ranges. Paris.cl is a curated department-store marketplace, so acceptance, categories and campaign access are Cencosud's decision — never something an agency can promise."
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
    "fit": "Evidence from Santiago, Valparaíso, Concepción, Antofagasta and the regions, in Chilean pesos (CLP)."
  },
  {
    "goal": "Win a season",
    "fit": "Stock ready for Cyber Day and Cyber Monday, Fiestas Patrias in September, Día de la Madre, back-to-school in late summer and Navidad."
  },
  {
    "goal": "Protect service levels",
    "fit": "Dispatch, delivery and returns run to the retailer's standard, weekly."
  },
  {
    "goal": "Stay compliant",
    "fit": "Spanish labelling, SEC electrical certification where it applies, ISP rules for cosmetics and honest garantía terms, plus Chilean IVA, boleta and factura invoicing, SERNAC consumer rules and import duties where stock is brought in."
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
    "body": "We run Paris.cl as curated retail, not as an open marketplace with better lighting."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Approval",
    "body": "Paris.cl is a curated department-store marketplace, so acceptance, categories and campaign access are Cencosud's decision — never something an agency can promise — we say so first."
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
    "name": "Home-goods brand",
    "sub": "Paris.cl — furniture and home",
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "gallery": "Dimensions before lifestyle",
    "challenge": "Attractive furniture generating questions instead of orders, with regional delivery complaints.",
    "services": "Assortment and Spanish listing rebuild, measurement graphics and despacho terms by zone.",
    "strategy": "Fewer, better-presented lines; dimensions, materials, assembly and lead times up front.",
    "result": "Cleaner conversion and fewer delivery disputes.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Listings"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Honester",
        "label": "Lead times"
      }
    ]
  },
  {
    "name": "Fashion label",
    "sub": "Paris.cl — Chilean fashion",
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing packed into a box ready for delivery or return",
    "gallery": "Sizes that reduce returns",
    "challenge": "A translated catalogue with foreign sizing and a returns pile to match.",
    "services": "Chilean Spanish copy, size guidance and seasonal range planning.",
    "strategy": "Core sizes kept in stock for Cyber events, fit and fabric stated plainly.",
    "result": "Better sell-through with returns brought under control.",
    "metrics": [
      {
        "value": "Better",
        "label": "Sell-through"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Ready",
        "label": "Cyber events"
      }
    ]
  },
  {
    "name": "Beauty range",
    "sub": "Paris.cl — beauty",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "gallery": "Compliance, then campaigns",
    "challenge": "Cosmetics ready to list before ISP and labelling questions were answered.",
    "services": "Compliance gate, Spanish content and campaign calendar.",
    "strategy": "Approved lines launched first, bundles built for Día de la Madre and Navidad.",
    "result": "A lawful launch instead of a delisting.",
    "metrics": [
      {
        "value": "Lawful",
        "label": "Launch"
      },
      {
        "value": "Stronger",
        "label": "Bundles"
      },
      {
        "value": "Calmer",
        "label": "Peaks"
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
    <div className="prc-card-head">
      <span className="prc-tile prc-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="prc-list-card">
      <div className="prc-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ParisClSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero prc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Paris.cl Seller Management</Pill>
              <h1>Paris.cl Seller Management for Chile's Department-Store Shopper</h1>
              <p className="lead">Paris.cl is not an open bazaar. It is Cencosud's Chilean department store online, and its marketplace sits beside Paris's own fashion, home, beauty and electronics ranges, in front of shoppers who came for a trusted Chilean retailer, instalment-friendly checkout and a store they can walk into. That adjacency is the prize and the bar: curation, Spanish content that reads Chilean rather than translated, stock actually in Chile and delivery promises that survive the distance from Arica to Punta Arenas. We manage Paris.cl as a curated retail channel, starting with whether your brand belongs there at all.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row prc-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Paris.cl audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="prc-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Rails of colourful garments in a fashion boutique"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="prc-hero-stats">
                {heroStats.map((s) => (
                  <div className="prc-hero-stat" key={s.label}>
                    <span className="prc-hero-stat-icon">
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
      <section className="section prc-page">
        <div className="container">
          <div className="prc-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Paris.cl seller challenges we solve</h2>
            <p className="lead">Most stalled sellers here have a fit, compliance or logistics problem dressed up as a marketing one. A retail shopper comparing you with the retailer's own range will forgive a plain listing; they will not forgive a broken promise.</p>
          </div>
          <div className="prc-prob-grid">
            {problems.map((pr) => (
              <article className="prc-prob-card" key={pr.title}>
                <span className="prc-tile prc-tile-orange prc-tile-lg">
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
      <section className="section section-soft prc-page">
        <div className="container">
          <div className="prc-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Paris.cl services</h2>
            <p className="lead">Eight services in the order this channel judges you: approval and compliance, a curated catalogue, then discovery, selective retail media and service.</p>
          </div>
          <div className="prc-services-grid">
            {services.map((sv) => (
              <article className="prc-service-card" key={sv.num}>
                <p className="prc-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="prc-closing">Selling through other marketplaces, delivery apps and your own store too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft prc-page">
        <div className="container">
          <div className="prc-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Chile retail account management</h2>
            <p className="lead">Daily operations for a curated marketplace — stock, prices, dispatch, returns and Spanish service to the retailer's standard.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="prc-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with an approval and compliance gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section prc-page">
        <div className="container">
          <div className="prc-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listings, catalogue and compliance optimization</h2>
            <p className="lead">Specifications, sizes, dimensions, warranties and terms are the listing. In curated retail, missing detail is not a conversion leak; it is the return, scheduled.</p>
          </div>
          <div className="prc-ops-grid">
            {catalogCards.map((c) => (
              <article className="prc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="prc-closing">On many catalogues we review, the real delivery and warranty terms live only in the seller's head. Putting them in the Spanish listing is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft prc-page">
        <div className="container">
          <div className="prc-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Paris.cl search and retail visibility</h2>
            <p className="lead">Discovery is Spanish search, categories, filters and the retailer's own merchandising. Words must match how shoppers in Chile actually look.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="prc-closing">Retailer search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  prc-page">
        <div className="container">
          <div className="prc-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Paris.cl retail media and paid visibility</h2>
            <p className="lead">Paid visibility here means sponsored placement and campaign slots, not a media plan. Stock, price and the first photograph usually beat spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="prc-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, restraint is the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft prc-page">
        <div className="container">
          <div className="prc-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product photography and creative</h2>
            <p className="lead">Photographs must meet a retail standard and show the actual product. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="prc-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="prc-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="prc-bullets-card">
            <div className="prc-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="prc-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section prc-page prc-navy">
        <div className="container">
          <div className="prc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from comparison to order</h2>
            <p className="lead">You sit beside the retailer's own range, so conversion is earned: the right lines, a local price, complete detail and a delivery promise that holds.</p>
          </div>
          <div className="prc-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="prc-journey-item">
                <h4 className="prc-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right prc-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="prc-conv-grid">
            {conversionCards.map((c) => (
              <article className="prc-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list prc-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="prc-closing prc-closing-navy">A fairly priced line in stock locally is worth more than a proud price and a late container. Detail and service quietly out-earn retail media.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  prc-page">
        <div className="container">
          <div className="prc-head">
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
      <section className="section prc-page">
        <div className="container">
          <div className="prc-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Seasons, campaigns and retail peaks</h2>
            <p className="lead">The calendar runs on Cyber Day and Cyber Monday, Fiestas Patrias in September, Día de la Madre, back-to-school in late summer and Navidad — planned with stock in country and capacity ready.</p>
          </div>
          <div className="prc-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="prc-timeline-item">
                <h4 className="prc-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right prc-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="prc-ops-grid">
            {campaignCards.map((c) => (
              <article className="prc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="prc-closing">Retail peaks are won on stock and slots decided weeks earlier, not on discounts invented during the rush in Chile.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft prc-page">
        <div className="container">
          <div className="prc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Paris.cl growth process</h2>
            <p className="lead">Six steps, with approval and compliance deliberately first. Photographing a range the retailer has not accepted is money spent in the wrong order.</p>
          </div>
          <div className="prc-steps-grid">
            {steps.map((st) => (
              <article className="prc-step-card" key={st.num}>
                <p className="prc-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="prc-closing">Promoting an unapproved or non-compliant listing only gets it rejected faster. Approval and evidence come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section prc-page">
        <div className="container">
          <div className="prc-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Paris.cl services by business goal</h2>
            <p className="lead">Start from the outcome: a lawful approval, a curated launch, or fewer returns that should never have happened.</p>
          </div>
          <div className="prc-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`prc-compare-row${i % 2 === 1 ? " prc-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft prc-page">
        <div className="container">
          <div className="prc-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Paris.cl</h2>
            <p className="lead">Eight reasons you can check. Ask us what we would refuse to list on Paris.cl, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="prc-why-grid">
            {whyUs.map((w) => (
              <article className="prc-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section prc-page">
        <div className="container">
          <div className="prc-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Paris.cl results and case studies</h2>
            <p className="lead">Three illustrative engagement patterns for fashion, footwear, home and furniture, appliances, electronics, beauty, sport and children's goods in Chile — directional outcomes only, never guaranteed sales, prices or approval. Full write-ups on the case studies page.</p>
          </div>
          <div className="prc-case-grid">
            {cases.map((c) => (
              <article className="prc-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="prc-case-sub">{c.sub}</p>
                <Image className="prc-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="prc-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="prc-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="prc-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="prc-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="prc-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="prc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="prc-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row prc-case-btns">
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
      <section className="section prc-page">
        <div className="container">
          <div className="prc-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Paris.cl FAQs</h2>
            <p className="lead">Eight questions that come up in most Paris.cl conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section prc-page final-cta-blue prc-cta">
        <div className="container">
          <h2>Earn a place beside Chile's department store</h2>
          <p className="lead">Book a Paris.cl audit. We will review Cencosud fit, RUT and entity readiness, Chilean Spanish content, CLP and cuotas pricing, compliance, despacho and Cyber-event capacity, and tell you whether Paris.cl, another Chilean channel or your own store should come first — whether or not you hire us.</p>
          <div className="btn-row prc-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Paris.cl audit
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
