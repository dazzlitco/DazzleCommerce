import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "home24 Seller Management Agency | Furniture Marketplace Europe",
  description: "home24 seller management for furniture and home brands in Europe: marketplace catalogue data, room imagery, bulky delivery, damage and returns, country languages and seasonal campaigns.",
  alternates: { canonical: "https://dazzlecommerce.com/home24-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/home24-seller-management/",
    siteName: "Dazzle Commerce",
    title: "home24 Seller Management Agency | Furniture Marketplace Europe",
    description: "home24 seller management for furniture and home brands in Europe: marketplace catalogue data, room imagery, bulky delivery, damage and returns, country languages and seasonal campaigns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "home24 Seller Management Agency | Furniture Marketplace Europe",
    description: "home24 seller management for furniture and home brands in Europe: marketplace catalogue data, room imagery, bulky delivery, damage and returns, country languages and seasonal campaigns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};


const faqs: Faq[] = [
  {
    "q": "What sells well on home24?",
    "a": "Furniture and home lines that complete a room and can be delivered reliably: sofas, beds, storage, dining, lighting, rugs and décor with exact dimensions, honest fabrics and a delivery promise the operation can keep. A beautiful range with weak bulky logistics will struggle regardless of price."
  },
  {
    "q": "Who delivers and collects bulky orders?",
    "a": "Plan from your marketplace terms and category: appointment-based two-person delivery, room of choice, assembly and packaging removal may be seller, partner or carrier responsibilities. We define each line's service level and the returns collection route before launch, not after the first sofa comes back."
  },
  {
    "q": "How do home24 fees work?",
    "a": "Expect category-dependent commission under your commercial terms, plus bulky freight, damage, returns collection, content and promotional investment. In furniture, delivery and returns often matter more than commission, so we model net margin by product size and country."
  },
  {
    "q": "Which countries and languages should we start with?",
    "a": "Start where delivery, returns, VAT and service in the local language already work — often Germany first — then add markets deliberately. Each country needs its own copy, care and safety information, packaging EPR check and carrier economics."
  },
  {
    "q": "What compliance does furniture need in Europe?",
    "a": "GPSR product and responsible-person information, materials and timber claims you can substantiate, textile and care labelling, chemical and flammability rules where applicable, energy labels for lighting, and local-language instructions. Electrical lines add WEEE and related registrations."
  },
  {
    "q": "What makes a furniture listing convert?",
    "a": "Believable room imagery, dimension graphics, fabric close-ups, packed size and door access, assembly time, delivery window and a returns process stated plainly. Shoppers abandon sofas they cannot measure or imagine."
  },
  {
    "q": "Who owns the account and catalogue?",
    "a": "Your business does — seller relationship, product data, imagery, ratings and history. We work with granted access and document feeds, carriers and decisions for handover."
  },
  {
    "q": "Can you run home24 beside OTTO and Amazon.de?",
    "a": "Yes, from one governed furniture data set adapted per channel, with delivery promises and sale pricing kept consistent enough not to undermine any partner."
  }
];
const heroStats = [
  {
    "icon": "fa-solid fa-couch",
    "value": "Furniture",
    "label": "Room-led shopping"
  },
  {
    "icon": "fa-solid fa-map-location-dot",
    "value": "Europe",
    "label": "Country languages"
  },
  {
    "icon": "fa-solid fa-truck-ramp-box",
    "value": "Bulky",
    "label": "Two-person delivery"
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "value": "Returns",
    "label": "Collection planned"
  }
];
const heroChecks = [
  "Furniture economics first: two-person delivery, damage, returns collection and assembly expectations modelled before discount depth is agreed",
  "Catalogue built for the room: exact dimensions, fabric and finish, comfort and care detail, and imagery at believable scale",
  "Germany is not Europe: language, VAT, delivery network, packaging EPR and consumer rules planned country by country"
];
type ProblemCard = { icon: string; title: string; body: string };
const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Sofas sold without scale",
    "body": "No width, depth, seat height or door-access guidance, so the tape measure comes out on delivery day."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Fabric colour distrust",
    "body": "One studio image for every shade, no close-up weave, and returns that were predictable from the listing."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Bulky delivery underpriced",
    "body": "Two-person, appointment delivery costed as a parcel until wardrobes and sofas expose it."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Damage with no playbook",
    "body": "No photo, part, repair or replacement route, so a scratched leg becomes a full collection."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Returns collection ignored",
    "body": "Reverse logistics for beds and sofas left out of the margin model and the customer promise."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Assembly expectations vague",
    "body": "Flat-pack time, tools and two-person needs hidden until the boxes are in the hallway."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "One language for Europe",
    "body": "German copy stretched across markets that search, read care labels and complain in their own language."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "VAT and EPR afterthoughts",
    "body": "Cross-border VAT, packaging EPR and GPSR duties discovered after the range is already priced."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Lead times that drift",
    "body": "Made-to-order and stocked lines shown with the same promise, then cancellations do the damage."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Room imagery missing",
    "body": "Cut-outs with no room, rug or person, so shoppers cannot judge proportion or style."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Sale depth without margin",
    "body": "Black Friday discounts agreed before freight, damage and returns are in the number."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Mattress and textile detail thin",
    "body": "Firmness, composition, care and trial or hygiene terms left for the customer to guess."
  }
];
type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };
const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "home24 Seller & Partner Management",
    "body": "Readiness, range planning and the trading rhythm in Germany and home24's European markets, starting with marketplace approval, furniture service levels and delivery capability.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalogue & Product Data",
    "body": "Titles, attributes, imagery and service information for sofas, beds, wardrobes, dining and living furniture, lighting, rugs, mattresses, garden furniture and décor."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "home24 SEO & Discovery",
    "body": "Research built on local-language room, style, material, colour and dimension terms — including how each country names the same sofa.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Campaigns & Promotions",
    "body": "Planned around seasonal home events, sale windows and sponsored visibility where eligible, and judged on net margin rather than headline revenue.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Season & Peak Planning",
    "body": "January home refresh, spring moving and garden season, summer sales, autumn cosy-home and lighting, Black Friday and pre-Christmas delivery cut-offs — stock, content and capacity committed before demand arrives."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery that survives comparison in front of households furnishing, moving or refreshing a room.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Work",
    "body": "Clarity on delivery window, floor and lift access, room of choice, assembly, packaging removal and returns collection, plus attachment that completes the purchase.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through, damage and returns by line, plus a route across OTTO, Amazon.de, Wayfair and other home retailers, and your own European store.",
    "href": "/ecommerce-marketing/"
  }
];
type OpsCard = { icon: string; title: string; items: string[] };
const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword and category research from local-language room, style, material, colour and dimension terms — including how each country names the same sofa",
      "Competitor range, price and service analysis in your category",
      "Compliance mapping before data is written: EU product safety and GPSR information, timber and materials claims, textile and care labelling, flammability and chemical rules where they apply, energy labels for lighting, local-language instructions, packaging EPR and WEEE for electrical lines"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and the size or specification households furnishing, moving or refreshing a room filter by",
      "Complete detail on overall and seat dimensions, fabric composition and rub or care detail, finish, weight, packed size, assembly time and what fits through the door",
      "Delivery window, floor and lift access, room of choice, assembly, packaging removal and returns collection explained up front, not in a footnote",
      "Copy written for this platform and language, never copied from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers choose — size, colour, finish, pack or configuration",
      "Category placement matched to how home24 organises the range",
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
    "Partner management — readiness file, range and brand presentation for home24",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across Germany and home24's European markets"
  ],
  [
    "Customer service coordination within home24 response standards",
    "Operational monitoring — bulky seller or partner delivery to the agreed service level, with appointment, room-of-choice, assembly and returns collection defined line by line",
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
    "Research from local-language room, style, material, colour and dimension terms — including how each country names the same sofa",
    "Titles with product, size and material terms up front",
    "Attribute completeness, because filters are search"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids and apps",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position in Germany and home24's European markets, delivery and service included",
    "Seasonal content refreshed ahead of peak, not during it",
    "Competitor tracking across adjacent channels"
  ]
];
const paidLists: string[][] = [
  [
    "Offer construction by margin, stock depth and size curve",
    "Visibility planned around seasonal home events, sale windows and sponsored visibility where eligible",
    "Bundles that attach the accessories, care or matching pieces"
  ],
  [
    "Timing built around January home refresh, spring moving and garden season, summer sales, autumn cosy-home and lighting, Black Friday and pre-Christmas delivery cut-offs",
    "Retail-grade creative and copy for every event",
    "Launch and campaign support separated from evergreen trading"
  ],
  [
    "Discount depth modelled against fees, VAT, freight, damage and returns",
    "Budget split across home24 and adjacent channels",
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
    "Pricing monitoring across Germany and home24's European markets competitors"
  ],
  [
    "Compliance maintenance: EU product safety and GPSR information, timber and materials claims, textile and care labelling, flammability and chemical rules where they apply, energy labels for lighting, local-language instructions, packaging EPR and WEEE for electrical lines",
    "Peak, campaign and cut-off calendar awareness",
    "An exception list you can act on, not a data dump"
  ]
];
type CreativeTile = { img: string; alt: string; title: string };
const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "Bright minimalist room with curved white seating",
    "title": "Room settings"
  },
  {
    "img": "/images/can-ind-home.webp",
    "alt": "Living room with a light sofa and large windows",
    "title": "Scale & proportion"
  },
  {
    "img": "/images/dub-ind-home.webp",
    "alt": "Sofa and shelving in a room with garden-facing glass",
    "title": "Light & colour"
  },
  {
    "img": "/images/fur-insight-conversion.webp",
    "alt": "Colourful fabric swatches fanned out in a row",
    "title": "Fabric accuracy"
  },
  {
    "img": "/images/b2b-insight-growth.webp",
    "alt": "Orange forklift in a bright, high-racked warehouse",
    "title": "Bulky warehousing"
  },
  {
    "img": "/images/conversion-rate-optimization-luxury-comforts.webp",
    "alt": "Green sofa with red curtains in a styled living room",
    "title": "Styled room creative"
  },
  {
    "img": "/images/ind-ind-home.webp",
    "alt": "Bright living room with cream sofas and a round table",
    "title": "Complete-the-room"
  },
  {
    "img": "/images/walmart-tile-lifestyle.webp",
    "alt": "Slatted timber wall with a console table and wine shelves",
    "title": "Materials & finish"
  }
];
const creativeLists: string[][] = [
  [
    "Hero imagery at believable scale for sofas, beds, wardrobes, dining and living furniture, lighting, rugs, mattresses, garden furniture and décor",
    "Dimension, size and configuration graphics that prevent returns",
    "What's-included, pack-count and assembly or care visuals",
    "Lifestyle context for households furnishing, moving or refreshing a room"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Campaign creative for spring moving season and Black Friday",
    "Brand presentation held to home24 standard",
    "Short clips where movement, assembly or fit sells the line"
  ]
];
const journeyLabels = ["Intent","Discovery","Delivery check","Repeat purchase"];
type ConversionCard = { title: string; items: string[] };
const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ranges in Germany and home24's European markets, service included",
      "Core lines beside seasonal or campaign heroes",
      "Promotion depth decided in advance, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid and app comparison",
      "Clarity on overall and seat dimensions, fabric composition and rub or care detail, finish, weight, packed size, assembly time and what fits through the door",
      "Availability and lead times kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings protected by responsive, local-language care",
      "Delivery window, floor and lift access, room of choice, assembly, packaging removal and returns collection stated before purchase",
      "Returns made simple, visible and costed"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges customers come back for",
      "The matching chair, rug, lighting and décor that complete the room",
      "Habit built on reliability, not only discounts"
    ]
  }
];
const campaignTimeline = ["Plan","Range & compliance","Catalogue ready","Season launch","Peak","Post-peak"];
const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The home24 Calendar",
    "items": [
      "January home refresh, spring moving and garden season, summer sales, autumn cosy-home and lighting, Black Friday and pre-Christmas delivery cut-offs, planned ahead",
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
    "body": "Readiness, marketplace approval, furniture service levels and delivery capability, catalogue, pricing, imagery, fulfilment and returns in Germany and home24's European markets. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Category, keyword and competitor research, plus a margin model with fees, VAT, freight, damage and returns inside it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around January home refresh, spring moving and garden season, summer sales, autumn cosy-home and lighting, Black Friday and pre-Christmas delivery cut-offs, with named owners and target metrics."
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
    "fit": "Readiness case and compliance file: EU product safety and GPSR information, timber and materials claims, textile and care labelling, flammability and chemical rules where they apply, energy labels for lighting, local-language instructions, packaging EPR and WEEE for electrical lines."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue work on overall and seat dimensions, fabric composition and rub or care detail, finish, weight, packed size, assembly time and what fits through the door, imagery and service clarity."
  },
  {
    "goal": "Improve discovery",
    "fit": "home24 search, category placement and attribute completeness."
  },
  {
    "goal": "Sell more at a healthy margin",
    "fit": "Data and presentation first, promotions second, discount last."
  },
  {
    "goal": "Win the season",
    "fit": "Stock, content and capacity planning for spring moving season and Black Friday."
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
    "goal": "Expand beyond home24",
    "fit": "One catalogue plan across home24, OTTO, Amazon.de, Wayfair and other home retailers, and your own European store."
  }
];
const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Shopper-Specific Work",
    "body": "We build for households furnishing, moving or refreshing a room, not generic marketplace traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Marketplace approval, furniture service levels and delivery capability are real gates on home24; we say so before you spend anything."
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
    "body": "January home refresh, spring moving and garden season, summer sales, autumn cosy-home and lighting, Black Friday and pre-Christmas delivery cut-offs planned well ahead."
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
    "body": "home24 alongside OTTO, Amazon.de, Wayfair and other home retailers, and your own European store, with pricing kept in harmony."
  }
];
type CaseStudy = { name: string; href?: string; sub: string; img: string; alt: string; gallery: string; challenge: string; services: string; strategy: string; result: string; metrics: { value: string; label: string }[] };
const cases: CaseStudy[] = [
  {
    "name": "Upholstery brand",
    "sub": "home24 — sofas & living",
    "img": "/images/uk-ind-home.webp",
    "alt": "Grey sofas in a glass-walled room overlooking a garden",
    "gallery": "Dimension and fabric rebuild",
    "challenge": "Strong sofas returned for size and shade because listings had cut-outs, no seat dimensions and one image per colour.",
    "services": "Catalogue, imagery and returns analysis.",
    "strategy": "Room photography, dimension graphics, weave close-ups and door-access guidance on every model.",
    "result": "Fewer avoidable collections and steadier conversion.",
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
        "value": "Clearer",
        "label": "Size data"
      }
    ]
  },
  {
    "name": "Storage and bedroom seller",
    "sub": "home24 — bedroom & storage",
    "img": "/images/international-ecommerce-expansion-market-europe.webp",
    "alt": "Canal houses and bicycles on a European city street",
    "gallery": "Country-by-country expansion",
    "challenge": "A German range was about to be copied into new markets with the same language, VAT and delivery promise.",
    "services": "Localisation, pricing and operations.",
    "strategy": "Sequence markets by carrier and returns capability, localise data and care copy, reprice by landed cost.",
    "result": "New countries launched without importing German problems.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Ratings"
      },
      {
        "value": "Healthier",
        "label": "Net margin"
      },
      {
        "value": "Earlier",
        "label": "Peak readiness"
      }
    ]
  },
  {
    "name": "Lighting and décor range",
    "sub": "home24 — lighting & décor",
    "img": "/images/fur-insight-seo.webp",
    "alt": "Double-height living room at sunset with sofas and lighting",
    "gallery": "Autumn room refresh",
    "challenge": "Small lines were merchandised as orphans, never with the furniture they complete, and energy data was patchy.",
    "services": "Merchandising, compliance and campaigns.",
    "strategy": "Attach lighting and décor to room stories, complete energy and GPSR data, plan autumn events early.",
    "result": "Larger baskets from the same traffic.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Higher",
        "label": "Attachment"
      },
      {
        "value": "Fewer",
        "label": "Listing flags"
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
    <div className="h24-card-head">
      <span className="h24-tile h24-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="h24-list-card">
      <div className="h24-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function Home24SellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero h24-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">home24 Seller Management</Pill>
              <h1>home24 Seller Management for Furniture and Home Brands</h1>
              <p className="lead">home24 shoppers are furnishing a room, not buying a SKU: they compare sofas, beds, tables, lighting and décor by size, fabric, colour, delivery date and how painful a return would be. That makes a European furniture marketplace a logistics business wearing a catalogue — bulky freight, damage, assembly expectations and country languages decide margin as much as price. We build the range, room imagery and delivery promise together, market by market, so the order that converts is also the order that arrives intact.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row h24-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a home24 audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="h24-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-hero.webp"
                  alt="Calm living room with a grey sofa, rug and tall shelving"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="h24-hero-stats">
                {heroStats.map((s) => (
                  <div className="h24-hero-stat" key={s.label}>
                    <span className="h24-hero-stat-icon">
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
      <section className="section h24-page">
        <div className="container">
          <div className="h24-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>home24 seller challenges we solve</h2>
            <p className="lead">On home24, marketplace approval, furniture service levels and delivery capability come before price. These are the twelve faults that most often stall a range in Germany and home24's European markets — most of them visible in the data, the service promise or the stock plan long before a shopper complains.</p>
          </div>
          <div className="h24-prob-grid">
            {problems.map((pr) => (
              <article className="h24-prob-card" key={pr.title}>
                <span className="h24-tile h24-tile-orange h24-tile-lg">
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
      <section className="section section-soft h24-page">
        <div className="container">
          <div className="h24-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our home24 services</h2>
            <p className="lead">Eight services covering the whole home24 operation for sofas, beds, wardrobes, dining and living furniture, lighting, rugs, mattresses, garden furniture and décor. Readiness, language, catalogue depth and fulfilment gate everything else, so that is where we start.</p>
          </div>
          <div className="h24-services-grid">
            {services.map((sv) => (
              <article className="h24-service-card" key={sv.num}>
                <p className="h24-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="h24-closing">Selling elsewhere in Germany and home24's European markets too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft h24-page">
        <div className="container">
          <div className="h24-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>home24 account &amp; partner management</h2>
            <p className="lead">The unglamorous daily work: availability, appointments, damage, returns and local-language service. In this category, reliability is a ranking factor and a margin line at once.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="h24-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to home24 and its service standards.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section h24-page">
        <div className="container">
          <div className="h24-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalogue optimisation</h2>
            <p className="lead">Catalogue work is front-loaded here, because home24 standards and comparison with established ranges judge the listing before households furnishing, moving or refreshing a room do.</p>
          </div>
          <div className="h24-ops-grid">
            {catalogCards.map((c) => (
              <article className="h24-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="h24-closing">On many ranges we review, most listings never explain delivery window, floor and lift access, room of choice, assembly, packaging removal and returns collection. Fixing that is usually free conversion and fewer complaints.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft h24-page">
        <div className="container">
          <div className="h24-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>home24 search &amp; organic visibility</h2>
            <p className="lead">Discovery on home24 mixes search, category filters, campaigns and seasonal moments. Keywords alone address one of four; attributes, imagery and ratings do the rest.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="h24-closing">Platform search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  h24-page">
        <div className="container">
          <div className="h24-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>home24 campaigns &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on seasonal home events, sale windows and sponsored visibility where eligible. Timing them to spring moving season and Black Friday matters more than spending harder in a quiet week.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="h24-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft h24-page">
        <div className="container">
          <div className="h24-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside established home24 ranges. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="h24-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="h24-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="h24-bullets-card">
            <div className="h24-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="h24-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section h24-page h24-navy">
        <div className="container">
          <div className="h24-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; performance optimisation</h2>
            <p className="lead">You do not control checkout, so optimisation means everything upstream — and on home24, service clarity, price and trust do much of the selling.</p>
          </div>
          <div className="h24-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="h24-journey-item">
                <h4 className="h24-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right h24-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="h24-conv-grid">
            {conversionCards.map((c) => (
              <article className="h24-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list h24-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="h24-closing h24-closing-navy">A brand that only trades on discounts quietly trains shoppers to wait. Building reliable, full-price visibility with households furnishing, moving or refreshing a room is often worth more than deeper cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  h24-page">
        <div className="container">
          <div className="h24-head">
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
      <section className="section h24-page">
        <div className="container">
          <div className="h24-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">The calendar concentrates around January home refresh, spring moving and garden season, summer sales, autumn cosy-home and lighting, Black Friday and pre-Christmas delivery cut-offs. Planning range, quantities and capacity around those windows decides a large share of the year.</p>
          </div>
          <div className="h24-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="h24-timeline-item">
                <h4 className="h24-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right h24-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="h24-ops-grid">
            {campaignCards.map((c) => (
              <article className="h24-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="h24-closing">Peak moments are won on catalogue, stock and capacity preparation, not last-minute price cuts. Treating spring moving season and Black Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft h24-page">
        <div className="container">
          <div className="h24-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our home24 growth process</h2>
            <p className="lead">Six steps, with marketplace approval, furniture service levels and delivery capability at the front, because nothing else can start until products are approved, compliant and shoppable in the right language.</p>
          </div>
          <div className="h24-steps-grid">
            {steps.map((st) => (
              <article className="h24-step-card" key={st.num}>
                <p className="h24-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="h24-closing">Promoting a thin or untranslated catalogue harder is the most common wasted effort here. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section h24-page">
        <div className="container">
          <div className="h24-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>home24 services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these rows, not eight.</p>
          </div>
          <div className="h24-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`h24-compare-row${i % 2 === 1 ? " h24-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft h24-page">
        <div className="container">
          <div className="h24-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for home24</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="h24-why-grid">
            {whyUs.map((w) => (
              <article className="h24-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section h24-page">
        <div className="container">
          <div className="h24-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>home24 results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for sofas, beds, wardrobes, dining and living furniture, lighting, rugs, mattresses, garden furniture and décor in Germany and home24's European markets — directional outcomes, not guaranteed results. Full write-ups on the case studies page.</p>
          </div>
          <div className="h24-case-grid">
            {cases.map((c) => (
              <article className="h24-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="h24-case-sub">{c.sub}</p>
                <Image className="h24-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="h24-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="h24-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="h24-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="h24-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="h24-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="h24-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="h24-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row h24-case-btns">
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
      <section className="section h24-page">
        <div className="container">
          <div className="h24-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>home24 FAQs</h2>
            <p className="lead">Eight questions that come up in most home24 conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section h24-page final-cta-blue h24-cta">
        <div className="container">
          <h2>Find out what your brand could do on home24</h2>
          <p className="lead">Book a home24 audit. We will review readiness, range fit, catalogue and language, pricing, imagery, fulfilment, damage and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row h24-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a home24 audit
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
