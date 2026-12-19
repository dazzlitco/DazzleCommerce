import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "refurbed Seller Management Agency | Refurbished Electronics Europe",
  description: "refurbed seller management for vetted refurbishers in Europe: grading, battery and data-wipe standards, warranty, WEEE, VAT and marketplace trading.",
  alternates: { canonical: "https://dazzlecommerce.com/refurbed-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/refurbed-seller-management/",
    siteName: "Dazzle Commerce",
    title: "refurbed Seller Management Agency | Refurbished Electronics Europe",
    description: "refurbed seller management for vetted refurbishers in Europe: grading, battery and data-wipe standards, warranty, WEEE, VAT and marketplace trading.",
  },
  twitter: {
    card: "summary_large_image",
    title: "refurbed Seller Management Agency | Refurbished Electronics Europe",
    description: "refurbed seller management for vetted refurbishers in Europe: grading, battery and data-wipe standards, warranty, WEEE, VAT and marketplace trading.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Who can sell on refurbed?",
    "a": "Professional, vetted refurbishers who can evidence their refurbishment process, grading, warranty and service standards. It is not an open used-goods marketplace, and acceptance, categories and countries are refurbed's decision — never guaranteed."
  },
  {
    "q": "How strict is grading?",
    "a": "Expect defined condition grades and buyers who compare your unit against that definition. We calibrate your workshop grades conservatively, because an optimistic grade returns with a review attached."
  },
  {
    "q": "What about batteries and data wiping?",
    "a": "Battery health thresholds, replacement policy and certified data erasure are core trust standards. Document the process, keep serial-level records, and state what buyers receive in plain language."
  },
  {
    "q": "Which regulations apply?",
    "a": "Depending on model and country: EU VAT or OSS, WEEE and battery producer responsibility, packaging EPR, GPSR safety duties, consumer withdrawal and warranty law, and rules around chargers and accessories. Specialist advice may be needed; we map the questions early."
  },
  {
    "q": "Who handles warranty and returns?",
    "a": "Work to your seller agreement, and budget for it honestly: diagnostics, repair or replacement, cross-border postage and units that come back locked or damaged. Warranty cost belongs in unit margin."
  },
  {
    "q": "How do fees generally work?",
    "a": "Marketplace commission and any programme or payment costs vary by category and terms, on top of refurbishment, freight, returns and warranty. We model margin per grade, not a headline rate."
  },
  {
    "q": "Can we sell accessories and new goods?",
    "a": "Only where the marketplace's current rules and your approval allow. The core promise is refurbished; do not build a plan that depends on exceptions."
  },
  {
    "q": "Who owns the account and data?",
    "a": "Your business — grading records, serial history and catalogue included, documented so they remain an asset across channels."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-mobile-screen",
    "value": "Refurbished",
    "label": "Phones to consoles"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Vetted",
    "label": "Professional sellers"
  },
  {
    "icon": "fa-solid fa-battery-three-quarters",
    "value": "Graded",
    "label": "Battery & condition"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Warranty",
    "label": "Trust evidenced"
  }
];

