import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Hornbach Seller Management | German DIY & EU Garden Growth",
  description: "Sell project ranges to Hornbach shoppers in Germany and Europe. Get a curated-route, GPSR, EPR and bulky-delivery audit before you apply.",
  alternates: { canonical: "https://dazzlecommerce.com/hornbach-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/hornbach-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Hornbach Seller Management | German DIY & EU Garden Growth",
    description: "Sell project ranges to Hornbach shoppers in Germany and Europe. Get a curated-route, GPSR, EPR and bulky-delivery audit before you apply.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hornbach Seller Management | German DIY & EU Garden Growth",
    description: "Sell project ranges to Hornbach shoppers in Germany and Europe. Get a curated-route, GPSR, EPR and bulky-delivery audit before you apply.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Hornbach — what is the actual route in?",
    "a": "Start by establishing which route fits your range: a supplier relationship, a third-party marketplace listing where Hornbach offers one in that country, or neither yet. Then prepare a range-fit case, German product data, safety and EPR evidence and a delivery model, and approach the relevant category team. We build that file and the catalogue behind it; Hornbach makes the acceptance decision, so beware anyone selling a guaranteed listing or start date."
  },
  {
    "q": "Who is eligible to sell on Hornbach?",
    "a": "Eligibility is judged category by category, not by a sign-up form. Expect scrutiny of range fit against existing building-material, tool, garden and bathroom assortments, your ability to serve German (and later Austrian, Dutch or other) customers, product compliance, packaging registration, returns handling and service in the local language. A foreign brand without EU responsible-person arrangements or a workable freight plan is rarely ready, however good the product."
  },
  {
    "q": "What are Hornbach seller fees?",
    "a": "There is no single published rate we can honestly quote you. Hornbach seller fees and supplier terms vary by country, category and agreement — commission or wholesale margin, promotional contributions, fulfilment and returns responsibilities all differ. We model contribution per SKU on the terms actually offered, with pallet freight, damage rates and EPR costs included, before you commit stock."
  },
  {
    "q": "What compliance does Germany require before we list on Hornbach?",
    "a": "Typically: GPSR obligations including an EU responsible person and traceability, CE marking and declarations where the product needs them, German instructions and safety information, VerpackG packaging registration with a LUCID number, and — for electricals and batteries — ElektroG/WEEE and battery registrations. Energy labels, chemical and biocide rules may apply to heating, lighting, paints and garden chemicals. We map your exact list before application, because a missing registration stalls everything."
  },
  {
    "q": "Which categories suit Hornbach best?",
    "a": "Ranges that complete a project its stores already serve: tools and battery platforms, garden and outdoor living, bathroom and sanitary, tiles and flooring, timber and building materials, heating, insulation and home energy such as balcony solar. Small, undifferentiated general merchandise usually belongs on an open marketplace instead, and we will say so."
  },
  {
    "q": "How does bulky delivery work for Hornbach orders?",
    "a": "It depends on the agreed model, but sheds, paving, baths and radiators do not travel like parcels. Two-person or pallet delivery, kerbside versus room-of-choice, appointment booking, damage inspection and collection of returns all need pricing and clear listing copy. Under-promising a delivery window you then beat protects ratings far better than a fast promise you miss."
  },
  {
    "q": "Can we sell in Austria, the Netherlands or Czechia through Hornbach too?",
    "a": "Hornbach trades in several European countries, but access, language, EPR registration, VAT and delivery are country questions, not a single switch. Most brands prove Germany first, then add Austria or the Netherlands with properly localised data — Dutch shoppers do not search in German."
  },
  {
    "q": "Who owns our Hornbach account, data and trading history?",
    "a": "You do. Registrations, catalogue, imagery and reporting stay in your name; we work with the access you grant and document decisions so another team could pick the account up. If we part ways, the LUCID numbers and product files leave with you, not with us."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-screwdriver-wrench",
    "value": "Curated",
    "label": "Range-by-range access"
  },
  {
    "icon": "fa-solid fa-helmet-safety",
    "value": "German-first",
    "label": "Technical product data"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Pallet-ready",
    "label": "Bulky delivery planned"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Seasonal",
    "label": "Garden to heating"
  }
];

