import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "OBI Marketplace Seller Management Agency | DIY Germany & Europe",
  description: "OBI marketplace seller management for DIY and garden brands in Germany and Europe: curated partner range, German listings, standards, bulky delivery and seasonal projects.",
  alternates: { canonical: "https://dazzlecommerce.com/obi-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/obi-seller-management/",
    siteName: "Dazzle Commerce",
    title: "OBI Marketplace Seller Management Agency | DIY Germany & Europe",
    description: "OBI marketplace seller management for DIY and garden brands in Germany and Europe: curated partner range, German listings, standards, bulky delivery and seasonal projects.",
  },
  twitter: {
    card: "summary_large_image",
    title: "OBI Marketplace Seller Management Agency | DIY Germany & Europe",
    description: "OBI marketplace seller management for DIY and garden brands in Germany and Europe: curated partner range, German listings, standards, bulky delivery and seasonal projects.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell on the OBI marketplace?",
    "a": "No. OBI selects partner ranges to complement its Baumarkt assortment. Fit, quality, standards and service are assessed, and acceptance and timing are OBI's decision — never guaranteed."
  },
  {
    "q": "Is this Germany only, or Europe too?",
    "a": "OBI trades in several European markets, but treat each as its own operation: language, VAT, EPR, standards detail, freight and range decisions differ. We confirm which markets your terms cover rather than assuming one approval serves all."
  },
  {
    "q": "Do listings need to be in German?",
    "a": "For Germany, yes, and properly — project, material and dimension terms as German customers search them, with safety and consumer information clear. A translated English feed underperforms and can breach labelling expectations."
  },
  {
    "q": "What compliance matters most?",
    "a": "It depends on the product: GPSR product safety, CE and electrical standards, chemical and garden labelling, timber rules, packaging EPR under the Verpackungsgesetz, warranties and German consumer law. Evidence should exist before application."
  },
  {
    "q": "Who delivers bulky orders?",
    "a": "Plan on partner-led fulfilment unless your terms say otherwise. Sheds, furniture, benches and materials need honest lead times, kerbside or attended delivery defined in German, and a damage process that does not strand a customer mid-project."
  },
  {
    "q": "How do OBI marketplace fees work?",
    "a": "Expect category-dependent commission under your partner terms, plus VAT, EPR, freight, damage and returns. Bulky freight often matters more than commission, so we model landed net margin by delivery type."
  },
  {
    "q": "Who owns the account and catalogue?",
    "a": "Your business does — partner relationship, German product data and history. We operate with granted access and document everything for handover."
  },
  {
    "q": "Can you run OBI beside other channels?",
    "a": "Yes, with one governed product-data set adapted for OBI, Amazon.de, Kaufland and your own trade store, and pricing that respects retail commitments."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-screwdriver-wrench",
    "value": "Curated",
    "label": "Selected partner ranges"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "German",
    "label": "Listings for the Baumarkt shopper"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Standards",
    "label": "GPSR, CE & EPR ready"
  },
  {
    "icon": "fa-solid fa-truck-ramp-box",
    "value": "Bulky-ready",
    "label": "Delivery planned first"
  }
];

