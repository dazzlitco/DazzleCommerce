import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Currys Seller Management | UK Electricals Marketplace",
  description: "Sell electricals through Currys Marketplace the prepared way: UKCA, WEEE, VAT and Peak-ready listings. Request an honest eligibility audit.",
  alternates: { canonical: "https://dazzlecommerce.com/currys-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/currys-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Currys Seller Management | UK Electricals Marketplace",
    description: "Sell electricals through Currys Marketplace the prepared way: UKCA, WEEE, VAT and Peak-ready listings. Request an honest eligibility audit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Currys Seller Management | UK Electricals Marketplace",
    description: "Sell electricals through Currys Marketplace the prepared way: UKCA, WEEE, VAT and Peak-ready listings. Request an honest eligibility audit.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Currys — marketplace or supplier?",
    "a": "Two doors: Currys Marketplace as a selected third-party seller where your category is open, or supplying Currys' own range through its buying teams. Either way expect company, VAT and compliance documents, a category case, complete specification data and a delivery and returns model that meets retail standards. We assess which door is realistic and prepare the file; Currys decides, so treat guaranteed-listing offers as a warning."
  },
  {
    "q": "Who is eligible to sell on Currys?",
    "a": "Businesses that can invoice with UK VAT handled correctly, evidence UKCA and product safety, meet WEEE and battery producer obligations where they apply, provide energy labels for regulated appliances, and service British customers — delivery, faults, guarantees and returns under UK consumer law. Category fit matters: electricals and their accessories extend Currys; general merchandise does not. Overseas brands usually need UK stock, a VAT position and a credible returns route first."
  },
  {
    "q": "What are Currys seller fees?",
    "a": "Currys seller fees are set in the marketplace agreement and generally vary by category, with commission the core element and possible costs around services, retail media or logistics; supplier terms are different again. We will not invent a percentage. Once terms are offered we model each model after commission, delivery, installation or recycling expectations, fault and return rates and Peak discounting."
  },
  {
    "q": "What compliance do Currys electricals need in the UK?",
    "a": "Commonly UKCA marking and technical documentation, electrical safety and EMC requirements, energy labelling for appliances and displays, WEEE producer registration and recycling obligations, battery rules, packaging EPR, and clear guarantee and spare-parts information. Smart products add radio and product-security expectations. We map your exact list before application, because a missing label stalls a launch faster than a weak title."
  },
  {
    "q": "Who handles Currys delivery, installation and recycling?",
    "a": "It depends on route and category. Currys shoppers are used to booked delivery slots, installation and old-appliance recycling on major appliances, and fast parcel delivery on smaller tech. Marketplace sellers must state clearly what is and is not included, price two-person delivery honestly, and never let a listing imply a service the operation cannot provide."
  },
  {
    "q": "Why are our Currys models visible but not selling?",
    "a": "Usually filters and comparison: missing capacity, dimensions, energy class or compatibility attributes, no port or in-the-box imagery, an ageing model priced like its replacement, or delivery dates AO and Argos beat easily. Electricals shoppers compare tables; incomplete tables get eliminated."
  },
  {
    "q": "How should we plan Peak on Currys?",
    "a": "Backwards from Black Friday and Christmas delivery cut-offs: stock and delivery capacity committed in summer, specifications and imagery finished early, discount depth modelled after returns, accessories attached, and January clearance planned for whatever Peak leaves behind. Fans, laptops and TVs have their own spikes — heatwaves, back to school and sporting summers."
  },
  {
    "q": "Who owns our Currys store and catalogue?",
    "a": "You do — the seller account, specification data, imagery, registrations and trading history. We work with granted access, document model and pricing decisions, and hand everything back cleanly if you build an in-house UK team."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-plug",
    "value": "Curated",
    "label": "Marketplace selection"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "UK-ready",
    "label": "UKCA · WEEE · VAT"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Spec-complete",
    "label": "Filters that find you"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Peak-planned",
    "label": "Black Friday to January"
  }
];

