import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Halfords Seller Management Agency | UK Marketplace",
  description: "Halfords seller management for UK motoring and cycling brands: partner readiness, fitment data, safety files, bulky delivery and seasonal trading.",
  alternates: { canonical: "https://dazzlecommerce.com/halfords-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/halfords-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Halfords Seller Management Agency | UK Marketplace",
    description: "Halfords seller management for UK motoring and cycling brands: partner readiness, fitment data, safety files, bulky delivery and seasonal trading.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Halfords Seller Management Agency | UK Marketplace",
    description: "Halfords seller management for UK motoring and cycling brands: partner readiness, fitment data, safety files, bulky delivery and seasonal trading.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Halfords marketplace?",
    "a": "Start with a partner application, not a public sign-up form: company and UK VAT details, the exact motoring or cycling range, barcodes, safety files, dispatch address and service levels. Halfords decides whether a third-party range complements its own shelves, so a tight, evidenced assortment beats a 5,000-line feed."
  },
  {
    "q": "Who is eligible to become a Halfords seller?",
    "a": "Usually an established UK-facing business able to invoice in sterling, meet consumer law, answer fitment questions and deliver reliably. Safety-critical parts, child seats and helmets attract far more scrutiny than car shampoo; acceptance is never ours to promise."
  },
  {
    "q": "What does selling through Halfords cost?",
    "a": "Expect negotiated commission that varies by department, then carriage, returns, warranty handling, packaging obligations and any campaign funding. A roof box or lead-acid battery can lose money at a commission rate that looks harmless on wiper blades, so we cost by parcel profile."
  },
  {
    "q": "Why does a registration-plate journey change catalogue work?",
    "a": "Drivers think in make, model, year, engine and trim. If your brake pads, bulbs or roof bars cannot be matched to those attributes — exclusions included — search visibility and confidence both suffer, however good the photograph is."
  },
  {
    "q": "Which UK rules matter before listing?",
    "a": "Depending on the line: general product safety, UKCA where applicable, R129 i-Size for child seats, EN 1078 for cycle helmets, chemical labelling, WEEE and packaging duties, plus distance-selling and faulty-goods rights."
  },
  {
    "q": "Can marketplace orders use Halfords stores or autocentres?",
    "a": "Only where your partner agreement actually provides it. Never imply click-and-collect, WeFit-style fitting or autocentre support for a shipped third-party line unless Halfords has agreed that service for that SKU."
  },
  {
    "q": "How are bikes, batteries and roof boxes delivered?",
    "a": "By exception, not standard parcel logic: two-person or pallet options for bulky goods, carrier approval for batteries and aerosols, Highlands and islands lead times stated plainly, and an inspection route for installed or safety items coming back."
  },
  {
    "q": "Should Halfords replace eBay, Amazon or Euro Car Parts?",
    "a": "No. It is a trust-led UK channel beside them. We reuse one governed fitment master across channels, then adapt price, fitting claims and delivery promises to what each retailer genuinely offers."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-car",
    "value": "Motoring & cycling",
    "label": "Right part, first time"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Curated",
    "label": "Selected marketplace sellers"
  },
  {
    "icon": "fa-solid fa-gears",
    "value": "Fitment",
    "label": "Compatibility as data"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Safety",
    "label": "Standards evidenced"
  }
];