const heroChecks = [
  "Honest model first: OBI curates its marketplace partners — category fit, standards and service decide approval, and no agency can guarantee a place",
  "German catalogue built for projects: dimensions, materials, compatibility, standards, warranty and what else the job needs",
  "Bulky freight, kerbside versus room-of-choice expectations and damage returns modelled before price is promised"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No partner-range case",
    "body": "A catalogue dump instead of a gap OBI customers actually need filled."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Standards evidence missing",
    "body": "CE, electrical, chemical or timber documentation unavailable when compliance asks."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "English listings in Germany",
    "body": "Project terms German customers never search, measurements in the wrong conventions."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Dimensions shoppers must guess",
    "body": "No overall, internal or packed measurements on storage, sheds or materials."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Compatibility silence",
    "body": "Fittings, batteries and blades listed without the models they suit."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Packaging EPR overlooked",
    "body": "No LUCID registration or licensing for goods placed on the German market."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Bulky freight underpriced",
    "body": "National delivery promised on parcel rates, then pallet orders lose money."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Delivery scope confusion",
    "body": "Kerbside drop sold in language customers read as installation."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Damage process absent",
    "body": "No photo, parts or replacement route for large items that cannot be posted back."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Seasonality ignored",
    "body": "Garden ranges arriving after spring demand has peaked."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Consumables unattached",
    "body": "Blades, filters, fixings and refills never merchandised with the main product."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Europe treated as one",
    "body": "One language, label and freight promise stretched across different OBI markets."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "OBI Marketplace Account Management",
    "body": "Partner readiness, range planning and the weekly trading rhythm once approved, in Germany first and Europe where terms allow.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalogue Management",
    "body": "Product data, titles, attributes and imagery prepared for tools, garden, building materials, bathroom, lighting and storage — complete enough for German DIY and garden customers mid-project to decide without guessing."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "OBI SEO & Discovery",
    "body": "Research built on German project, material, dimension and compatibility terms — as customers search mid-job, then mapped to titles, categories and filters rather than stuffed into copy.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Campaigns & Retail Media",
    "body": "Seasonal project campaigns and sponsored visibility where eligible, modelled against bulky-freight margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Trading Management",
    "body": "Frühjahr garden season, Easter DIY, summer outdoor living, autumn renovation and Weihnachten planned backwards from stock, content deadlines and carrier capacity."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery that earns the click beside competing tools, garden, building materials, bathroom, lighting and storage and answers scale, finish and detail questions.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimisation",
    "body": "Bulky delivery scope, lead time, kerbside or room-of-choice service and site access explained, availability and fixings, blades, batteries, consumables and everything else the job needs treated as revenue levers, not footnotes.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through, returns and margin by line, with a sequenced route across Amazon.de, Kaufland, other European DIY retail and your own trade store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Demand research from German project, material, dimension and compatibility terms — as customers search mid-job",
      "Competing range, price and presentation review in Germany and OBI's European markets",
      "Category and compliance mapping: EU and German product safety (GPSR), CE and electrical standards, chemical and garden labelling, timber and materials rules, packaging EPR, VAT and German consumer law"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles that put product, material or brand and the decisive detail first for German DIY and garden customers mid-project",
      "Exact dimensions, materials, load and capacity limits, compatibility, standards and warranty in full",
      "Bulky delivery scope, lead time, kerbside or room-of-choice service and site access before checkout",
      "Copy written for this shopper, never lifted from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped as shoppers filter — size, colour, finish or pack",
      "Category placement matched to OBI architecture",
      "Imagery order set by the questions each category raises",
      "Core lines separated from seasonal and promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimisation",
    "items": [
      "Sell-through tracked by line, variant and price band",
      "Returns reasons turned into listing corrections",
      "End-of-season re-presentation before markdown",
      "Documented update cycle, so data never quietly rots"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Partner account management — range, standards file and German brand presentation",
    "Catalogue maintenance and seasonal refreshes on a fixed rhythm",
    "Price and competitor monitoring across Germany and OBI's European markets"
  ],
  [
    "Customer questions answered inside OBI expectations",
    "Dispatch and delivery monitoring — partner dispatch including bulky, palletised and two-person delivery with clear service levels",
    "Returns logged by cause, not just counted"
  ],
  [
    "Campaign and promotion upkeep where eligible",
    "Reporting on sell-through, returns and net margin",
    "Weekly optimisation queue ranked by commercial impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from German project, material, dimension and compatibility terms — as customers search mid-job",
    "Decisive terms placed early in titles",
    "Complete attributes, because filters cannot surface blank fields"
  ],
  [
    "Correct category and variant structure",
    "Grid imagery tested for click-through, not just beauty",
    "Reviews and service record protected as visibility inputs"
  ],
  [
    "Price position in Germany and OBI's European markets checked delivery-inclusive",
    "Seasonal content refreshed before demand arrives",
    "Adjacent channels watched for range and price moves"
  ]
];