const heroChecks = [
  "Selected marketplace sellers and curated supplier routes: we prepare the case, Currys decides — acceptance is never guaranteed",
  "UKCA, energy labelling, WEEE and battery obligations, VAT and UK consumer law mapped before application",
  "Margin modelled after commission, delivery, installation expectations, faults and Peak discounting, model by model"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No category case",
    "body": "A full catalogue sent to a specialist that selects sellers by range fit, then silence."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "UKCA or WEEE missing",
    "body": "Safety, energy-label or producer-registration gaps discovered mid-onboarding."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible in filters",
    "body": "Capacity, screen size, RAM or energy class absent, so comparison never includes you."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Model numbers muddled",
    "body": "Superseded models, regional variants and EANs confused until shoppers stop trusting the page."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "No ports, no scale",
    "body": "TVs and laptops photographed floating, connections and room size left to imagination."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery AO would beat",
    "body": "Vague windows on major appliances while rivals offer booked slots and recycling."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak entered in November",
    "body": "Black Friday stock, specs and delivery capacity improvised at the worst possible moment."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Faults and returns unpriced",
    "body": "Dead-on-arrival units, change-of-mind returns and graded stock never in the maths."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Technical questions, scripted answers",
    "body": "Compatibility questions answered late by people who cannot read a spec sheet."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Hero models dry, old models full",
    "body": "Cash in ageing stock while the current model sells out in Peak week."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Accessories unattached",
    "body": "Cables, mounts, cases, filters and care plans nowhere near the main product."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Only selling on discount",
    "body": "Full-price pages never earning trust, so every month waits for an event."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Currys Account Management",
    "body": "Marketplace application or supplier case, then daily trading model by model.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Specifications & Catalogue",
    "body": "Model data, energy labels, attributes and compatibility to retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Currys.co.uk Search & Filters",
    "body": "Model-number and specification search, category placement and attribute completeness.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Retail Media & Events",
    "body": "Sponsored and promotional visibility where eligible, modelled after returns.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Black Friday, Christmas cut-offs, January sales, back to school and heatwaves planned ahead."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Tech Creative",
    "body": "Ports, scale, controls and in-the-box imagery that survives comparison.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Attach Rate",
    "body": "Compatibility clarity, accessories and care attached, delivery certainty up front.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Lifecycle Analytics",
    "body": "Sell-through by model age, then Argos, AO-style or direct expansion when Currys works.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Before the feed",
    "items": [
      "Currys range, marketplace gaps and price tiers mapped",
      "Model, variant and EAN structure cleaned up",
      "UKCA, WEEE, energy-label and document needs listed"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "The product page",
    "items": [
      "Brand, model and deciding specification in the title",
      "Capacity, dimensions, noise, energy class, chipset, ports",
      "Guarantee, spare parts, installation and recycling stated",
      "What is in the box, and what must be bought separately"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Range architecture",
    "items": [
      "Variants by size, capacity and specification as filters work",
      "Current models separated from clearance and graded lines",
      "Category placement matching Currys departments",
      "Accessories linked: mounts, cables, filters, cases"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "As models age",
    "items": [
      "Sell-through and fault rate reviewed by model",
      "Return reasons fed back into specs and imagery",
      "Superseded models re-priced before they strand",
      "Documents and labels kept current"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Seller account, category approvals and range reviews",
    "Specifications, prices and compliance documents maintained",
    "Price checks against AO, Argos, John Lewis and Amazon"
  ],
  [
    "Technical questions answered by people who read spec sheets",
    "Dispatch, booked delivery and installation expectations tracked",
    "Faults, returns and graded stock handled cleanly"
  ],
  [
    "Peak and campaign deadlines owned",
    "Reporting on sell-through, faults and net margin",
    "Weekly fixes ordered by Peak risk"
  ]
];

const organicLists: string[][] = [
  [
    "Model-number, capacity and chipset search terms",
    "Titles led by brand, model and specification",
    "Every filter attribute completed, energy class included"
  ],
  [
    "Category placement inside Currys departments",
    "First images that read at grid size",
    "Ratings and service protected as ranking inputs"
  ],
  [
    "Delivered price and guarantee checked against rivals",
    "Seasonal terms for school, sport, cooling and Christmas",
    "Superseded models stopped from cannibalising current ones"
  ]
];

const paidLists: string[][] = [
  [
    "Black Friday offers modelled after commission and returns",
    "Sponsored placements where Currys offers them, tested by category",
    "Bundles attaching mounts, cables, filters and care"
  ],
  [
    "Spend timed to Peak, back to school, sport and heatwaves",
    "Launch support separated from clearance",
    "Credit and event mechanics planned, not improvised"
  ],
  [
    "Discount depth checked against fault and return rates",
    "Budgets split so Amazon does not undercut Currys",
    "Judged on contribution, not Peak revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Dispatch, message and cancellation service levels",
    "Suppressed or non-compliant listings flagged fast",
    "Booked delivery and installation performance"
  ],
  [
    "Faults and returns by model and cause",
    "Stock cover on hero models through Peak",
    "Price drift against AO, Argos and Amazon"
  ],
  [
    "UKCA, WEEE, energy-label and document expiry watch",
    "Christmas cut-offs and campaign deadlines owned",
    "One short exception list each week"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing electronics in a brightly lit store",
    "title": "Electricals retail, browsed properly"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A laptop, mouse and phone laid out for comparison",
    "title": "Laptops and phones compared by spec"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "Electronics products across their lifecycle stages",
    "title": "Model lifecycles, current to clearance"
  },
  {
    "img": "/images/elc-insight-conversion.webp",
    "alt": "Analytics charts for electronics conversion",
    "title": "Conversion data by category"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and speakers on slatted wooden shelving",
    "title": "Audio: headphones and speakers"
  },
  {
    "img": "/images/case-vac-vacuums.webp",
    "alt": "Vacuum cleaners arranged in a retail display",
    "title": "Floorcare ranges at retail scale"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a van",
    "title": "Booked home delivery"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "title": "UK operations in Peak week"
  }
];

const creativeLists: string[][] = [
  [
    "Ports and connection diagrams",
    "Room scale for TVs and major appliances",
    "In-the-box and cable photography",
    "Control and display close-ups"
  ],
  [
    "Energy and capacity graphics shoppers can scan",
    "Black Friday and Christmas campaign sets",
    "Short setup and feature clips",
    "Packaging shots that set delivery expectations"
  ]
];

const journeyLabels = [
  "Shortlist",
  "Spec comparison",
  "Delivery booked",
  "Accessories next"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Priced against the tabs",
    "items": [
      "Delivered price versus AO, Argos and Amazon",
      "Current models distinct from clearance",
      "Event prices planned months ahead"
    ]
  },
  {
    "title": "Specified completely",
    "items": [
      "Every filter and table filled",
      "Ports, scale and box contents shown",
      "Honest stock and delivery slots"
    ]
  },
  {
    "title": "Reassured properly",
    "items": [
      "Guarantee and faults explained",
      "Installation and recycling clear",
      "Technical answers, fast"
    ]
  },
  {
    "title": "Back for accessories",
    "items": [
      "Filters, cables and care easy to reorder",
      "Launches worth returning for",
      "A store shoppers bookmark"
    ]
  }
];

const campaignTimeline = [
  "Application",
  "Compliance",
  "Specs ready",
  "Stock in",
  "Peak",
  "January review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The electricals year",
    "items": [
      "Back to school, Black Friday, Christmas, Boxing Day, January",
      "Sporting summers for TVs, heatwaves for cooling",
      "Stock and delivery capacity committed in summer"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Offer mechanics",
    "items": [
      "Bundles and attach over blanket cuts",
      "Markdowns by model age, not panic",
      "Delivered price watched across UK rivals"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Peak visibility",
    "items": [
      "Specs and imagery finished before traffic",
      "New models launched into existing demand",
      "Retail media only where contribution survives"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "January reckoning",
    "items": [
      "Margin after commission, delivery, faults and returns",
      "Ageing models cleared deliberately",
      "Forecast errors written into next Peak"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Eligibility audit",
    "body": "Category fit, UKCA and WEEE status, VAT, specification data and Peak timing."
  },
  {
    "num": "02",
    "title": "Department and margin study",
    "body": "Currys' range, rival delivered prices and SKU economics after faults and returns."
  },
  {
    "num": "03",
    "title": "Application and compliance",
    "body": "Marketplace or supplier file built alongside labels and registrations."
  },
  {
    "num": "04",
    "title": "Catalogue by model",
    "body": "Specifications, filters, ports and in-the-box creative completed."
  },
  {
    "num": "05",
    "title": "Launch before a spike",
    "body": "Stock, delivery capacity and offers ahead of school, sport or Peak."
  },
  {
    "num": "06",
    "title": "Trade the lifecycle",
    "body": "Service, faults and model age weekly; clearance planned, not discovered."
  }
];

const fitRows = [
  {
    "goal": "Get accepted on Currys Marketplace",
    "fit": "Category case, compliance and specifications as one credible application."
  },
  {
    "goal": "Fix invisible listings",
    "fit": "Filters, tables, ports and model data rebuilt."
  },
  {
    "goal": "Be found on currys.co.uk",
    "fit": "Model-number search, attributes and department placement."
  },
  {
    "goal": "Win Peak without losing money",
    "fit": "Stock, delivery capacity and discount maths from summer."
  },
  {
    "goal": "Cut faults and returns",
    "fit": "Compatibility clarity, honest specs and better packaging feedback."
  },
  {
    "goal": "Protect service standing",
    "fit": "Technical answers, dispatch discipline and clean faults handling."
  },
  {
    "goal": "Clear ageing models",
    "fit": "Timed markdowns and bundles before replacements strand them."
  },
  {
    "goal": "Expand UK electricals",
    "fit": "Currys alongside Argos and direct, pricing kept in harmony."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-plug",
    "title": "Electricals, specifically",
    "body": "Model lifecycles, energy labels and booked delivery — not generic marketplace playbooks."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Straight about marketplace selection",
    "body": "Currys chooses its sellers. We prepare you and never sell acceptance."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "UK compliance fluency",
    "body": "UKCA, WEEE, batteries, packaging EPR, VAT and consumer law mapped early."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Specification discipline",
    "body": "Filters treated as media, because on Currys they are."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak planned in summer",
    "body": "Stock, specs and delivery capacity before November panic."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Faults in the maths",
    "body": "Returns, graded stock and guarantees priced per model."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Net-of-returns reporting",
    "body": "Net after commission, delivery and returns."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Rivals in view",
    "body": "AO, Argos, John Lewis and Amazon checked as shoppers check them."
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
    "name": "Audio brand",
    "sub": "Illustrative — Currys Marketplace, headphones",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop",
    "gallery": "Specifications rebuilt",
    "challenge": "Strong headphones with no battery, codec or fit detail, losing every filter and comparison.",
    "services": "Catalogue, creative, Peak planning.",
    "strategy": "Complete specification tables, in-the-box imagery and Black Friday stock committed in summer.",
    "result": "Found in filters, compared with confidence, calmer Peak.",
    "metrics": [
      {
        "value": "Found",
        "label": "In filters"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
      }
    ]
  },
  {
    "name": "Floorcare range",
    "sub": "Illustrative — Currys, vacuums and appliances",
    "img": "/images/uk-case-vac.webp",
    "alt": "Vacuum cleaners displayed in a bright retail space",
    "gallery": "Lifecycle under control",
    "challenge": "Ageing models tying up cash while replacements launched with unfinished pages.",
    "services": "Range operations, campaigns, analytics.",
    "strategy": "Model-age markdown cadence, launch specs ready early, filters and accessories attached.",
    "result": "Aged stock cleared deliberately and margin steadier by season.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Steadier",
        "label": "Margin"
      },
      {
        "value": "More",
        "label": "Attach sales"
      }
    ]
  },
  {
    "name": "Small kitchen appliances",
    "sub": "Illustrative — Currys, kitchen tech",
    "img": "/images/uk-case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "gallery": "Beyond the discount",
    "challenge": "Sales only in events, capacity and dimensions missing, hero lines dry in December.",
    "services": "Specifications, availability, promotions.",
    "strategy": "Capacity-led pages, Peak stock cover and accessory bundles priced after returns.",
    "result": "More full-price trading and larger baskets.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Baskets"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
      },
      {
        "value": "Better",
        "label": "Peak cover"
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
    <div className="cur-card-head">
      <span className="cur-tile cur-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="cur-list-card">
      <div className="cur-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function CurrysSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero cur-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Currys Marketplace · United Kingdom</Pill>
              <h1>Currys Seller Management for UK Electricals Brands</h1>
              <p className="lead">Currys is Britain's electricals specialist: televisions, computing, major and small appliances, mobile, gaming and the accessories around them, sold on currys.co.uk and through a national store estate, with delivery, installation, recycling, repair and credit wrapped around the product. Currys Marketplace has opened that shopfront to selected third-party sellers, but the bar stayed retail. We prepare brands for that curated route — or a supplier conversation — and run the catalogue model by model, Peak included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row cur-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request a Currys audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  View pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="cur-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/uk-ind-electronics.webp"
                  alt="Headphones and speakers arranged on wooden shelving"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="cur-hero-stats">
                {heroStats.map((s) => (
                  <div className="cur-hero-stat" key={s.label}>
                    <span className="cur-hero-stat-icon">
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
      <section className="section cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              Why Electricals Stall
            </Pill>
            <h2>Where good electricals lose the Currys comparison</h2>
            <p className="lead">Nobody buys a washing machine on a whim. Capacity, spin speed, energy rating, dimensions, delivery slot and what happens to the old one decide it — and listings that dodge those questions lose to rivals that answer them.</p>
          </div>
          <div className="cur-prob-grid">
            {problems.map((pr) => (
              <article className="cur-prob-card" key={pr.title}>
                <span className="cur-tile cur-tile-orange cur-tile-lg">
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
      <section className="section section-soft cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Our Currys Work
            </Pill>
            <h2>Currys services for TVs, computing, appliances and accessories</h2>
            <p className="lead">Eight services in Currys order: is the category open and the range right, are UKCA, WEEE and energy labels in order, can you deliver in Peak week — and only then, how much retail media should we buy?</p>
          </div>
          <div className="cur-services-grid">
            {services.map((sv) => (
              <article className="cur-service-card" key={sv.num}>
                <p className="cur-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="cur-closing">Comparing UK electricals routes? See our <Link href="/argos-seller-management/">Argos</Link> work or browse <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-globe" center>
              Store Operations
            </Pill>
            <h2>Running a Currys store when Peak hits</h2>
            <p className="lead">Orders, technical questions, faulty units, installation expectations and stock that must survive Black Friday. We run that layer daily so service levels never become the category team's problem.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="cur-closing">The backbone is our <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to model lifecycles and Peak weeks.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-box-open" center>
              Specifications &amp; Models
            </Pill>
            <h2>Model numbers, specifications and energy labels, complete</h2>
            <p className="lead">Currys shoppers filter before they read: screen size, capacity, RAM, chipset, noise level, energy class. A missing attribute is not a small omission; it is invisibility.</p>
          </div>
          <div className="cur-ops-grid">
            {catalogCards.map((c) => (
              <article className="cur-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cur-closing">A complete specification table is the cheapest media on Currys: it filters, compares and returns less.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Found on Currys.co.uk
            </Pill>
            <h2>Search on Currys.co.uk: screen size, capacity, chipset</h2>
            <p className="lead">Search starts with model numbers and specifications, not brand slogans. We build titles and attributes for how Britain actually shops electricals, then keep them current as models are superseded.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="cur-closing">Google and currys.co.uk reward different things. The web side is on our <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Peak &amp; Retail Media
            </Pill>
            <h2>Retail media timed to Black Friday, sport and heatwaves</h2>
            <p className="lead">Electricals demand spikes on cue: Black Friday, Christmas, Boxing Day and January sales, back to school laptops, big sporting summers for TVs, and fans the week a heatwave lands. Spend has to be ready before the spike.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="cur-closing">Retail media is one instrument; the wider paid approach sits on our <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-camera" center>
              Tech Creative
            </Pill>
            <h2>Imagery that shows ports, scale and what is in the box</h2>
            <p className="lead">A floating packshot shows no ports, no scale and no cable in the box. Connection diagrams, room scale, control close-ups and honest in-the-box photography do the persuading.</p>
          </div>
          <div className="cur-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="cur-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="cur-bullets-card">
            <div className="cur-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="cur-closing">Port diagrams, room scale and in-the-box sets come from our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> studio.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section cur-page cur-navy">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              The Comparison Shopper
            </Pill>
            <h2>Converting shoppers with AO, Argos and John Lewis open</h2>
            <p className="lead">Your shopper is comparing AO on delivery, Argos on collection, John Lewis on guarantee and Amazon on price. Conversion means giving them a reason, on this page, to stop tabbing.</p>
          </div>
          <div className="cur-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="cur-journey-item">
                <h4 className="cur-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cur-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cur-conv-grid">
            {conversionCards.map((c) => (
              <article className="cur-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list cur-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="cur-closing cur-closing-navy">Training Britain to wait for Black Friday is easy and expensive. Full-price credibility between events is the work.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Service Standing
            </Pill>
            <h2>Delivery, faults and WEEE kept under watch</h2>
            <p className="lead">Standing on Currys is service: dispatch on time, faults handled under UK consumer law, questions answered by someone technical, WEEE and safety documents current. Monitored weekly, doubled in Peak.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-compass" center>
              Black Friday to Boxing Day
            </Pill>
            <h2>Back to school, Black Friday, Christmas, January sales</h2>
            <p className="lead">Back to school, Black Friday, Christmas delivery cut-offs, Boxing Day, January sales, spring launches and summer cooling. In electricals, a few weeks decide the year — and they are won months earlier.</p>
          </div>
          <div className="cur-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="cur-timeline-item">
                <h4 className="cur-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cur-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cur-ops-grid">
            {campaignCards.map((c) => (
              <article className="cur-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cur-closing">Peak is won in summer, when stock, specs and delivery capacity can still be fixed. By November you only choose discounts.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              Becoming a Seller
            </Pill>
            <h2>How to sell on Currys, marketplace or supplier</h2>
            <p className="lead">Marketplace sellers are selected, categories approved and compliance checked. Here is the honest sequence, including the VAT, UKCA and WEEE questions that come before merchandising.</p>
          </div>
          <div className="cur-steps-grid">
            {steps.map((st) => (
              <article className="cur-step-card" key={st.num}>
                <p className="cur-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="cur-closing">Applying before UKCA, WEEE and specification data exist just earns a slower no.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Goals by Category
            </Pill>
            <h2>Currys help matched to your model lifecycle</h2>
            <p className="lead">A first marketplace launch, a Peak rescue, or an ageing model range tying up cash — start from the row that matches your lifecycle problem.</p>
          </div>
          <div className="cur-compare-head">
            <h4>Your model problem</h4>
            <h4>What we do about it</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`cur-compare-row${i % 2 === 1 ? " cur-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-award" center>
              Why Dazzle Commerce
            </Pill>
            <h2>UK electricals operators, not generic marketplace tactics</h2>
            <p className="lead">We will tell you when Argos or Amazon should come first, when your WEEE registration is missing, and when Black Friday discounting would lose money after returns. Candour first.</p>
          </div>
          <div className="cur-why-grid">
            {whyUs.map((w) => (
              <article className="cur-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Illustrative Examples
            </Pill>
            <h2>Illustrative Currys scenarios, clearly labelled</h2>
            <p className="lead">Illustrative scenarios based on common Currys problems, directional outcomes only — not named clients and no invented percentages. Your forecast comes from your models and margins.</p>
          </div>
          <div className="cur-case-grid">
            {cases.map((c) => (
              <article className="cur-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="cur-case-sub">{c.sub}</p>
                <Image className="cur-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="cur-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="cur-case-label">THE FAULT</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="cur-case-label">WORK DONE</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="cur-case-label">THE FIX</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="cur-case-label">DIRECTION</p>
                  <p>{c.result}</p>
                </div>
                <div className="cur-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="cur-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row cur-case-btns">
            <Link className="btn" href="/case-studies/">
              See real case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              Open the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-circle-question" center>
              Currys Questions
            </Pill>
            <h2>Currys seller fees, eligibility and FAQs</h2>
            <p className="lead">Eligibility, Currys seller fees, UKCA, WEEE, VAT and Peak delivery, answered straight. General questions live on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section cur-page final-cta-blue cur-cta">
        <div className="container">
          <h2>Before Peak, find out if Currys fits your range</h2>
          <p className="lead">Ask for a Currys audit and we will score category fit, compliance, specification completeness, delivery and returns economics and Peak timing — then name the two fixes to make first.</p>
          <div className="btn-row cur-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request a Currys audit
            </Link>
            <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>
              Compare our packages <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
