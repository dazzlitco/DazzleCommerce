import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "XXXLutz Seller Management Agency | Furniture DACH & Central Europe",
  description: "XXXLutz seller management for furniture brands in DACH and Central Europe: curated supplier approval, German catalogue data, bulky delivery, assembly, returns and seasonal campaigns.",
  alternates: { canonical: "https://dazzlecommerce.com/xxxlutz-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/xxxlutz-seller-management/",
    siteName: "Dazzle Commerce",
    title: "XXXLutz Seller Management Agency | Furniture DACH & Central Europe",
    description: "XXXLutz seller management for furniture brands in DACH and Central Europe: curated supplier approval, German catalogue data, bulky delivery, assembly, returns and seasonal campaigns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "XXXLutz Seller Management Agency | Furniture DACH & Central Europe",
    description: "XXXLutz seller management for furniture brands in DACH and Central Europe: curated supplier approval, German catalogue data, bulky delivery, assembly, returns and seasonal campaigns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};


const faqs: Faq[] = [
  {
    "q": "Can any furniture brand sell through XXXLutz?",
    "a": "No. XXXLutz curates its assortment and supplier approval, range fit and service capability decide whether a line is taken on, country by country. We prepare the supplier and catalogue case properly, but approval and timing are the retailer's decision and never guaranteed."
  },
  {
    "q": "Is this a marketplace account or a supplier relationship?",
    "a": "Treat it as a retailer relationship unless your agreed route says otherwise. Buying, content, delivery and promotion expectations follow XXXLutz's model in that country, which is why we verify terms before building feeds or forecasts."
  },
  {
    "q": "How do commercial terms work?",
    "a": "Expect negotiated margin or commission structures by category, plus delivery, assembly, damage, returns, content and promotional investment. There is no universal published rate to plan from; we model the terms you are actually offered, by country and product size."
  },
  {
    "q": "What differs across DACH and Central Europe?",
    "a": "Language and usage, VAT and customs for Switzerland, labelling, packaging EPR, carrier networks, assembly capacity and range decisions. Germany, Austria and Switzerland share a language, not an operation."
  },
  {
    "q": "Who delivers and assembles?",
    "a": "Whatever your agreement specifies — retailer, partner or seller — it must be defined per category: appointment, room of choice, assembly, packaging removal, old-item handling and returns collection. Vague service promises are where furniture ratings go to die."
  },
  {
    "q": "What compliance and evidence is needed?",
    "a": "GPSR and safety information, substantiated timber and materials claims, textile and care labelling, energy labels where relevant, local-language instructions, packaging EPR and WEEE, plus Swiss requirements if Switzerland is in scope."
  },
  {
    "q": "Who owns the catalogue and relationship?",
    "a": "Your business owns its product data, imagery and supplier relationship. We operate with granted access and document range, pricing and service decisions for handover."
  },
  {
    "q": "Can you run XXXLutz beside home24 and OTTO?",
    "a": "Yes, from one governed furniture data set, with range, pricing and sale timing managed so channels do not undermine each other or store commitments."
  }
];
const heroStats = [
  {
    "icon": "fa-solid fa-couch",
    "value": "Furniture",
    "label": "Showroom expectations"
  },
  {
    "icon": "fa-solid fa-handshake",
    "value": "Curated",
    "label": "Supplier approval"
  },
  {
    "icon": "fa-solid fa-map-location-dot",
    "value": "DACH + CEE",
    "label": "Country by country"
  },
  {
    "icon": "fa-solid fa-truck-ramp-box",
    "value": "Assembly",
    "label": "Service planned first"
  }
];
const heroChecks = [
  "Curated supplier route, honestly: XXXLutz chooses its ranges and partners — we build the case, nobody can guarantee approval",
  "Showroom-grade data: dimensions, fabrics, finishes, configuration options and care detail a salesperson would not have to apologise for",
  "Delivery, assembly, old-furniture and returns expectations costed by country before sale prices are promised"
];
type ProblemCard = { icon: string; title: string; body: string };
const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Marketplace pitch to a retailer",
    "body": "Approaching XXXLutz like an open listing site instead of a curated furniture range with buyers."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Supplier case without service",
    "body": "Products presented with no delivery, assembly, spare-part or returns capability behind them."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Configuration data broken",
    "body": "Sofa elements, wardrobe interiors and bed sizes that do not combine the way shoppers configure them."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Fabric and finish distrust",
    "body": "Small swatches, no weave or grain close-ups, and shade names that mean different things per line."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Dimensions without access",
    "body": "No packed size, stairwell or door guidance on wardrobes, sofas and box-spring beds."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "DACH treated as one market",
    "body": "German VAT, labels and delivery stretched over Austria and non-EU Switzerland."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Central Europe as translation",
    "body": "Czech, Slovak, Hungarian or other local copy treated as a word swap, not a market."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Assembly cost discovered late",
    "body": "Two-person delivery and fitting time missing from the price until the first promotion."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Damage and parts chaos",
    "body": "No spare legs, hinges or covers, so small transit damage becomes a full return."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Sale calendar missed",
    "body": "Stock and content ready after January sales or spring garden demand has peaked."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Mattress claims unsubstantiated",
    "body": "Firmness, materials and health-adjacent claims with no evidence file behind them."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Showroom and online conflict",
    "body": "Online prices and promises set with no regard for store range or advice-led selling."
  }
];
type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };
const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "XXXLutz Seller & Partner Management",
    "body": "Readiness, range planning and the trading rhythm in Germany, Austria, Switzerland and Central Europe, starting with curated supplier approval, range fit and service capability.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalogue & Product Data",
    "body": "Titles, attributes, imagery and service information for upholstery, beds and mattresses, wardrobes, dining, kitchens and appliances where ranged, lighting, carpets, garden furniture and home accessories."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "XXXLutz SEO & Discovery",
    "body": "Research built on German and local-language room, style, material and dimension terms, including Austrian and Swiss usage where it differs.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Campaigns & Promotions",
    "body": "Planned around retailer sale events, category campaigns and catalogue visibility agreed with the buying team, and judged on net margin rather than headline revenue.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Season & Peak Planning",
    "body": "January furniture sales, spring garden and moving season, summer promotions, autumn living and lighting, Black Friday and pre-Christmas delivery cut-offs — stock, content and capacity committed before demand arrives."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery that survives comparison in front of households buying considered furniture with delivery and service attached.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Work",
    "body": "Clarity on appointment window, floor and lift access, assembly, packaging and old-item handling, and returns collection, plus attachment that completes the purchase.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through, damage and returns by line, plus a route across home24, OTTO, Amazon.de, regional furniture retailers and your own DACH store.",
    "href": "/ecommerce-marketing/"
  }
];
type OpsCard = { icon: string; title: string; items: string[] };
const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword and category research from German and local-language room, style, material and dimension terms, including Austrian and Swiss usage where it differs",
      "Competitor range, price and service analysis in your category",
      "Compliance mapping before data is written: EU GPSR and product-safety information, timber and materials claims, textile and care labelling, chemical and flammability rules where they apply, energy labels, local-language instructions, packaging EPR, WEEE and Swiss rules where Switzerland is in scope"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and the size or specification households buying considered furniture with delivery and service attached filter by",
      "Complete detail on configuration and variant logic, exact dimensions, fabric and leather detail, finish, weight, packed size, assembly and care",
      "Appointment window, floor and lift access, assembly, packaging and old-item handling, and returns collection explained up front, not in a footnote",
      "Copy written for this platform and language, never copied from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers choose — size, colour, finish, pack or configuration",
      "Category placement matched to how XXXLutz organises the range",
      "Imagery standards held across every variant, not only the hero line",
      "Core lines, seasonal heroes and clearance kept architecturally separate"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through by line, variant, size and price band",
      "Returns and damage reasons fed back into listing fixes",
      "End-of-season markdown and re-presentation on a calendar",
      "Documented update cycle, so data does not rot between campaigns"
    ]
  }
];
const operationsLists: string[][] = [
  [
    "Partner management — readiness file, range and brand presentation for XXXLutz",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across Germany, Austria, Switzerland and Central Europe"
  ],
  [
    "Customer service coordination within XXXLutz response standards",
    "Operational monitoring — the delivery and assembly model agreed with the retailer — appointment, room of choice, assembly, packaging removal and returns defined per category and country",
    "Returns, damage and root-cause tracking by product"
  ],
  [
    "Campaign and promotion maintenance",
    "Reporting on sell-through, returns and net margin",
    "Weekly optimisation queue, prioritised by revenue and rating risk"
  ]
];
const organicLists: string[][] = [
  [
    "Research from German and local-language room, style, material and dimension terms, including Austrian and Swiss usage where it differs",
    "Titles with product, size and material terms up front",
    "Attribute completeness, because filters are search"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids and apps",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position in Germany, Austria, Switzerland and Central Europe, delivery and service included",
    "Seasonal content refreshed ahead of peak, not during it",
    "Competitor tracking across adjacent channels"
  ]
];
const paidLists: string[][] = [
  [
    "Offer construction by margin, stock depth and size curve",
    "Visibility planned around retailer sale events, category campaigns and catalogue visibility agreed with the buying team",
    "Bundles that attach the accessories, care or matching pieces"
  ],
  [
    "Timing built around January furniture sales, spring garden and moving season, summer promotions, autumn living and lighting, Black Friday and pre-Christmas delivery cut-offs",
    "Retail-grade creative and copy for every event",
    "Launch and campaign support separated from evergreen trading"
  ],
  [
    "Discount depth modelled against fees, VAT, freight, damage and returns",
    "Budget split across XXXLutz and adjacent channels",
    "Promotion measured on net margin and stock cleared, not applause"
  ]
];
const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch, appointment and delivery performance tracking"
  ],
  [
    "Returns and damage tracking with cause analysis",
    "Stock, size-curve and sell-through monitoring",
    "Pricing monitoring across Germany, Austria, Switzerland and Central Europe competitors"
  ],
  [
    "Compliance maintenance: EU GPSR and product-safety information, timber and materials claims, textile and care labelling, chemical and flammability rules where they apply, energy labels, local-language instructions, packaging EPR, WEEE and Swiss rules where Switzerland is in scope",
    "Peak, campaign and cut-off calendar awareness",
    "An exception list you can act on, not a data dump"
  ]
];
type CreativeTile = { img: string; alt: string; title: string };
const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-acquisition.webp",
    "alt": "Moody living room with sofas, timber and stone finishes",
    "title": "Showroom room sets"
  },
  {
    "img": "/images/usa-ind-home.webp",
    "alt": "Grey sofa beside floor-to-ceiling city windows",
    "title": "Urban living scale"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Kitchen with red cookware on the hob and open shelves",
    "title": "Kitchen context"
  },
  {
    "img": "/images/aliexpress-tile-lifestyle.webp",
    "alt": "Armchairs by a fireplace in a timber cabin room",
    "title": "Comfort & season"
  },
  {
    "img": "/images/ebay-tile-lifestyle.webp",
    "alt": "Pump bottles and folded towels with blossom stems",
    "title": "Bathroom & care"
  },
  {
    "img": "/images/b2b-hero.webp",
    "alt": "Warehouse aisle of racked cartons with a forklift",
    "title": "Range availability"
  },
  {
    "img": "/images/b2b-conversion.webp",
    "alt": "Three people reviewing documents at a meeting table",
    "title": "Supplier planning"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "Phone, mouse and stylus on a desk beside a keyboard",
    "title": "Configuration data"
  }
];
const creativeLists: string[][] = [
  [
    "Hero imagery at believable scale for upholstery, beds and mattresses, wardrobes, dining, kitchens and appliances where ranged, lighting, carpets, garden furniture and home accessories",
    "Dimension, size and configuration graphics that prevent returns",
    "What's-included, pack-count and assembly or care visuals",
    "Lifestyle context for households buying considered furniture with delivery and service attached"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Campaign creative for January sales and spring garden season",
    "Brand presentation held to XXXLutz standard",
    "Short clips where movement, assembly or fit sells the line"
  ]
];
const journeyLabels = ["Intent","Discovery","Delivery check","Repeat purchase"];
type ConversionCard = { title: string; items: string[] };
const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ranges in Germany, Austria, Switzerland and Central Europe, service included",
      "Core lines beside seasonal or campaign heroes",
      "Promotion depth decided in advance, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid and app comparison",
      "Clarity on configuration and variant logic, exact dimensions, fabric and leather detail, finish, weight, packed size, assembly and care",
      "Availability and lead times kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings protected by responsive, local-language care",
      "Appointment window, floor and lift access, assembly, packaging and old-item handling, and returns collection stated before purchase",
      "Returns made simple, visible and costed"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges customers come back for",
      "Matching pieces, care products and the next room in the home",
      "Habit built on reliability, not only discounts"
    ]
  }
];
const campaignTimeline = ["Plan","Range & compliance","Catalogue ready","Season launch","Peak","Post-peak"];
const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The XXXLutz Calendar",
    "items": [
      "January furniture sales, spring garden and moving season, summer promotions, autumn living and lighting, Black Friday and pre-Christmas delivery cut-offs, planned ahead",
      "Ranges and quantities built around each moment",
      "Stock, carrier and service capacity booked against peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offers with modelled net margin and substantiated reference prices",
      "Markdown cadence by line and size, not blanket cuts",
      "Channel price monitoring during every event"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for the window that matters",
      "Imagery, data and titles refreshed before peak",
      "New lines introduced inside traffic, not after it"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Peak",
    "items": [
      "Net margin after fees, VAT, freight, damage and returns",
      "Sell-through and leftover quality, honestly reviewed",
      "Learnings written into the next season or campaign"
    ]
  }
];
type Step = { num: string; title: string; body: string };
const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Readiness, curated supplier approval, range fit and service capability, catalogue, pricing, imagery, fulfilment and returns in Germany, Austria, Switzerland and Central Europe. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Category, keyword and competitor research, plus a margin model with fees, VAT, freight, damage and returns inside it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around January furniture sales, spring garden and moving season, summer promotions, autumn living and lighting, Black Friday and pre-Christmas delivery cut-offs, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix data, imagery, compliance and service information before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to the windows shoppers actually buy in."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery, damage and returns monitored weekly, then more categories, countries or channels."
  }
];
const fitRows = [
  {
    "goal": "Get ready and launch",
    "fit": "Readiness case and compliance file: EU GPSR and product-safety information, timber and materials claims, textile and care labelling, chemical and flammability rules where they apply, energy labels, local-language instructions, packaging EPR, WEEE and Swiss rules where Switzerland is in scope."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue work on configuration and variant logic, exact dimensions, fabric and leather detail, finish, weight, packed size, assembly and care, imagery and service clarity."
  },
  {
    "goal": "Improve discovery",
    "fit": "XXXLutz search, category placement and attribute completeness."
  },
  {
    "goal": "Sell more at a healthy margin",
    "fit": "Data and presentation first, promotions second, discount last."
  },
  {
    "goal": "Win the season",
    "fit": "Stock, content and capacity planning for January sales and spring garden season."
  },
  {
    "goal": "Protect ratings",
    "fit": "Local-language care, honest lead times and delivery promises kept."
  },
  {
    "goal": "Clear aged or seasonal stock",
    "fit": "Markdown cadence, bundles and the right campaign or outlet route."
  },
  {
    "goal": "Expand beyond XXXLutz",
    "fit": "One catalogue plan across XXXLutz, home24, OTTO, Amazon.de, regional furniture retailers and your own DACH store."
  }
];
const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Shopper-Specific Work",
    "body": "We build for households buying considered furniture with delivery and service attached, not generic marketplace traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Curated supplier approval, range fit and service capability are real gates on XXXLutz; we say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Product data, language and service information treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Ratings Protected",
    "body": "Delivery, damage and returns monitored weekly, because service decides standing."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "January furniture sales, spring garden and moving season, summer promotions, autumn living and lighting, Black Friday and pre-Christmas delivery cut-offs planned well ahead."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Decisions",
    "body": "Sell-through, size curves, damage and returns reasons drive the queue."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, VAT, freight and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "XXXLutz alongside home24, OTTO, Amazon.de, regional furniture retailers and your own DACH store, with pricing kept in harmony."
  }
];
type CaseStudy = { name: string; href?: string; sub: string; img: string; alt: string; gallery: string; challenge: string; services: string; strategy: string; result: string; metrics: { value: string; label: string }[] };
const cases: CaseStudy[] = [
  {
    "name": "Upholstery supplier",
    "sub": "XXXLutz — living & sofas",
    "img": "/images/conversion-rate-optimization-luxury-comforts.webp",
    "alt": "Green sofa and red curtains in a styled apartment",
    "gallery": "Supplier case rebuild",
    "challenge": "A good sofa range pitched as a catalogue dump, with broken element logic and no assembly or parts story.",
    "services": "Range case, configuration data and service model.",
    "strategy": "Curate the range to the retailer's gaps, fix variants and fabrics, document delivery and spare parts.",
    "result": "A buyer-ready case instead of a feed.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Range fit"
      },
      {
        "value": "Fewer",
        "label": "Data errors"
      },
      {
        "value": "Steadier",
        "label": "Service"
      }
    ]
  },
  {
    "name": "Bedroom and wardrobe brand",
    "sub": "XXXLutz — bedroom",
    "img": "/images/international-ecommerce-expansion-operations.webp",
    "alt": "Aerial view of a large logistics and warehouse complex",
    "gallery": "DACH delivery economics",
    "challenge": "One German delivery price was covering Austria and Switzerland, and wardrobes were failing on access.",
    "services": "Pricing, logistics and localisation.",
    "strategy": "Country landed-cost models, packed-size and access guidance, assembly capacity by region.",
    "result": "Promotions that stay profitable outside Germany.",
    "metrics": [
      {
        "value": "Healthier",
        "label": "Net margin"
      },
      {
        "value": "Fewer",
        "label": "Failed deliveries"
      },
      {
        "value": "Clearer",
        "label": "Lead times"
      }
    ]
  },
  {
    "name": "Garden furniture range",
    "sub": "XXXLutz — garden & outdoor",
    "img": "/images/uk-ind-home.webp",
    "alt": "Sofas in a glass room looking onto a green garden",
    "gallery": "Spring season readiness",
    "challenge": "Garden stock and imagery landed after the season opened, with materials claims nobody had evidenced.",
    "services": "Seasonal planning, creative and compliance.",
    "strategy": "Commit stock a season ahead, substantiate timber and fabric claims, build room-and-terrace imagery.",
    "result": "Ready for spring instead of chasing it.",
    "metrics": [
      {
        "value": "Earlier",
        "label": "Peak readiness"
      },
      {
        "value": "Higher",
        "label": "Conversion"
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
    <div className="xxx-card-head">
      <span className="xxx-tile xxx-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="xxx-list-card">
      <div className="xxx-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function XxxlutzSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero xxx-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">XXXLutz Seller Management</Pill>
              <h1>XXXLutz Seller Management for Furniture and Home Brands</h1>
              <p className="lead">XXXLutz is a furniture retailer first: shoppers in Germany, Austria, Switzerland and Central Europe arrive expecting showroom ranges, advice, delivery and assembly — not an open marketplace free-for-all. Supplier and online assortment is curated, approval sits with the retailer, and terms differ by country and category. We prepare the supplier case, German and local-language catalogue and bulky service model to that standard, and say plainly where a range is not yet ready for it.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row xxx-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a XXXLutz audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="xxx-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-insight-retention.webp"
                  alt="Living room with an orange sofa and tropical wall panels"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="xxx-hero-stats">
                {heroStats.map((s) => (
                  <div className="xxx-hero-stat" key={s.label}>
                    <span className="xxx-hero-stat-icon">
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
      <section className="section xxx-page">
        <div className="container">
          <div className="xxx-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>XXXLutz seller challenges we solve</h2>
            <p className="lead">On XXXLutz, curated supplier approval, range fit and service capability come before price. These are the twelve faults that most often stall a range in Germany, Austria, Switzerland and Central Europe — most of them visible in the data, the service promise or the stock plan long before a shopper complains.</p>
          </div>
          <div className="xxx-prob-grid">
            {problems.map((pr) => (
              <article className="xxx-prob-card" key={pr.title}>
                <span className="xxx-tile xxx-tile-orange xxx-tile-lg">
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
      <section className="section section-soft xxx-page">
        <div className="container">
          <div className="xxx-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our XXXLutz services</h2>
            <p className="lead">Eight services covering the whole XXXLutz operation for upholstery, beds and mattresses, wardrobes, dining, kitchens and appliances where ranged, lighting, carpets, garden furniture and home accessories. Readiness, language, catalogue depth and fulfilment gate everything else, so that is where we start.</p>
          </div>
          <div className="xxx-services-grid">
            {services.map((sv) => (
              <article className="xxx-service-card" key={sv.num}>
                <p className="xxx-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="xxx-closing">Selling elsewhere in Germany, Austria, Switzerland and Central Europe too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft xxx-page">
        <div className="container">
          <div className="xxx-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>XXXLutz account &amp; partner management</h2>
            <p className="lead">The unglamorous daily work: availability, appointments, damage, returns and local-language service. In this category, reliability is a ranking factor and a margin line at once.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="xxx-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to XXXLutz and its service standards.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section xxx-page">
        <div className="container">
          <div className="xxx-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalogue optimisation</h2>
            <p className="lead">Catalogue work is front-loaded here, because XXXLutz standards and comparison with established ranges judge the listing before households buying considered furniture with delivery and service attached do.</p>
          </div>
          <div className="xxx-ops-grid">
            {catalogCards.map((c) => (
              <article className="xxx-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="xxx-closing">On many ranges we review, most listings never explain appointment window, floor and lift access, assembly, packaging and old-item handling, and returns collection. Fixing that is usually free conversion and fewer complaints.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft xxx-page">
        <div className="container">
          <div className="xxx-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>XXXLutz search &amp; organic visibility</h2>
            <p className="lead">Discovery on XXXLutz mixes search, category filters, campaigns and seasonal moments. Keywords alone address one of four; attributes, imagery and ratings do the rest.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="xxx-closing">Platform search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  xxx-page">
        <div className="container">
          <div className="xxx-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>XXXLutz campaigns &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on retailer sale events, category campaigns and catalogue visibility agreed with the buying team. Timing them to January sales and spring garden season matters more than spending harder in a quiet week.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="xxx-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft xxx-page">
        <div className="container">
          <div className="xxx-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside established XXXLutz ranges. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="xxx-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="xxx-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="xxx-bullets-card">
            <div className="xxx-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="xxx-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section xxx-page xxx-navy">
        <div className="container">
          <div className="xxx-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; performance optimisation</h2>
            <p className="lead">You do not control checkout, so optimisation means everything upstream — and on XXXLutz, service clarity, price and trust do much of the selling.</p>
          </div>
          <div className="xxx-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="xxx-journey-item">
                <h4 className="xxx-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right xxx-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="xxx-conv-grid">
            {conversionCards.map((c) => (
              <article className="xxx-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list xxx-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="xxx-closing xxx-closing-navy">A brand that only trades on discounts quietly trains shoppers to wait. Building reliable, full-price visibility with households buying considered furniture with delivery and service attached is often worth more than deeper cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  xxx-page">
        <div className="container">
          <div className="xxx-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance, damage and returns outcomes affect buyer trust and partner standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section xxx-page">
        <div className="container">
          <div className="xxx-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">The calendar concentrates around January furniture sales, spring garden and moving season, summer promotions, autumn living and lighting, Black Friday and pre-Christmas delivery cut-offs. Planning range, quantities and capacity around those windows decides a large share of the year.</p>
          </div>
          <div className="xxx-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="xxx-timeline-item">
                <h4 className="xxx-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right xxx-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="xxx-ops-grid">
            {campaignCards.map((c) => (
              <article className="xxx-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="xxx-closing">Peak moments are won on catalogue, stock and capacity preparation, not last-minute price cuts. Treating January sales and spring garden season as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft xxx-page">
        <div className="container">
          <div className="xxx-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our XXXLutz growth process</h2>
            <p className="lead">Six steps, with curated supplier approval, range fit and service capability at the front, because nothing else can start until products are approved, compliant and shoppable in the right language.</p>
          </div>
          <div className="xxx-steps-grid">
            {steps.map((st) => (
              <article className="xxx-step-card" key={st.num}>
                <p className="xxx-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="xxx-closing">Promoting a thin or untranslated catalogue harder is the most common wasted effort here. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section xxx-page">
        <div className="container">
          <div className="xxx-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>XXXLutz services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these rows, not eight.</p>
          </div>
          <div className="xxx-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`xxx-compare-row${i % 2 === 1 ? " xxx-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft xxx-page">
        <div className="container">
          <div className="xxx-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for XXXLutz</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="xxx-why-grid">
            {whyUs.map((w) => (
              <article className="xxx-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section xxx-page">
        <div className="container">
          <div className="xxx-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>XXXLutz results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for upholstery, beds and mattresses, wardrobes, dining, kitchens and appliances where ranged, lighting, carpets, garden furniture and home accessories in Germany, Austria, Switzerland and Central Europe — directional outcomes, not guaranteed results. Full write-ups on the case studies page.</p>
          </div>
          <div className="xxx-case-grid">
            {cases.map((c) => (
              <article className="xxx-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="xxx-case-sub">{c.sub}</p>
                <Image className="xxx-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="xxx-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="xxx-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="xxx-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="xxx-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="xxx-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="xxx-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="xxx-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row xxx-case-btns">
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
      <section className="section xxx-page">
        <div className="container">
          <div className="xxx-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>XXXLutz FAQs</h2>
            <p className="lead">Eight questions that come up in most XXXLutz conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section xxx-page final-cta-blue xxx-cta">
        <div className="container">
          <h2>Find out what your brand could do on XXXLutz</h2>
          <p className="lead">Book a XXXLutz audit. We will review readiness, range fit, catalogue and language, pricing, imagery, fulfilment, damage and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row xxx-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a XXXLutz audit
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