const paidLists: string[][] = [
  [
    "Project-season campaign offers built by margin and stock position",
    "Sponsored placements where eligible, tested by German category",
    "Bundles and sets built around fixings, blades, batteries, consumables and everything else the job needs"
  ],
  [
    "Timing aligned to Frühjahr garden season, Easter DIY, summer outdoor living, autumn renovation and Weihnachten",
    "Creative and copy prepared to retail standard for each moment",
    "New-line launch support kept separate from evergreen trading"
  ],
  [
    "Offer depth modelled against commission, VAT, packaging EPR, bulky freight, damage and returns",
    "Budget balanced across this channel and adjacent routes",
    "Success judged on net margin, not headline sales"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Rejected, flagged or incomplete listings chased down",
    "Dispatch, tracking and delivery performance"
  ],
  [
    "Returns cause analysis by product",
    "Stock cover and sell-through by season",
    "Pricing checks against Germany and OBI's European markets competitors"
  ],
  [
    "Compliance upkeep: EU and German product safety (GPSR), CE and electrical standards, chemical and garden labelling, timber and materials rules, packaging EPR, VAT and German consumer law",
    "Peak calendar and cut-off awareness",
    "Exception reporting — what needs a decision, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-delivery.webp",
    "alt": "Boxed goods being unloaded from a delivery truck on a city street",
    "title": "Bulky delivery clarity"
  },
  {
    "img": "/images/b2b-capabilities.webp",
    "alt": "Cardboard boxes, mailers and packaging rolls on pallets",
    "title": "Packaging & EPR"
  },
  {
    "img": "/images/fur-acquisition-2.webp",
    "alt": "Material samples in concrete, red fabric, tile and mesh",
    "title": "Materials & finishes"
  },
  {
    "img": "/images/aus-ind-home.webp",
    "alt": "Grey sectional sofa in a bright room with garden windows",
    "title": "Home project context"
  },
  {
    "img": "/images/ecommerce-creative-content-kitchenary-product.webp",
    "alt": "Tiled kitchen shelf with red cookware, plates and utensils",
    "title": "Kitchen projects"
  },
  {
    "img": "/images/uk-ind-b2b.webp",
    "alt": "Forklift carrying wrapped pallets through a distribution warehouse",
    "title": "Stock & capacity"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "Phone, mouse and stylus on a desk beside a keyboard",
    "title": "Specification graphics"
  },
  {
    "img": "/images/b2b-hero.webp",
    "alt": "Long warehouse aisle of racked cartons with a forklift",
    "title": "Range availability"
  }
];

const creativeLists: string[][] = [
  [
    "Product in use on a real job, not packshots alone",
    "Scale and measurement graphics that prevent disappointment",
    "Detail and finish close-ups at honest colour",
    "Context imagery for tools, garden, building materials, bathroom, lighting and storage"
  ],
  [
    "Consistent treatment across every variant",
    "Campaign creative for spring garden and Easter DIY",
    "Brand presentation held to OBI standard",
    "Short clips where movement or process sells the product"
  ]
];