const heroChecks = [
  "Vetted refurbishers only: we prepare evidence of professional refurbishment, and never guarantee acceptance",
  "Grading, battery health, data wiping and warranty standards documented unit by unit",
  "WEEE, battery, packaging EPR, GPSR and EU VAT duties mapped for each country you serve"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Treating it as used listings",
    "body": "Private-seller habits brought to a vetted refurbisher marketplace."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Grades that flatter",
    "body": "Workshop optimism that buyers correct in reviews."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Battery health vague",
    "body": "'Tested' instead of a threshold, policy and replacement promise."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Data wiping unevidenced",
    "body": "Erasure claimed without process, tooling or serial records."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Warranty cost unbudgeted",
    "body": "Claims treated as surprises instead of a per-unit cost."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Model data incomplete",
    "body": "Storage, colour, keyboard layout or network limits missing."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Keyboard and plug surprises",
    "body": "Laptops and chargers wrong for the destination country."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Accessory corners cut",
    "body": "Unbranded chargers undermining a carefully refurbished device."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Launch cycles ignored",
    "body": "Older models held at yesterday's price after a new release."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Finite stock, infinite promises",
    "body": "Graded units oversold across channels."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Returns coming back locked",
    "body": "No process for accounts, locks or swapped units."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "WEEE and EPR forgotten",
    "body": "Producer-responsibility duties found after country launch."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "refurbed Account Management",
    "body": "Vetting readiness, grade calibration and the weekly trading rhythm once approved.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Graded Catalogue Management",
    "body": "Models, specs, conditions and serial-level availability kept truthful."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Model-Led Discovery",
    "body": "Coverage by model, storage, grade and country where demand actually sits.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions Where Eligible",
    "body": "Marketplace programmes and campaigns modelled on margin per grade.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Launch & Season Planning",
    "body": "Trade-in waves, back-to-school and Christmas planned on supply and demand."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Condition Photography",
    "body": "Grade-true imagery, screens, ports and what's in the box.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Trust Work",
    "body": "Battery, warranty and data-wipe clarity that closes the gap to new.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Defect and warranty economics, plus Back Market-style and general channels where suitable.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Demand by model, storage, grade and country, against new-device prices",
      "Rival refurbisher grade and warranty analysis",
      "Compliance mapping: WEEE, batteries, EPR, GPSR, VAT and consumer law"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Exact model, storage, colour, layout and network detail",
      "Condition defined in buyer language, with typical marks shown",
      "Battery policy, data wiping, warranty and included accessories up front",
      "Localised specs — keyboards, plugs and bands differ by country"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Grades separated, never blended to clear stock",
      "Serial-level availability behind each offer",
      "Consoles, laptops and phones structured by how buyers filter",
      "Ageing models distinguished from current demand"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Returns traced to grade, battery or spec cause",
      "Repricing around launches and new-device promotions",
      "Defect-prone batches pulled before they become reviews",
      "Grade mix rebalanced toward kept margin"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Vetting file, process evidence and range reviews maintained",
    "Serial stock and grade availability synced across channels",
    "Country pricing watched against new and refurbished rivals"
  ],
  [
    "Buyer questions answered with unit-level facts",
    "Secure, tracked dispatch for high-value devices",
    "Returns triage: locks, damage, swaps and diagnostics"
  ],
  [
    "Warranty claims handled to a published standard",
    "Reporting on defect rate, kept margin and grade mix",
    "Weekly exceptions: battery complaints first"
  ]
];

const organicLists: string[][] = [
  [
    "Model, storage and grade coverage where buyers search",
    "Complete specifications feeding every filter",
    "Condition language matched to marketplace definitions"
  ],
  [
    "Correct category and variant structure",
    "Grade-true imagery earning trust in grids",
    "Ratings protected by conservative grading"
  ],
  [
    "Price against new devices, delivery and warranty included",
    "Seasonal models surfaced before gift peaks",
    "Rival grade availability tracked"
  ]
];

const paidLists: string[][] = [
  [
    "Offers built by grade margin and stock age",
    "Programme visibility only where eligible",
    "Bundles with cases, chargers and protection where allowed"
  ],
  [
    "Timing around launches, school and Christmas",
    "Creative that explains refurbished value honestly",
    "New model supply introduced without crashing older stock"
  ],
  [
    "Discount modelled after commission, warranty and returns",
    "Budget split across refurbed and adjacent channels",
    "Promotion judged on kept units"
  ]
];

const healthLists: string[][] = [
  [
    "Defect, battery and grading complaints monitored together",
    "Suppressed offers investigated by data cause",
    "Dispatch and loss rates on high-value parcels"
  ],
  [
    "Warranty claim rate and turnaround by model",
    "Stock age by model generation",
    "Country price and currency drift"
  ],
  [
    "WEEE, EPR, GPSR and VAT registrations current",
    "Launch and trade-in calendar awareness",
    "Exception reporting a workshop can act on"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-specification.webp",
    "alt": "A smartphone beside a mouse, stylus and keyboard on a desk",
    "title": "Phones & specification"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "Cables, chargers and a mouse organised in a black tech case",
    "title": "Accessories & contents"
  },
  {
    "img": "/images/elc-insight-seo.webp",
    "alt": "A desktop monitor showing a mountain lake above a keyboard",
    "title": "Laptops & desktops"
  },
  {
    "img": "/images/elc-insight-retention.webp",
    "alt": "Four orange braided charging cables against a blue background",
    "title": "Charging & cables"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "Shelves of headphones and speakers in a bright electronics store",
    "title": "Audio ranges"
  },
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper looking at cameras in glass display cabinets",
    "title": "Cameras & devices"
  },
  {
    "img": "/images/elc-insight-conversion.webp",
    "alt": "Shelves of boxed smart bulbs and plugs in a store",
    "title": "Boxed & tested"
  },
  {
    "img": "/images/ecs-technical.webp",
    "alt": "Hands typing on a laptop showing code and analytics charts",
    "title": "Testing & data"
  }
];