const heroChecks = [
  "Curated, not open-door: we build the range case and compliance file, Hornbach decides who lists — no acceptance is ever guaranteed",
  "German-first product data with dimensions, compatibility and GPSR, VerpackG/LUCID and ElektroG paperwork in order",
  "Margin modelled with pallet freight, damage and project-change returns inside it, before a single SKU goes live"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "A deck instead of a range case",
    "body": "Sending Hornbach a generic company presentation with no argument about which project, price tier or gap in the aisle you fill."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "LUCID number missing",
    "body": "Packaging not registered under VerpackG, no EU responsible person under GPSR, or ElektroG paperwork absent — onboarding stops before merchandising starts."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "English titles, German shoppers",
    "body": "Listings that never say Akkuschrauber, Trockenbau or Feinsteinzeug, so search and filters quietly pass them by."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "No dimension diagram",
    "body": "A shed, bath or radiator photographed beautifully and measured nowhere, inviting the costliest return in the category."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Freight priced like parcels",
    "body": "Pallet and two-person delivery discovered after launch, turning a busy spring into a loss-making one."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery windows you cannot keep",
    "body": "Promising parcel speed on paving and timber, then collecting the one-star reviews that follow."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Listed after the first warm weekend",
    "body": "Garden ranges arriving when demand has already peaked and the best visibility has gone to prepared rivals."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Project-change returns unpriced",
    "body": "Wrong size, wrong thread, changed plan — bulky returns and damage never built into the price."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Questions answered in English, late",
    "body": "A renovator mid-job needs a compatibility answer today, in German, not a translated reply on Monday."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Hero lines dry at peak",
    "body": "The one battery, slab or fitting everyone needs out of stock while slow variants fill the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No view of sell-through",
    "body": "Seasonal stock ageing in public because nobody marked it down, re-presented it or bundled it in time."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "The job sold without its parts",
    "body": "Tiles without adhesive, drills without batteries, decking without screws — basket value left on the shelf."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Hornbach Account Management",
    "body": "Range case, category approach and the weekly trading rhythm once Hornbach says yes.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "German Technical Catalogue",
    "body": "Titles, technical tables, attributes and safety data written for people who measure twice."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Hornbach Search & Discovery",
    "body": "German trade vocabulary, filter attributes and category placement; localised per country after that.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Seasonal Promotions",
    "body": "Event and sponsored visibility where eligible, only where freight-inclusive margin survives it.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Garden-to-Heating Planning",
    "body": "Spring garden, summer outdoor, autumn renovation and Heizsaison stocked and contented ahead of the weather."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Installed & Dimension Creative",
    "body": "True-scale photography, measurement diagrams and in-the-box visuals that prevent bulky returns.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Complete-the-Job Merchandising",
    "body": "Adhesive with tiles, batteries with tools, substructure with decking — baskets built around the project.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Country Expansion & Analytics",
    "body": "Sell-through by SKU and season, then Austria, the Netherlands or Czechia when Germany has earned it.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Category homework",
    "items": [
      "Existing Hornbach assortment, price tiers and gaps mapped before you pitch",
      "German search terms gathered from trade and DIY vocabulary, not translated keywords",
      "GPSR, CE, energy-label and EPR requirements listed per SKU"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Technical listing copy",
    "items": [
      "Brand, product and deciding specification in the title — size, power, coverage, platform",
      "Load ratings, thread sizes, frost resistance, battery compatibility and coverage per litre",
      "German safety, installation and care information stated plainly",
      "What is included, and what the customer must buy separately"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Range architecture",
    "items": [
      "Variants grouped as filters work: dimensions, finish, capacity, battery platform",
      "Category placement mirroring how Hornbach lays out the aisle",
      "Core project lines separated from seasonal and promotional heroes",
      "Accessories and consumables linked to the parent product"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Keeping it accurate",
    "items": [
      "Sell-through and damage rate reviewed by SKU",
      "Return reasons fed back into diagrams and technical tables",
      "Document and registration expiry dates tracked, not remembered",
      "Seasonal refresh before garden and heating peaks"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Category-team liaison, range reviews and brand presentation",
    "Catalogue, price and document maintenance across countries",
    "Competitor price checks against German DIY rivals"
  ],
  [
    "German customer questions answered at project speed",
    "Pallet, two-person and parcel delivery performance tracked",
    "Damage and returns root-caused by SKU and carrier"
  ],
  [
    "Promotion deadlines and seasonal cut-offs owned",
    "Reporting on sell-through, freight cost and net contribution",
    "Weekly fixes queued by money at risk, not by noise"
  ]
];

const organicLists: string[][] = [
  [
    "German keyword research: trade terms, synonyms and misspellings",
    "Titles led by product and specification, not slogans",
    "Every filter attribute completed — size, material, colour, platform"
  ],
  [
    "Category and variant structure that matches the aisle",
    "Hero images that read clearly in a dense results grid",
    "Ratings protected, because project shoppers read them"
  ],
  [
    "Price position checked against Bauhaus, OBI and open marketplaces",
    "Seasonal terms refreshed before garden and heating demand",
    "Dutch, Czech or Romanian data localised, never auto-translated"
  ]
];

const paidLists: string[][] = [
  [
    "Offers built per SKU with pallet freight inside the maths",
    "Sponsored visibility where Hornbach offers it, tested by category",
    "Bundles that attach fixings, batteries and consumables"
  ],
  [
    "Spend timed to forecasts and seasonal cut-offs, not month-end",
    "Installed creative for garden, bathroom and energy ranges",
    "Launch support kept separate from evergreen trading"
  ],
  [
    "Discount depth checked against damage and return rates",
    "Channel budgets set so ManoMano or Amazon do not undercut Hornbach",
    "Judged on contribution after freight, never on gross sales"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and unanswered German questions",
    "Suppressed or non-compliant listings flagged same week",
    "Dispatch, pallet delivery and damage tracking"
  ],
  [
    "Returns by cause: size, compatibility, damage, changed plan",
    "Stock cover on hero lines through peak weekends",
    "Price drift against German DIY competitors"
  ],
  [
    "LUCID, GPSR, ElektroG and certificate expiry watch",
    "Seasonal deadlines and promotion cut-offs owned",
    "One exception list each week, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/b2b-capabilities.webp",
    "alt": "Cardboard boxes and packaging supplies stacked in a warehouse",
    "title": "Building materials, properly packed"
  },
  {
    "img": "/images/ecommerce-management-hero.webp",
    "alt": "Warehouse aisle stacked with boxes and pallets",
    "title": "Pallet warehousing for bulky lines"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "The finished room, not the parts list"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red enamel pots on a gas hob in a bright kitchen",
    "title": "Kitchen refit, installed"
  },
  {
    "img": "/images/noon-case-kitchenary.webp",
    "alt": "Stainless steel kitchen utensils",
    "title": "Fittings and tools at true scale"
  },
  {
    "img": "/images/squarespace-case-ora.webp",
    "alt": "Living room with wooden shelving, leather chair and house plants",
    "title": "Renovation results worth copying"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery driver unloading furniture from the back of a truck",
    "title": "Two-person home delivery"
  },
  {
    "img": "/images/international-ecommerce-expansion-marketplace-eu-warehouse.webp",
    "alt": "A warehouse of boxes and pallets",
    "title": "European fulfilment, country by country"
  }
];

const creativeLists: string[][] = [
  [
    "Dimension diagrams with delivered and assembled size",
    "Installed photography in real German homes and gardens",
    "What-is-in-the-box and tool-required visuals",
    "Compatibility charts for batteries, threads and fittings"
  ],
  [
    "Colour-true finishes for tiles, timber and paint",
    "Spring garden and heating-season campaign sets",
    "Short installation clips for confident DIYers",
    "Packaging and pallet shots that set delivery expectations"
  ]
];

const journeyLabels = [
  "Project planned",
  "Specification checked",
  "Delivery booked",
  "Next job started"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Priced for the aisle",
    "items": [
      "Compared with German DIY rivals, delivery included",
      "Good-better-best tiers a shopper can actually read",
      "Promotions planned by season, not panicked into"
    ]
  },
  {
    "title": "Measured and shown",
    "items": [
      "Dimensions, coverage and compatibility up front",
      "Installed images beside the technical table",
      "Honest stock and delivery windows at peak"
    ]
  },
  {
    "title": "Trusted in the driveway",
    "items": [
      "Pallet and two-person promises kept",
      "Damage and returns process explained before checkout",
      "German answers while the job is still live"
    ]
  },
  {
    "title": "Back for the next job",
    "items": [
      "Consumables and spares easy to reorder",
      "Seasonal ranges worth returning for",
      "Battery platforms that keep customers with you"
    ]
  }
];

const campaignTimeline = [
  "Range case",
  "Paperwork",
  "German catalogue",
  "Stock in",
  "Peak weekends",
  "Season review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The project year",
    "items": [
      "Spring garden, summer outdoor, autumn renovation, winter heating",
      "Energy ranges — insulation, heating, balcony solar — ready before bills bite",
      "Stock committed a season ahead, not a fortnight"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Offer mechanics",
    "items": [
      "Bundles around the job rather than blanket percentage cuts",
      "Markdowns by stock age and weather, line by line",
      "Delivered price monitored across German channels"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Visibility in season",
    "items": [
      "Content refreshed before the first warm weekend",
      "New lines launched into existing seasonal traffic",
      "Tool and workshop gifting planned for winter"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the peak",
    "items": [
      "Contribution after freight, damage and returns",
      "Leftover seasonal stock dealt with early",
      "Forecast errors written into next year's plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Readiness audit",
    "body": "Range fit, GPSR and EPR file, German data, freight economics and timing. The document is yours either way."
  },
  {
    "num": "02",
    "title": "Category and margin research",
    "body": "What Hornbach already sells, at what delivered price, and whether your SKU survives pallet freight."
  },
  {
    "num": "03",
    "title": "The range case",
    "body": "A category argument with seasons, price tiers and service model — not a company brochure."
  },
  {
    "num": "04",
    "title": "Catalogue and compliance build",
    "body": "German technical data, diagrams, registrations and documents completed before anyone asks twice."
  },
  {
    "num": "05",
    "title": "Launch into a season",
    "body": "Stock, content and offers ready ahead of garden or heating demand, not behind it."
  },
  {
    "num": "06",
    "title": "Trade, then expand",
    "body": "Weekly delivery, damage and sell-through reviews; Austria or the Netherlands only when Germany works."
  }
];

const fitRows = [
  {
    "goal": "Get a hearing from Hornbach",
    "fit": "Range-fit case, compliance file and German catalogue prepared as one credible approach."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Technical tables, dimension diagrams and compatibility data rebuilt SKU by SKU."
  },
  {
    "goal": "Be found in German search",
    "fit": "Trade vocabulary, filter attributes and aisle-correct category placement."
  },
  {
    "goal": "Stop bulky returns bleeding",
    "fit": "True-scale imagery, honest delivery copy and return-cause fixes every week."
  },
  {
    "goal": "Win spring or Heizsaison",
    "fit": "Stock, content and offers committed a season ahead of the weather."
  },
  {
    "goal": "Protect ratings",
    "fit": "German service speed, pallet discipline and damage reduction."
  },
  {
    "goal": "Clear seasonal leftovers",
    "fit": "Bundles, re-presentation and timed markdowns before stock ages."
  },
  {
    "goal": "Expand beyond Germany",
    "fit": "Austria, Netherlands or Czechia with localised data and registrations."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Project retail, understood",
    "body": "We merchandise jobs — tiles plus adhesive plus spacers — because that is how Hornbach customers shop."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "No acceptance fairy tales",
    "body": "Hornbach decides. We prepare you properly and say plainly when a range is not ready."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "German paperwork fluency",
    "body": "GPSR, VerpackG and LUCID, ElektroG, CE and energy labels mapped before application."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Freight in the maths",
    "body": "Pallets, two-person delivery and damage priced in from the first model."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Weather-aware planning",
    "body": "Garden and heating seasons stocked ahead of forecasts, not after them."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Technical data discipline",
    "body": "Coverage, load ratings and thread sizes treated as conversion copy."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Contribution reporting",
    "body": "Net after fees, freight and returns — the number that pays wages."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "One catalogue, several countries",
    "body": "German master data localised properly for each Hornbach market and adjacent channel."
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
    "name": "Cordless tool brand",
    "sub": "Illustrative — Hornbach Germany, battery platform",
    "img": "/images/tvv-warehouse.webp",
    "alt": "Operations worker checking catalogue details against a clipboard beside packed cartons",
    "gallery": "Compatibility rebuilt",
    "challenge": "Drills listed without battery-platform, torque or chuck detail, so renovators bought the brand that answered.",
    "services": "German catalogue, compatibility charts, search.",
    "strategy": "Platform grouping, full technical tables and batteries and bits attached to every hero tool.",
    "result": "Fewer compatibility questions and larger, more complete baskets.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Compatibility"
      },
      {
        "value": "Larger",
        "label": "Baskets"
      },
      {
        "value": "Fewer",
        "label": "Spec returns"
      }
    ]
  },
  {
    "name": "Garden buildings maker",
    "sub": "Illustrative — sheds and outdoor living",
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "gallery": "Ready before spring",
    "challenge": "Sheds listed in April with no delivered dimensions and parcel-style delivery promises.",
    "services": "Seasonal planning, diagrams, pallet delivery.",
    "strategy": "Range and stock committed in January; assembled and packaged size, base requirements and appointment delivery stated plainly.",
    "result": "Earlier sell-through and far less damage-led disappointment.",
    "metrics": [
      {
        "value": "Earlier",
        "label": "Sell-through"
      },
      {
        "value": "Less",
        "label": "Damage"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Bathroom fittings range",
    "sub": "Illustrative — sanitary and installation",
    "img": "/images/etsy-case-grooming.webp",
    "alt": "Black bathroom fittings and a pump bottle against white tiles",
    "gallery": "Kits, not parts",
    "challenge": "Taps and fittings sold singly while customers needed seals, fixings and thread guidance.",
    "services": "Merchandising, technical content, service.",
    "strategy": "Project kits by installation type, thread charts and German Q&A handled same-day.",
    "result": "Bigger orders and fewer mid-job support tickets.",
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
    <div className="hor-card-head">
      <span className="hor-tile hor-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="hor-list-card">
      <div className="hor-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function HornbachSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero hor-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Hornbach Germany &amp; Europe</Pill>
              <h1>Hornbach Seller Management for Project-Led DIY Brands</h1>
              <p className="lead">Hornbach is a family-run German DIY and garden retailer built around very large project stores — building materials, timber, tiles, bathroom, tools and garden centres under one roof — with stores in Germany and countries including Austria, the Netherlands, Czechia and Romania. Its customer usually arrives mid-renovation, list in hand, checking dimensions, compatibility and local stock. We help brands earn a curated place in that world and then trade it properly, in German first and country by country after that.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row hor-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get my Hornbach readiness audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See our pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="hor-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A forklift moving pallets through a distribution warehouse"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="hor-hero-stats">
                {heroStats.map((s) => (
                  <div className="hor-hero-stat" key={s.label}>
                    <span className="hor-hero-stat-icon">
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
      <section className="section hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              Where Project Ranges Stall
            </Pill>
            <h2>Why good DIY ranges go nowhere on Hornbach</h2>
            <p className="lead">Nobody browses Hornbach the way they browse a fashion site. A cracked paving slab, a balcony solar kit or a bathroom refit sets the deadline, so missing measurements, vague delivery dates and incomplete compliance files kill ranges that would have sold perfectly well.</p>
          </div>
          <div className="hor-prob-grid">
            {problems.map((pr) => (
              <article className="hor-prob-card" key={pr.title}>
                <span className="hor-tile hor-tile-orange hor-tile-lg">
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
      <section className="section section-soft hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Run for You
            </Pill>
            <h2>Hornbach management, from range case to Heizsaison</h2>
            <p className="lead">Eight pieces of work, sequenced the way Hornbach actually decides things: is the range right, is the paperwork clean, can you deliver a 40-kilo item without drama — and only then, how hard should we promote it?</p>
          </div>
          <div className="hor-services-grid">
            {services.map((sv) => (
              <article className="hor-service-card" key={sv.num}>
                <p className="hor-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="hor-closing">Comparing DIY routes? See how we run <Link href="/manomano-seller-management/">ManoMano</Link>, or browse <Link href="/platforms/">every platform we support</Link> before choosing a first channel.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-globe" center>
              Day-to-Day Trading
            </Pill>
            <h2>Running a Hornbach account without dropping the project</h2>
            <p className="lead">Stock that moves with the weather, questions from people holding a tape measure, and deliveries that need a pallet rather than a jiffy bag. This is the unglamorous layer we own every week.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="hor-closing">The same weekly discipline sits behind our <Link href="/ecommerce-management/">eCommerce management</Link> service; here it is tuned to pallets, projects and German paperwork.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-box-open" center>
              Technical Catalogue
            </Pill>
            <h2>Specifications a German renovator can build from</h2>
            <p className="lead">German project shoppers read the technical table before the headline. Thread size, load rating, coverage per litre, battery platform, frost resistance — leave one out and a competitor who stated it takes the order.</p>
          </div>
          <div className="hor-ops-grid">
            {catalogCards.map((c) => (
              <article className="hor-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hor-closing">Free conversion usually hides in the technical table: coverage, compatibility and delivered dimensions added once, returns avoided all season.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Found by Renovators
            </Pill>
            <h2>Hornbach search: Akkuschrauber, not marketing speak</h2>
            <p className="lead">Search on Hornbach starts in German and often in trade vocabulary: Akkuschrauber, Trockenbau, Feinsteinzeug, Balkonkraftwerk. We build titles and attributes around those terms, then localise properly for Dutch, Czech or Romanian storefronts instead of machine-translating a German feed.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="hor-closing">On-site search and Google reward different things in German too. Our web-side method is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Seasonal Demand
            </Pill>
            <h2>Promotions timed to weather, not to your quarter</h2>
            <p className="lead">Demand here is meteorological. The first warm weekend empties garden furniture; the first cold snap moves heaters and insulation. Paid and promotional activity has to be ready before the forecast turns, and priced so bulky freight does not swallow the margin.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="hor-closing">Event spend is only one lever; the wider paid-media approach is explained on our <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-camera" center>
              Images That Measure Up
            </Pill>
            <h2>Show the shed, the slab and the fitting at true scale</h2>
            <p className="lead">A white-background packshot tells nobody whether the shed fits the slab or the tap suits the pipework. Dimension diagrams, installed photography and what-is-in-the-box shots do the persuading — and prevent the most expensive returns in retail.</p>
          </div>
          <div className="hor-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="hor-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="hor-bullets-card">
            <div className="hor-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="hor-closing">Dimension diagrams, installed shots and seasonal sets come from the process on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section hor-page hor-navy">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              From Plan to Purchase
            </Pill>
            <h2>Turning a project list into a complete Hornbach basket</h2>
            <p className="lead">The product is rarely the whole purchase. Tiles need adhesive, grout and spacers; a drill needs batteries and bits; decking needs substructure and screws. Conversion work on Hornbach means merchandising the whole job, honestly.</p>
          </div>
          <div className="hor-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="hor-journey-item">
                <h4 className="hor-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hor-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hor-conv-grid">
            {conversionCards.map((c) => (
              <article className="hor-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list hor-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="hor-closing hor-closing-navy">Discounting tiles while forgetting the adhesive is how baskets stay small. Attach the job first; cut the price only when the maths says so.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Seller Standing
            </Pill>
            <h2>Delivery, returns and compliance kept under watch</h2>
            <p className="lead">Ratings on a project retailer are earned in the driveway as much as on the product page. We watch dispatch, pallet delivery, damage rates and document expiry dates so small failures never become a delisting conversation.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-compass" center>
              The German Project Year
            </Pill>
            <h2>Spring garden to heating season: the Hornbach calendar</h2>
            <p className="lead">Garden in spring, outdoor living and cooling in summer, renovation and insulation in autumn, heating through winter — with tool and workshop gifting layered on top. Ranges planned a season ahead win; ranges listed when the sun comes out queue behind everyone else.</p>
          </div>
          <div className="hor-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="hor-timeline-item">
                <h4 className="hor-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hor-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hor-ops-grid">
            {campaignCards.map((c) => (
              <article className="hor-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hor-closing">A warm March rewards whoever stocked in January. Seasonal readiness, not last-minute markdowns, is the Hornbach advantage.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              Route to Market
            </Pill>
            <h2>How to sell on Hornbach, step by honest step</h2>
            <p className="lead">There is no self-service shortcut worth trusting. The route is a credible range case, a complete GPSR and EPR file, a German catalogue that passes scrutiny, and a delivery model that survives a pallet of tiles.</p>
          </div>
          <div className="hor-steps-grid">
            {steps.map((st) => (
              <article className="hor-step-card" key={st.num}>
                <p className="hor-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="hor-closing">Promoting a range whose LUCID number or delivery promise is shaky just fails faster. Foundations, then noise.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Pick Your Priority
            </Pill>
            <h2>What do you need from Hornbach this season?</h2>
            <p className="lead">Tell us the outcome and the season it has to land in. Most brands need two of these rows done well, not all eight at once.</p>
          </div>
          <div className="hor-compare-head">
            <h4>Your project</h4>
            <h4>What we put on the bench</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`hor-compare-row${i % 2 === 1 ? " hor-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-award" center>
              Why Dazzle Commerce
            </Pill>
            <h2>A DIY operator, not a generic marketplace agency</h2>
            <p className="lead">We will tell you when Hornbach is the wrong first channel, when your packaging registration is missing, and when freight makes a hero product unprofitable. That candour is the service.</p>
          </div>
          <div className="hor-why-grid">
            {whyUs.map((w) => (
              <article className="hor-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Illustrative Scenarios
            </Pill>
            <h2>Illustrative Hornbach scenarios, not borrowed case studies</h2>
            <p className="lead">These are illustrative examples of the work and the direction of travel it typically produces — not named clients, not audited figures, and not a promise about your range. Your numbers come from your audit.</p>
          </div>
          <div className="hor-case-grid">
            {cases.map((c) => (
              <article className="hor-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="hor-case-sub">{c.sub}</p>
                <Image className="hor-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="hor-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="hor-case-label">THE SNAG</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="hor-case-label">WORK DONE</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="hor-case-label">THE FIX</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="hor-case-label">DIRECTION</p>
                  <p>{c.result}</p>
                </div>
                <div className="hor-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="hor-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row hor-case-btns">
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
      <section className="section hor-page">
        <div className="container">
          <div className="hor-head">
            <Pill icon="fa-solid fa-circle-question" center>
              Hornbach Questions
            </Pill>
            <h2>Hornbach seller fees, eligibility and other FAQs</h2>
            <p className="lead">Eligibility, Hornbach seller fees, LUCID registration and pallet delivery — the questions German and international brands ask us first. More general answers live on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section hor-page final-cta-blue hor-cta">
        <div className="container">
          <h2>Before you approach Hornbach, know where you stand</h2>
          <p className="lead">Ask for a Hornbach readiness audit and we will score your range fit, GPSR and EPR paperwork, German product data, bulky-delivery economics and seasonal timing — then name the two fixes that matter most, whether you hire us or not.</p>
          <div className="btn-row hor-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get my Hornbach readiness audit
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