const journeyLabels = [
  "Project intent",
  "German discovery",
  "Delivery check",
  "Next project"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price judged against comparable Germany and OBI's European markets ranges, delivery included",
      "Core, hero and seasonal lines given distinct jobs",
      "Promotion depth planned in advance"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives a crowded grid",
      "Exact dimensions, materials, load and capacity limits, compatibility, standards and warranty in full",
      "Availability kept honest through peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Reviews earned through service, then answered",
      "Bulky delivery scope, lead time, kerbside or room-of-choice service and site access before purchase",
      "Returns explained in plain language"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal reasons for German DIY and garden customers mid-project to return",
      "Fixings, blades, batteries, consumables and everything else the job needs",
      "Habit built on reliability, not permanent discounting"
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
    "title": "German DIY & Garden Calendar",
    "items": [
      "Frühjahr garden season, Easter DIY, summer outdoor living, autumn renovation and Weihnachten planned well ahead",
      "Ranges shaped to each moment rather than rebadged",
      "Stock and carrier capacity reserved against forecast"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offers built from modelled net margin",
      "Markdown by line and stock age, never blanket",
      "Cross-channel price checks during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility concentrated in eligible event windows",
      "Titles and imagery refreshed before peak",
      "New lines introduced inside existing demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after commission, VAT, packaging EPR, bulky freight, damage and returns",
      "Quality of event buyers and their returns",
      "Learnings written into the next season plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Category fit, standards and EPR evidence, German catalogue quality, dimensions and compatibility data, bulky fulfilment and damage returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Search demand, competing ranges and a margin model containing commission, VAT, packaging EPR, bulky freight, damage and returns."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Frühjahr garden season, Easter DIY, summer outdoor living, autumn renovation and Weihnachten, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimise & Implement",
    "body": "Catalogue, imagery and delivery information fixed before visibility is pushed."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Project-season campaigns and visibility timed to spring garden, Easter and renovation demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Service, returns and sell-through reviewed weekly, then expansion across Amazon.de, Kaufland, other European DIY retail and your own trade store where it earns its place."
  }
];