const heroChecks = [
  "Curated partner route assessed honestly: range gap, safety file and UK service capacity before anyone designs a banner",
  "Vehicle and bike compatibility held as attributes — engine, trim, wheel size, frame and exclusions — not buried in prose",
  "Sterling margin model that separates bulbs from batteries, roof boxes and boxed bicycles"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Compatibility by paragraph",
    "body": "'Fits most models' instead of structured vehicle, year and variant data."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Exclusions never stated",
    "body": "The trims and years a part does not fit, discovered by the customer."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Safety evidence missing",
    "body": "Child-seat, helmet, brake or electrical standards unavailable on request."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "No fitting story",
    "body": "Tools, time, torque, coding or professional-fitting needs left unsaid."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Part numbers buried",
    "body": "OE and cross-reference numbers absent from titles and attributes."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Bulky bikes, parcel thinking",
    "body": "Bikes, roof boxes and batteries priced and promised like small parcels."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Battery and chemical rules ignored",
    "body": "Hazardous, weight and carrier restrictions found at dispatch."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Winter range in January",
    "body": "De-icer, batteries and lights stocked after the first cold snap."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Cycling sizing silence",
    "body": "Frame, wheel and rider-height guidance missing on bikes."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Returns of fitted parts",
    "body": "No policy or inspection process for parts that have been installed."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Consumables unattached",
    "body": "Fluids, filters, locks and lights never sold with the main job."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Price without fitting context",
    "body": "Competing on part price while shoppers compare fitted, guaranteed outcomes."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Halfords Partner Readiness",
    "body": "We assemble the case a buyer can approve: assortment gap against the existing motoring and cycling shelves, trading history, compliance evidence and a realistic dispatch promise.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Fitment Catalogue Build",
    "body": "OE references, cross-references, model years, engines, trims and known non-fits structured so a driver checking a registration reaches the correct part."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Cycling Range Content",
    "body": "Frame geometry, rider height, gearing, brake type, tyre size and assembly state written for parents and commuters, not copied from a factory sheet.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Halfords Marketplace SEO",
    "body": "Queries such as roof bars for a named car, i-Size seat, or 27.5-inch tyre mapped to titles, attributes and department placement.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Safety and Compliance Files",
    "body": "Test evidence, warnings, age limits and labelling gathered per SKU for seats, helmets, electrics, chemicals and load-carrying accessories."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Seasonal Trading",
    "body": "Batteries and de-icer before the cold, touring and camping before school holidays, lights as evenings draw in, children's bikes well ahead of Christmas.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Bulky Fulfilment Design",
    "body": "Carrier rules for weight, length, aerosols and batteries, with remote-postcode promises and returns inspection agreed before launch.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Motoring Channel Expansion",
    "body": "The same governed data adapted for Amazon UK, eBay Motors and your own shop, without letting prices or fitting claims drift apart.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Vehicle Data First",
    "items": [
      "Make, model, production years, engine code and trim where they change the part",
      "OE and aftermarket cross-references checked for supersessions",
      "Explicit exclusions: facelifts, panoramic roofs, run-flat or TPMS variants"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Job-Led Listing Copy",
    "items": [
      "What is in the box, what tools are needed and what is sold separately",
      "Torque, coding, calibration or professional fitting flagged early",
      "Child height and weight limits rather than vague age claims",
      "Cycle assembly, pedals, reflectors and first-service expectations"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Department Architecture",
    "items": [
      "Braking, batteries, touring, car care, child travel and cycling placed where Halfords shoppers browse",
      "Variants split by size or fitment, never merged to hide a difference",
      "Consumables attached to the job: fluid, filters, locks, pumps and lights",
      "Own-brand comparisons answered with specification, not slogans"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Data Maintenance",
    "items": [
      "New model years and superseded part numbers added on a cycle",
      "Return codes traced back to the attribute that misled the buyer",
      "Discontinued bikes and accessories retired cleanly",
      "Photography refreshed when a connector, tread or bracket changes"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Partner inbox triaged by fitment question, damaged parcel and warranty",
    "Stock feeds watched for fast-moving batteries and seasonal lines",
    "Price checks against Euro Car Parts, GSF, Tredz and Amazon UK"
  ],
  [
    "Cut-off times set by carrier and warehouse, not by optimism",
    "Highlands, islands and Northern Ireland promises shown separately",
    "Installed-part returns inspected before any resale decision"
  ],
  [
    "Motoring Club and campaign periods staffed in advance",
    "Weekly exception list: suppressed SKUs, late parcels, repeat questions",
    "Sterling reporting after commission, carriage and warranty cost"
  ]
];

const organicLists: string[][] = [
  [
    "Registration-led and model-led search terms researched per department",
    "Part numbers placed where search and filters can use them",
    "Wheel, frame, voltage, amp-hour and load ratings completed"
  ],
  [
    "Department browse checked on a phone, not only a desktop grid",
    "Review questions mined for missing compatibility detail",
    "Images that distinguish left from right, front from rear"
  ],
  [
    "Winter and touring content published before demand spikes",
    "Duplicate SKUs merged so reviews are not scattered",
    "Competitor gaps tracked in cycling and touring, not just parts"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign funding agreed SKU by SKU with delivered margin visible",
    "Bundles built around a job: bars, feet, box and straps",
    "No discounting a safety line below its warranty cost"
  ],
  [
    "Spring cycling and summer camping stock committed early",
    "Black Friday effort focused on tools, dash cams and car care",
    "New bike models supported at launch, old colours cleared honestly"
  ],
  [
    "Retail media used only where the partner agreement allows it",
    "Spend paused when fitment returns rise",
    "Promotion judged on kept orders in pounds, not gross clicks"
  ]
];

const healthLists: string[][] = [
  [
    "Wrong-part return rate watched by vehicle family",
    "Battery and aerosol carrier rejections logged",
    "Child-seat and helmet queries answered by trained staff"
  ],
  [
    "Late dispatch separated for parcels, pallets and two-person loads",
    "Damaged roof boxes and bike cartons photographed on return",
    "Suppressed listings traced to the missing attribute"
  ],
  [
    "VAT invoices, WEEE and packaging records kept audit-ready",
    "Review themes coded: fit, fitting, delivery, durability",
    "A short weekly note on what changed and what it cost"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aut-fitment.webp",
    "alt": "A polished blue engine with chrome components and hoses",
    "title": "Engine & fitment detail"
  },
  {
    "img": "/images/aut-catalog.webp",
    "alt": "Warehouse shelving of cartons beside a classic silver car",
    "title": "Parts catalogue depth"
  },
  {
    "img": "/images/aut-acquisition.webp",
    "alt": "A mechanic fitting components under an open bonnet",
    "title": "Fitting guidance"
  },
  {
    "img": "/images/aut-conversion.webp",
    "alt": "A close view of a drilled brake disc and caliper",
    "title": "Braking & safety"
  },
  {
    "img": "/images/aut-insight-seo.webp",
    "alt": "A brake disc and suspension assembly in a workshop",
    "title": "Compatibility close-ups"
  },
  {
    "img": "/images/aut-insight-cro.webp",
    "alt": "A brake and suspension unit mounted on a workshop rig",
    "title": "Specification imagery"
  },
  {
    "img": "/images/aut-insight-retain.webp",
    "alt": "An alloy wheel with a red brake caliper behind it",
    "title": "Wheels & tyres"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a white van",
    "title": "Delivery & returns"
  }
];

const creativeLists: string[][] = [
  [
    "Connector, bracket and tread close-ups that prove the variant",
    "Dimension graphics for roof boxes, carriers and child seats",
    "Rider-height chart beside every complete bike",
    "Tools-required panel for home fitting jobs"
  ],
  [
    "Night beam or reflective detail shown without exaggeration",
    "Car-care results photographed in British daylight",
    "Pack contents laid out, including missing consumables",
    "Short fitting clips where a bracket confuses people"
  ]
];

const journeyLabels = [
  "Registration or rider",
  "Correct fit",
  "Fitting decision",
  "Road-ready"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Confidence in the Fit",
    "items": [
      "Model years and exclusions visible before the basket",
      "Part numbers a driver can cross-check",
      "Load, voltage and size limits in plain English"
    ]
  },
  {
    "title": "Honest Fitting",
    "items": [
      "Time, tools and skill stated without bravado",
      "Coding or calibration named where modern cars need it",
      "No store-fitting promise unless contracted"
    ]
  },
  {
    "title": "Delivery Reality",
    "items": [
      "Bulky lead times separated from small parcels",
      "Remote postcodes priced and dated clearly",
      "Battery and aerosol restrictions explained"
    ]
  },
  {
    "title": "Complete the Job",
    "items": [
      "Clips, fluid, locks, lights and pumps offered sensibly",
      "Service intervals that bring motorists back",
      "Warranty route printed where buyers can find it"
    ]
  }
];

const campaignTimeline = [
  "Range sign-off",
  "Safety file",
  "Stock in UK",
  "Season opens",
  "Cold or holiday peak",
  "Returns review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "British Weather Calendar",
    "items": [
      "Cold snaps drive batteries, jump starters and de-icer",
      "Long evenings sell lights and reflective kit",
      "Heatwaves move air-con, camping and cycle hydration"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Family Moments",
    "items": [
      "School-run bikes and child seats before September",
      "Easter and summer touring: boxes, carriers, tents",
      "Christmas children's bikes assembled and delivered in time"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Offer Discipline",
    "items": [
      "Tool and car-care bundles rather than blanket cuts",
      "Old model-year cycling cleared with the year stated",
      "Fitting consumables protected from loss-making discounts"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Rush",
    "items": [
      "Wrong-fit returns analysed by model family",
      "Damaged bulky cartons fed back to packaging",
      "Next season's buy adjusted while memory is fresh"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Range Gap Review",
    "body": "We compare your SKUs with Halfords' own shelves and named rivals, then say which lines have a credible partner case."
  },
  {
    "num": "02",
    "title": "Compliance Dossier",
    "body": "Safety evidence, labelling, VAT and warranty routes collected before catalogue work begins."
  },
  {
    "num": "03",
    "title": "Fitment Master",
    "body": "Vehicles, bikes, exclusions and cross-references built once, in a form other channels can reuse."
  },
  {
    "num": "04",
    "title": "Launch Rehearsal",
    "body": "Test orders for a bulb, a battery and something bulky; carrier labels and returns paperwork checked end to end."
  },
  {
    "num": "05",
    "title": "Seasonal Trading",
    "body": "Stock, content and campaign funding moved ahead of weather and school holidays."
  },
  {
    "num": "06",
    "title": "Widen Carefully",
    "body": "Adjacent departments or channels added only when return codes show the data is trustworthy."
  }
];

const fitRows = [
  {
    "goal": "Win a partner place",
    "fit": "A narrow, evidenced range with UK service levels a buyer can defend."
  },
  {
    "goal": "Cut wrong-part returns",
    "fit": "Structured fitment, exclusions and connector photography."
  },
  {
    "goal": "Sell complete bikes online",
    "fit": "Sizing, assembly state, bulky delivery and first-service clarity."
  },
  {
    "goal": "Make child travel credible",
    "fit": "R129 detail, height limits and installation guidance."
  },
  {
    "goal": "Survive a cold snap",
    "fit": "Battery stock, carrier approval and honest cut-offs."
  },
  {
    "goal": "Clear model-year stock",
    "fit": "Year-labelled cycling offers before new colours land."
  },
  {
    "goal": "Protect a safety reputation",
    "fit": "Trained answers, traceable batches and fast listing pauses."
  },
  {
    "goal": "Trade beyond Halfords",
    "fit": "One fitment master for eBay Motors, Amazon UK and direct."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "We Start With the Vehicle",
    "body": "A brake disc is not content marketing; it either fits a named car or it comes back."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Curated Means Curated",
    "body": "If the range duplicates the shelf, we tell you before building an application."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Bulky Maths in Sterling",
    "body": "Roof boxes and batteries get their own carriage and damage assumptions."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Safety Files, Not Claims",
    "body": "Seats, helmets and electrics launch with evidence attached."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "British Season Sense",
    "body": "Weather, school terms and touring holidays drive the plan."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Return Codes Read Weekly",
    "body": "Every wrong fit points to a data field we can repair."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "No Borrowed Store Promises",
    "body": "Fitting and collection are claimed only when contracted."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Your Data Stays Yours",
    "body": "Fitment master, compliance files and trading history documented for your team."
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
    "name": "Illustrative: Vehicle accessories brand",
    "sub": "Halfords — motoring",
    "img": "/images/uk-ind-auto.webp",
    "alt": "A mechanic in overalls working on an engine in a garage",
    "gallery": "Fitment data rebuild",
    "challenge": "Good accessories returned because compatibility lived in a vague description.",
    "services": "Catalogue, fitment data and imagery.",
    "strategy": "Structured vehicle and year data, exclusions stated and fitting kits attached.",
    "result": "Fewer wrong-part returns and larger job baskets.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Wrong-part returns"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Higher",
        "label": "Conversion"
      }
    ]
  },
  {
    "name": "Illustrative: Cycling equipment seller",
    "sub": "Halfords — cycling",
    "img": "/images/aus-ind-auto.webp",
    "alt": "A technician servicing a car engine at a workbench",
    "gallery": "Sizing and season reset",
    "challenge": "Bikes and kit sold without rider-height guidance, stocked after spring.",
    "services": "Product data, seasonal planning and promotions.",
    "strategy": "Size tools, safety detail and stock committed before the cycling season.",
    "result": "Steadier sell-through and fewer size returns.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Size returns"
      },
      {
        "value": "Earlier",
        "label": "Season readiness"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Illustrative: Winter motoring range",
    "sub": "Halfords — seasonal motoring",
    "img": "/images/can-ind-auto.webp",
    "alt": "A mechanic leaning over an open engine bay in a workshop",
    "gallery": "Cold-snap readiness",
    "challenge": "Batteries and winter lines planned on average demand, then overwhelmed.",
    "services": "Forecasting, fulfilment and campaign planning.",
    "strategy": "Weather-aware stock, carrier rules for heavy lines and honest lead times.",
    "result": "Availability when motorists actually needed it.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Stockouts"
      },
      {
        "value": "Clearer",
        "label": "Lead times"
      },
      {
        "value": "Healthier",
        "label": "Net margin"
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
    <div className="hal-card-head">
      <span className="hal-tile hal-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="hal-list-card">
      <div className="hal-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function HalfordsSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero hal-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Halfords Seller Management</Pill>
              <h1>Halfords Seller Management for UK Motoring and Cycling Brands</h1>
              <p className="lead">Halfords marketplace seller management is a fitment discipline before it is a marketing one. A driver in Leeds needs brake pads for a particular engine; a parent in Bristol needs an i-Size seat or a bike their child can actually reach the ground on. As a Halfords marketplace agency we build the partner case, compatibility data, safety evidence and bulky delivery that earn a place beside a retailer Britons already trust with cars and bikes.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row hal-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Halfords audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="hal-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aut-hero.webp"
                  alt="A mechanic working under an open bonnet in a workshop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="hal-hero-stats">
                {heroStats.map((s) => (
                  <div className="hal-hero-stat" key={s.label}>
                    <span className="hal-hero-stat-icon">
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
      <section className="section hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Where Halfords sellers come unstuck</h2>
            <p className="lead">Most failures are visible in the returns bay: the wrong trim, a roof bar that ignores a panoramic roof, a helmet with no size guidance. Price is rarely the first problem.</p>
          </div>
          <div className="hal-prob-grid">
            {problems.map((pr) => (
              <article className="hal-prob-card" key={pr.title}>
                <span className="hal-tile hal-tile-orange hal-tile-lg">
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
      <section className="section section-soft hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Halfords marketplace services</h2>
            <p className="lead">Partner readiness through to seasonal trading, sequenced so compliance and fitment are settled before campaign money is discussed.</p>
          </div>
          <div className="hal-services-grid">
            {services.map((sv) => (
              <article className="hal-service-card" key={sv.num}>
                <p className="hal-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="hal-closing">Selling elsewhere in the United Kingdom too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Running the partner account day to day</h2>
            <p className="lead">Fitment questions, carrier exceptions and stock for weather-driven lines, handled on a weekly rhythm your warehouse can keep.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="hal-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Halfords.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listings built around vehicles, riders and jobs</h2>
            <p className="lead">Halfords shoppers filter by car, wheel size, voltage and child height. Catalogue fields therefore do more selling than adjectives ever will.</p>
          </div>
          <div className="hal-ops-grid">
            {catalogCards.map((c) => (
              <article className="hal-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hal-closing">A listing that states its exclusions usually converts better than a longer one that promises universal fit — and it generates far fewer parcels travelling backwards.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Being found by registration, model and size</h2>
            <p className="lead">Search here begins with a car or a rider, not a brand slogan. We structure titles and attributes for that behaviour.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="hal-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Campaigns timed to British weather</h2>
            <p className="lead">De-icer after the frost is clearance. We fund offers around cold snaps, touring holidays, school terms and Christmas bikes, within whatever retail media your agreement permits.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="hal-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Photography that proves the variant</h2>
            <p className="lead">Connectors, brackets, treads and dimensions, shot so a motorist can tell front from rear and left from right on a phone.</p>
          </div>
          <div className="hal-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="hal-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="hal-bullets-card">
            <div className="hal-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="hal-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section hal-page hal-navy">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion is confidence that it fits</h2>
            <p className="lead">Halfords owns checkout; we own everything that makes a driver certain enough to reach it.</p>
          </div>
          <div className="hal-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="hal-journey-item">
                <h4 className="hal-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hal-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hal-conv-grid">
            {conversionCards.map((c) => (
              <article className="hal-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list hal-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="hal-closing hal-closing-navy">Discounts cannot repair doubt about fitment. Certainty, a complete job basket and a believable delivery date are worth more than another ten percent.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Service levels, returns and safety watch</h2>
            <p className="lead">Wrong-fit rates, damaged bulky cartons and unanswered safety questions are the numbers that decide whether a curated partner stays welcome.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Winter motoring, summer touring, school bikes</h2>
            <p className="lead">Demand follows the forecast and the school calendar. Stock and carrier capacity have to be committed while the weather is still unremarkable.</p>
          </div>
          <div className="hal-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="hal-timeline-item">
                <h4 className="hal-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hal-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hal-ops-grid">
            {campaignCards.map((c) => (
              <article className="hal-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hal-closing">Treating January batteries or July roof boxes as ordinary weeks is how good ranges run out at the exact moment Britain needs them.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>From partner case to road-ready range</h2>
            <p className="lead">Six stages, beginning with whether Halfords needs your assortment at all.</p>
          </div>
          <div className="hal-steps-grid">
            {steps.map((st) => (
              <article className="hal-step-card" key={st.num}>
                <p className="hal-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="hal-closing">We would rather narrow a range to the lines that fit the shelf than upload a feed and hope a buyer finds the good parts.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Pick the job you need done</h2>
            <p className="lead">Partner entry, fewer wrong fits, or a cycling range that sells through in season — most brands should start with one.</p>
          </div>
          <div className="hal-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`hal-compare-row${i % 2 === 1 ? " hal-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why motoring brands work with us</h2>
            <p className="lead">Fitment, safety and bulky-delivery discipline, stated plainly enough to audit.</p>
          </div>
          <div className="hal-why-grid">
            {whyUs.map((w) => (
              <article className="hal-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative Halfords engagement patterns</h2>
            <p className="lead">Three illustrative patterns from motoring accessories, cycling and winter lines — directional examples, never guaranteed results or invented statistics.</p>
          </div>
          <div className="hal-case-grid">
            {cases.map((c) => (
              <article className="hal-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="hal-case-sub">{c.sub}</p>
                <Image className="hal-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="hal-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="hal-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="hal-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="hal-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="hal-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="hal-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="hal-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row hal-case-btns">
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
      <section className="section hal-page">
        <div className="container">
          <div className="hal-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Halfords seller FAQs</h2>
            <p className="lead">Eight questions that come up in most Halfords conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section hal-page final-cta-blue hal-cta">
        <div className="container">
          <h2>Is your range right for the Halfords shelf?</h2>
          <p className="lead">Send the assortment and we will review category gap, fitment data, safety files, UK delivery and sterling margin, then name the first two repairs — including if the honest answer is to sell elsewhere first.</p>
          <div className="btn-row hal-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Halfords audit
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