const creativeLists: string[][] = [
  [
    "Grade-true photos, including typical marks",
    "Screen-on and battery-health visuals where appropriate",
    "What's-in-the-box and charger detail",
    "Ports, hinges and keyboard layouts shown"
  ],
  [
    "Data-wipe and testing process explainers",
    "Warranty and returns graphics in plain language",
    "Consistent colour across grades",
    "Short clips of diagnostics for trust"
  ]
];

const journeyLabels = [
  "Model chosen",
  "Grade compared",
  "Warranty checked",
  "Device kept"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Value",
    "items": [
      "Price framed against new, honestly",
      "Grade mix for every budget",
      "Protection and accessories where allowed"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Condition shown, not hidden",
      "Exact specs and layouts",
      "Real availability by grade"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Battery and data-wipe standards",
      "Warranty speed and scope",
      "Returns without a fight"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Trade-in and upgrade paths",
      "Accessories that fit the device",
      "Next model when the cycle turns"
    ]
  }
];

const campaignTimeline = [
  "Vetting",
  "Grading & compliance",
  "Catalogue ready",
  "Launch wave",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Device Calendar",
    "items": [
      "Model launches, trade-ins, back-to-school, Christmas and January value",
      "Supply forecast separately from demand",
      "Secure carrier capacity for peak value"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Offer Mechanics",
    "items": [
      "Grade-level offers with warranty cost inside",
      "Markdown on ageing generations, not current stock",
      "New-device price watching during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Coverage completed before visibility",
      "Condition content refreshed ahead of gifts",
      "Consoles and laptops timed to their seasons"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Kept margin after warranty and returns",
      "Defect quality of peak batches",
      "Grade lessons into the next cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Vetting Audit",
    "body": "Process, grading, data wiping, battery policy and warranty evidence reviewed."
  },
  {
    "num": "02",
    "title": "Unit Economics",
    "body": "Margin by model and grade, with commission, freight, returns and claims inside."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "Countries, categories and launch cycles sequenced with named owners."
  },
  {
    "num": "04",
    "title": "Calibrate & List",
    "body": "Grades aligned conservatively, catalogue and compliance completed."
  },
  {
    "num": "05",
    "title": "Trade the Cycles",
    "body": "Availability and eligible promotions timed to launches and gifts."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Defect rates weekly, then more models, countries or channels."
  }
];

const fitRows = [
  {
    "goal": "Get vetted and launch",
    "fit": "Evidence file and readiness case — acceptance never guaranteed."
  },
  {
    "goal": "Reduce condition returns",
    "fit": "Grade calibration and grade-true content."
  },
  {
    "goal": "Improve model discovery",
    "fit": "Coverage, specs and availability by country."
  },
  {
    "goal": "Protect margin per unit",
    "fit": "Grade mix, launch repricing and warranty economics."
  },
  {
    "goal": "Win Christmas",
    "fit": "Console and phone supply secured before gift demand."
  },
  {
    "goal": "Protect seller standing",
    "fit": "Defect, battery and warranty-speed monitoring."
  },
  {
    "goal": "Clear ageing generations",
    "fit": "Disciplined markdown before the next launch reprices them."
  },
  {
    "goal": "Expand in Europe",
    "fit": "WEEE, EPR, VAT and language work country by country."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Graded-Stock Thinking",
    "body": "Finite units with histories, not endless new-goods SKUs."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Vetting",
    "body": "We say what evidence is missing before you apply."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Conservative Grading",
    "body": "Ratings are worth more than one optimistic unit."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Warranty Economics",
    "body": "Claims costed per model, not discovered quarterly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Launch-Cycle Discipline",
    "body": "Supply and repricing planned around releases."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Returns Forensics",
    "body": "Locks, batteries and grades traced to cause."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Kept units and net margin by grade."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Care",
    "body": "Inventory allocated, never oversold across marketplaces."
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
    "name": "Phone refurbisher, illustrative",
    "sub": "refurbed — smartphones",
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Wooden shelves of headphones and round speakers in a store",
    "gallery": "Grade calibration",
    "challenge": "Optimistic grades returning with poor reviews.",
    "services": "Grading, content and warranty work.",
    "strategy": "Conservative grades, battery policy stated, typical marks shown.",
    "result": "Fewer condition returns in this pattern.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Condition returns"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      },
      {
        "value": "Clearer",
        "label": "Battery trust"
      }
    ]
  },
  {
    "name": "Laptop specialist, illustrative",
    "sub": "refurbed — laptops",
    "img": "/images/aus-ind-electronics.webp",
    "alt": "Headphones and speakers on slatted wooden shelving",
    "gallery": "Country-ready laptops",
    "challenge": "Keyboard layouts and plugs wrong for destination markets.",
    "services": "Catalogue, compliance and pricing.",
    "strategy": "Layout-level offers, WEEE and VAT mapped per country.",
    "result": "Cleaner cross-border sales in this pattern.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Spec returns"
      },
      {
        "value": "Wider",
        "label": "Country reach"
      },
      {
        "value": "Healthier",
        "label": "Unit margin"
      }
    ]
  },
  {
    "name": "Console seller, illustrative",
    "sub": "refurbed — gaming",
    "img": "/images/usa-ind-electronics.webp",
    "alt": "Dark shelving filled with headphones and cameras",
    "gallery": "Gift-season supply",
    "challenge": "Consoles sourced after Christmas demand had priced up.",
    "services": "Forecasting, bundles and campaigns.",
    "strategy": "Supply committed early, controllers and warranty clear.",
    "result": "Availability when gift buyers arrived.",
    "metrics": [
      {
        "value": "Earlier",
        "label": "Supply"
      },
      {
        "value": "Fewer",
        "label": "Stockouts"
      },
      {
        "value": "Larger",
        "label": "Bundles"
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
    <div className="ref-card-head">
      <span className="ref-tile ref-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ref-list-card">
      <div className="ref-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function RefurbedSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ref-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">refurbed Seller Management</Pill>
              <h1>refurbed Seller Management for Vetted Refurbishers in Europe</h1>
              <p className="lead">refurbed sells reassurance as much as phones, laptops and consoles: a European marketplace for refurbished electronics where sellers are vetted refurbishers, not anonymous used-goods listers. Grading honesty, battery health, certified data wiping and warranty handling are the entry ticket and the ranking factor. We help professional refurbishers prove that standard, then trade graded inventory without racing their own margin to the bottom.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ref-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a refurbed audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ref-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-acquisition-2.webp"
                  alt="Headphones, a smartphone, a smartwatch and a closed laptop on a white desk"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ref-hero-stats">
                {heroStats.map((s) => (
                  <div className="ref-hero-stat" key={s.label}>
                    <span className="ref-hero-stat-icon">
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
      <section className="section ref-page">
        <div className="container">
          <div className="ref-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>refurbed challenges we solve for refurbishers</h2>
            <p className="lead">A scratch described accurately sells. A scratch discovered on unboxing costs a return, a review and possibly your standing. Most refurbed problems are quality-system problems wearing marketing clothes.</p>
          </div>
          <div className="ref-prob-grid">
            {problems.map((pr) => (
              <article className="ref-prob-card" key={pr.title}>
                <span className="ref-tile ref-tile-orange ref-tile-lg">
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
      <section className="section section-soft ref-page">
        <div className="container">
          <div className="ref-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our refurbed services</h2>
            <p className="lead">Eight services built around graded, finite inventory — every unit has a condition, a battery and a history, unlike new-goods retail.</p>
          </div>
          <div className="ref-services-grid">
            {services.map((sv) => (
              <article className="ref-service-card" key={sv.num}>
                <p className="ref-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ref-closing">Selling graded stock elsewhere in Europe too? See <Link href="/platforms/">all platforms we support</Link> before splitting inventory blindly.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ref-page">
        <div className="container">
          <div className="ref-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Refurbisher account &amp; inventory management</h2>
            <p className="lead">Serial-level stock, grade mix, warranty claims and country delivery promises, run as one operation rather than a feed and a hope.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ref-closing">The same discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to serial-level stock.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ref-page">
        <div className="container">
          <div className="ref-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Graded catalogue &amp; condition-data optimization</h2>
            <p className="lead">The catalogue must translate your workshop grades into the marketplace's condition language without flattering a single unit.</p>
          </div>
          <div className="ref-ops-grid">
            {catalogCards.map((c) => (
              <article className="ref-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ref-closing">If your best and worst unit in a grade look different to a buyer, the grade is too wide.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ref-page">
        <div className="container">
          <div className="ref-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>refurbed search &amp; model-led visibility</h2>
            <p className="lead">Buyers search a model, storage size and condition, then compare price against new. Visibility follows complete specs, honest grades and availability.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ref-closing">Model-led marketplace search and Google differ; our web method is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ref-page">
        <div className="container">
          <div className="ref-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>refurbed promotions &amp; paid growth</h2>
            <p className="lead">Promotional options depend on eligibility and marketplace programmes. Where available, we aim them at model cycles and gift seasons, not blanket discounting.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ref-closing">Our wider paid methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ref-page">
        <div className="container">
          <div className="ref-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Condition content &amp; product creative</h2>
            <p className="lead">Refurbished creative has a different job: show what a grade really looks like. Eight asset types below, in the order sceptical buyers need them.</p>
          </div>
          <div className="ref-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ref-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ref-bullets-card">
            <div className="ref-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ref-closing">Condition photography standards are covered on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ref-page ref-navy">
        <div className="container">
          <div className="ref-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion when trust is the product</h2>
            <p className="lead">The rival is not only another refurbisher; it is a new device on finance. Conversion means closing the trust and value gap before checkout.</p>
          </div>
          <div className="ref-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ref-journey-item">
                <h4 className="ref-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ref-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ref-conv-grid">
            {conversionCards.map((c) => (
              <article className="ref-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ref-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ref-closing ref-closing-navy">Cheapest graded unit wins the click and often loses the month. Trust, battery clarity and warranty speed keep margin.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ref-page">
        <div className="container">
          <div className="ref-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Quality, warranty &amp; seller performance</h2>
            <p className="lead">Defect rates, battery complaints and warranty speed decide whether a vetted seller stays vetted. This layer watches them weekly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ref-page">
        <div className="container">
          <div className="ref-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Launch cycles &amp; seasonal peaks</h2>
            <p className="lead">New model launches flood trade-ins, back-to-school moves laptops, Christmas moves consoles. Supply and demand peak at different moments.</p>
          </div>
          <div className="ref-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ref-timeline-item">
                <h4 className="ref-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ref-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ref-ops-grid">
            {campaignCards.map((c) => (
              <article className="ref-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ref-closing">A launch-week trade-in wave is supply arriving exactly when older models reprice. Plan both sides together.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ref-page">
        <div className="container">
          <div className="ref-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our refurbed growth process</h2>
            <p className="lead">Six steps, vetting readiness first. Polishing listings for an operation that cannot evidence data wiping is wasted money.</p>
          </div>
          <div className="ref-steps-grid">
            {steps.map((st) => (
              <article className="ref-step-card" key={st.num}>
                <p className="ref-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ref-closing">Quality system first, promotion second. Advertising cannot outrun a defect rate.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ref-page">
        <div className="container">
          <div className="ref-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>refurbed services by business goal</h2>
            <p className="lead">Start from the constraint: approval, grade mix, defect rate or margin per unit. Most refurbishers need two of these, not eight.</p>
          </div>
          <div className="ref-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ref-compare-row${i % 2 === 1 ? " ref-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ref-page">
        <div className="container">
          <div className="ref-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for refurbed</h2>
            <p className="lead">Eight reasons grounded in graded inventory and warranty economics. Ask us to show the working.</p>
          </div>
          <div className="ref-why-grid">
            {whyUs.map((w) => (
              <article className="ref-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ref-page">
        <div className="container">
          <div className="ref-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>refurbed results &amp; case patterns</h2>
            <p className="lead">Three illustrative engagement patterns for phones, laptops and consoles in Europe — directional outcomes, never guaranteed acceptance or results.</p>
          </div>
          <div className="ref-case-grid">
            {cases.map((c) => (
              <article className="ref-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ref-case-sub">{c.sub}</p>
                <Image className="ref-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ref-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ref-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ref-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ref-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ref-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ref-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ref-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ref-case-btns">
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
      <section className="section ref-page">
        <div className="container">
          <div className="ref-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>refurbed FAQs</h2>
            <p className="lead">Eight questions refurbishers ask us first. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ref-page final-cta-blue ref-cta">
        <div className="container">
          <h2>Find out if your operation is refurbed-ready</h2>
          <p className="lead">Book a refurbed audit. We will review vetting readiness, grading and data-wipe evidence, battery policy, warranty cost and unit margin by country, and tell you which two fixes matter first.</p>
          <div className="btn-row ref-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a refurbed audit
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