const fitRows = [
  {
    "goal": "Get ready and launch with OBI",
    "fit": "Curated partner case plus German catalogue, standards, GPSR and packaging EPR file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve discovery",
    "fit": "OBI search work plus category placement and complete attributes."
  },
  {
    "goal": "Sell more at full price",
    "fit": "Presentation and catalogue depth first, promotions second."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for spring garden and Easter DIY."
  },
  {
    "goal": "Protect your rating",
    "fit": "Responsive care, dispatch discipline and promises kept."
  },
  {
    "goal": "Clear end-of-season stock",
    "fit": "Markdown cadence, re-presentation and set offers for aged lines."
  },
  {
    "goal": "Expand beyond OBI",
    "fit": "One governed catalogue adapted across Amazon.de, Kaufland, other European DIY retail and your own trade store, with pricing kept coherent."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Shopper-First Listings",
    "body": "We build for German DIY and garden customers mid-project and the decision they are actually making, not generic marketplace traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "OBI curates its partner range and German standards, EPR and bulky service are real gates. Approval is OBI's decision; we name what is missing before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Product data and delivery detail treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Dispatch, tracking and returns monitored weekly, because service decides standing."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Frühjahr garden season, Easter DIY, summer outdoor living, autumn renovation and Weihnachten planned ahead rather than chased."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Decisions",
    "body": "Sell-through, returns reasons and stock age drive the queue."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Margin after commission, VAT, packaging EPR, bulky freight, damage and returns — less flattering, far more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "OBI alongside Amazon.de, Kaufland, other European DIY retail and your own trade store, catalogue and pricing in harmony."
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
    "name": "Garden and outdoor brand",
    "sub": "OBI — garden & outdoor living",
    "img": "/images/dub-ind-home.webp",
    "alt": "Pale sofa and shelving in a glass-walled room overlooking trees",
    "gallery": "Spring season rebuild",
    "challenge": "Attractive products with English listings, no dimensions or delivery scope, and stock planned after spring began.",
    "services": "German catalogue, imagery and seasonal planning.",
    "strategy": "German project terms, measurement graphics, standards file and stock committed a season ahead.",
    "result": "Fewer pre-purchase questions and stronger spring sell-through.",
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
        "value": "Earlier",
        "label": "Peak readiness"
      }
    ]
  },
  {
    "name": "Storage and workshop seller",
    "sub": "OBI — storage & workshop",
    "img": "/images/aut-catalog.webp",
    "alt": "Warehouse shelving stacked with cartons beside a classic car",
    "gallery": "Capacity and compatibility data",
    "challenge": "Shelving and organisers sold without load limits, internal dimensions or fixing requirements.",
    "services": "Product data, creative and operations.",
    "strategy": "Attributes rebuilt around capacity, fit and installation in German, with fixings and accessories attached.",
    "result": "Larger project baskets and fewer unsuitable purchases.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Fewer",
        "label": "Fit returns"
      },
      {
        "value": "Higher",
        "label": "Attachment"
      }
    ]
  },
  {
    "name": "Renovation materials range",
    "sub": "OBI — renovation",
    "img": "/images/fur-insight-seo.webp",
    "alt": "Double-height living room with large windows at dusk",
    "gallery": "Bulky delivery reset",
    "challenge": "Flat national delivery on palletised goods was quietly losing money outside dense regions.",
    "services": "Pricing, fulfilment and campaigns.",
    "strategy": "Delivery-type margin model, honest German lead times and promotion depth set by landed cost.",
    "result": "Profitable bulky orders instead of volume at a loss.",
    "metrics": [
      {
        "value": "Healthier",
        "label": "Net margin"
      },
      {
        "value": "Clearer",
        "label": "Lead times"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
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
    <div className="obi-card-head">
      <span className="obi-tile obi-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="obi-list-card">
      <div className="obi-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ObiSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero obi-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-screwdriver-wrench">OBI Marketplace Seller Management</Pill>
              <h1>OBI Marketplace Seller Management for DIY and Garden Brands</h1>
              <p className="lead">OBI is one of Europe's best-known DIY names, rooted in Germany, and its online marketplace extends the Baumarkt range with selected partner products — tools, garden, building materials, bathroom, lighting, storage and project equipment shoppers trust OBI to have vetted. It is curated, not an open listing site, and project goods carry real obligations: German listings, European product standards, exact dimensions and compatibility, and delivery of bulky items that cannot simply be posted. We build the partner case and the German catalogue around how a customer actually plans a job.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row obi-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an OBI audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="obi-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-ind-b2b.webp"
                  alt="Forklift moving wrapped pallets down a tall warehouse aisle of boxed supplies"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="obi-hero-stats">
                {heroStats.map((s) => (
                  <div className="obi-hero-stat" key={s.label}>
                    <span className="obi-hero-stat-icon">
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
      <section className="section obi-page">
        <div className="container">
          <div className="obi-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>OBI seller challenges we solve</h2>
            <p className="lead">OBI rewards ranges that fit the Baumarkt customer and meet German standards and service expectations. Most stalled partners have a compliance, data or bulky-freight problem long before price is the issue.</p>
          </div>
          <div className="obi-prob-grid">
            {problems.map((pr) => (
              <article className="obi-prob-card" key={pr.title}>
                <span className="obi-tile obi-tile-orange obi-tile-lg">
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
      <section className="section section-soft obi-page">
        <div className="container">
          <div className="obi-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our OBI services</h2>
            <p className="lead">Eight services covering the whole OBI operation. Curated approval, standards evidence and bulky delivery gate everything else — so that is where the work starts.</p>
          </div>
          <div className="obi-services-grid">
            {services.map((sv) => (
              <article className="obi-service-card" key={sv.num}>
                <p className="obi-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="obi-closing">Selling elsewhere in Germany and OBI's European markets too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft obi-page">
        <div className="container">
          <div className="obi-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operating work behind tools, garden, building materials, bathroom, lighting and storage. Availability at peak and delivery reliability are what most often hold a range back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="obi-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to OBI.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section obi-page">
        <div className="container">
          <div className="obi-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work comes first here, because OBI shoppers compare your listing against established ranges before they read a word of brand story.</p>
          </div>
          <div className="obi-ops-grid">
            {catalogCards.map((c) => (
              <article className="obi-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="obi-closing">On many ranges we review, listings never explain bulky delivery scope or what else the job needs. Fixing that is usually free conversion and fewer complaints.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft obi-page">
        <div className="container">
          <div className="obi-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>OBI search &amp; organic visibility</h2>
            <p className="lead">OBI discovery mixes German site search, category browsing, project guides and seasonal moments. Customers search by job, material and measurement — keywords in English address none of it.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="obi-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  obi-page">
        <div className="container">
          <div className="obi-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>OBI campaigns &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on project seasons, campaigns and sponsored visibility where eligible. Having stock, German content and bulky capacity ready matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="obi-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft obi-page">
        <div className="container">
          <div className="obi-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when tools, garden, building materials, bathroom, lighting and storage sit in a grid. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="obi-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="obi-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="obi-bullets-card">
            <div className="obi-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="obi-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section obi-page obi-navy">
        <div className="container">
          <div className="obi-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimisation means everything upstream — and on OBI, bulky delivery scope, lead time, kerbside or room-of-choice service and site access explained, price and trust do much of the selling.</p>
          </div>
          <div className="obi-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="obi-journey-item">
                <h4 className="obi-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right obi-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="obi-conv-grid">
            {conversionCards.map((c) => (
              <article className="obi-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list obi-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="obi-closing obi-closing-navy">A brand that only trades on campaigns trains DIY customers to wait for the next Aktion. Being the clearest, best-documented option at full price is worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  obi-page">
        <div className="container">
          <div className="obi-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns outcomes shape buyer trust and standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section obi-page">
        <div className="container">
          <div className="obi-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar concentrates around Frühjahr garden season, Easter DIY, summer outdoor living, autumn renovation and Weihnachten. Planning range, stock and capacity around those moments decides a large share of the year.</p>
          </div>
          <div className="obi-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="obi-timeline-item">
                <h4 className="obi-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right obi-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="obi-ops-grid">
            {campaignCards.map((c) => (
              <article className="obi-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="obi-closing">Spring garden is won in winter — standards file, German catalogue, stock and carrier capacity ready. Arriving after the first warm weekend is the classic DIY mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft obi-page">
        <div className="container">
          <div className="obi-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our OBI growth process</h2>
            <p className="lead">Six steps. Curated approval, standards evidence and bulky delivery gate everything else, so nothing else can start until products are eligible, compliant and shoppable.</p>
          </div>
          <div className="obi-steps-grid">
            {steps.map((st) => (
              <article className="obi-step-card" key={st.num}>
                <p className="obi-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="obi-closing">Promoting a thin catalogue harder is the most common wasted effort here. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section obi-page">
        <div className="container">
          <div className="obi-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>OBI services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="obi-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`obi-compare-row${i % 2 === 1 ? " obi-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft obi-page">
        <div className="container">
          <div className="obi-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for OBI</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="obi-why-grid">
            {whyUs.map((w) => (
              <article className="obi-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section obi-page">
        <div className="container">
          <div className="obi-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>OBI results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for tools, garden, building materials, bathroom, lighting and storage in Germany and OBI's European markets — directional outcomes, not guaranteed results. Full write-ups on the case studies page.</p>
          </div>
          <div className="obi-case-grid">
            {cases.map((c) => (
              <article className="obi-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="obi-case-sub">{c.sub}</p>
                <Image className="obi-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="obi-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="obi-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="obi-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="obi-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="obi-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="obi-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="obi-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row obi-case-btns">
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
      <section className="section obi-page">
        <div className="container">
          <div className="obi-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>OBI FAQs</h2>
            <p className="lead">Eight questions that come up in most OBI conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section obi-page final-cta-blue obi-cta">
        <div className="container">
          <h2>Find out what your brand could do on OBI</h2>
          <p className="lead">Book an OBI audit. We will review category fit, standards, German catalogue, pricing, bulky fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row obi-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an OBI audit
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
