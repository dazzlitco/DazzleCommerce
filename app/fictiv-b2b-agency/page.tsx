import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Fictiv Agency | Prototype-to-Production Manufacturing Partner",
  description: "Fictiv agency for manufacturing partners: DFM-ready capability, prototype revisions, bridge tooling, quality records and production ramps. No orders promised.",
  alternates: { canonical: "https://dazzlecommerce.com/fictiv-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/fictiv-b2b-agency/", siteName: "Dazzle Commerce",
    title: "Fictiv Agency | Prototype-to-Production Manufacturing Partner", description: "Fictiv agency for manufacturing partners: DFM-ready capability, prototype revisions, bridge tooling, quality records and production ramps. No orders promised.",
  },
  twitter: {
    card: "summary_large_image", title: "Fictiv Agency | Prototype-to-Production Manufacturing Partner", description: "Fictiv agency for manufacturing partners: DFM-ready capability, prototype revisions, bridge tooling, quality records and production ramps. No orders promised.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  {
    "q": "How do I join Fictiv as a manufacturing partner?",
    "a": "You apply with processes, equipment, quality system and capacity, and Fictiv vets the shop for its network. We build the DFM-ready capability profile and evidence first, because programme work is awarded on documented reliability, not enthusiasm."
  },
  {
    "q": "Who is eligible for Fictiv partner work?",
    "a": "Shops with proven process windows, a working quality system, calibrated inspection, material traceability and capacity that can follow a programme from prototype toward production. Certifications help where the work demands them. We will name fixable gaps plainly."
  },
  {
    "q": "What are Fictiv seller fees and partner costs in general?",
    "a": "Economics follow your partner agreement and the programme: tooling, material carried ahead of ramps, engineering and revision time, validation, freight and rework risk. We model your actual terms by stage rather than inventing a headline fee."
  },
  {
    "q": "Can you guarantee Fictiv acceptance or orders?",
    "a": "No. Fictiv controls vetting and programme allocation, and product teams control demand. We improve capability evidence, revision discipline and capacity planning, then report results without decoration."
  },
  {
    "q": "How is Fictiv different from an instant-quote job board?",
    "a": "The centre of gravity is the product programme: DFM feedback, prototype iterations, tooling and production ramps with engineering teams. Shops that only want anonymous one-off jobs may prefer a transactional network; we will say so."
  },
  {
    "q": "What DFM capability should we declare on Fictiv?",
    "a": "The window you hold in production — tolerances, draft, wall thickness, finishes, materials and quantities — including limits. Engineers trust a partner who flags a manufacturability problem before tooling, not after."
  },
  {
    "q": "How are revisions and IP handled on Fictiv programmes?",
    "a": "Designs are unreleased customer property. Named access, controlled drawing sets, purged old revisions and approval before substitutions are the minimum we install before the first programme."
  },
  {
    "q": "Who owns our Fictiv partner relationship?",
    "a": "Your company does — agreement, certifications and production record included. We work under granted access and document the systems for your own team."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gears",
    "value": "DFM",
    "label": "Feedback before metal"
  },
  {
    "icon": "fa-solid fa-user-check",
    "value": "Proto →",
    "label": "Production programmes"
  },
  {
    "icon": "fa-solid fa-clipboard-check",
    "value": "Vetted",
    "label": "Partner network"
  },
  {
    "icon": "fa-solid fa-industry",
    "value": "Revisions",
    "label": "Controlled, not chased"
  }
];

const heroChecks = [
  "Fictiv screens partners on capability and quality — acceptance and programme volume are never promised",
  "Process windows declared for DFM reality: tolerances, draft, finishes, materials and quantities",
  "Revision control, first-article records and capacity planning built before the ramp"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Prototype habits, production hopes",
    "body": "Improvised setups that cannot repeat when quantities climb."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Revisions out of control",
    "body": "Old drawings on the floor, new ones in somebody’s inbox."
  },
  {
    "icon": "fa-solid fa-certificate",
    "title": "DFM limits unspoken",
    "body": "Wall thickness or draft problems found after tooling starts."
  },
  {
    "icon": "fa-solid fa-gavel",
    "title": "Tooling economics guessed",
    "body": "Bridge and production tooling quoted without life or maintenance."
  },
  {
    "icon": "fa-solid fa-dollar-sign",
    "title": "Capacity promised twice",
    "body": "Launch ramps accepted on top of a full schedule."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "First article treated casually",
    "body": "The part that approves the programme given the least paperwork."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Material substitutions improvised",
    "body": "Equivalent resins or alloys swapped without approval."
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Urethane and moulding blurred",
    "body": "Casting sold where moulding economics were needed, or the reverse."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Quality records scattered",
    "body": "Inspection data existing, but never where an audit can find it."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Customer IP loosely held",
    "body": "Unreleased product designs circulating without named access."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Engineering time given away",
    "body": "Revision support uncosted until the programme looks unprofitable."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Ramp discovered, not planned",
    "body": "Quantities tripling with no material or shift plan."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Fictiv Partner Account Management",
    "body": "Standing, programme communication and the weekly production rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "DFM-Ready Capability Profile",
    "body": "Process windows, materials, tolerances, finishes and quantity ranges engineers can trust."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Programme & Category Research",
    "body": "Which product teams and stages — prototype, bridge, production — fit your floor.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-handshake",
    "title": "Revision & Engineering-Change Control",
    "body": "Drawings, approvals and floor copies kept in one controlled system."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calculator",
    "title": "Tooling & Programme Economics",
    "body": "Prototype, bridge and production costs modelled across the programme life."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Engineering Evidence & Imagery",
    "body": "Cells, metrology and records documented for vetting and audits.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-truck-fast",
    "title": "Ramp & Capacity Planning",
    "body": "Material, shifts and subcontract finishes planned ahead of launches."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Programme Analytics & Expansion",
    "body": "Contribution by stage and process, plus adjacent demand routes.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Map the process window",
    "items": [
      "Machining, moulding, printing, sheet metal, casting",
      "Tolerances and finishes held in production",
      "Materials and resins genuinely supported",
      "Quantity range per process"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "State DFM limits",
    "items": [
      "Draft, wall thickness and feature minimums",
      "Tooling types and expected life",
      "Secondary operations and finishes",
      "What you will decline, and why"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Document the system",
    "items": [
      "Quality manual and certifications in date",
      "First-article and inspection records",
      "Material traceability and approvals",
      "IP and unreleased-design handling"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Grow with programmes",
    "items": [
      "Prototype learnings captured per part",
      "Bridge-to-production transitions planned",
      "Capacity reviewed at each stage gate",
      "Capability widened on evidence"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Drawing revisions checked before every run",
    "Engineering changes approved, not assumed",
    "Programme dates on one production board"
  ],
  [
    "Material and resin ordered ahead of ramps",
    "Tooling maintenance scheduled between lots",
    "Platform and engineer messages answered same day"
  ],
  [
    "First-article records filed before production",
    "Finishing and assembly sequenced with making",
    "Weekly programme report: stage, dates, risks"
  ]
];

const organicLists: string[][] = [
  [
    "Process depth presented over process breadth",
    "DFM limits stated where engineers look",
    "Certifications and quality system current"
  ],
  [
    "Quantity ranges honest per process",
    "Capacity for ramps evidenced, not asserted",
    "Response speed during design iterations"
  ],
  [
    "Delivery record across changing revisions",
    "Materials and finishes declared in full",
    "Capability updated as cells change"
  ]
];

const paidLists: string[][] = [
  [
    "Partner terms from your agreement, modelled generally",
    "Tooling, inserts and maintenance across programme life",
    "Engineering and revision time costed"
  ],
  [
    "Material carried ahead of production ramps",
    "Validation and first-article effort included",
    "Scrap and rework allowance by stage"
  ],
  [
    "Freight and packaging for finished parts",
    "Working capital between lots and payment",
    "Contribution reviewed by programme stage"
  ]
];

const healthLists: string[][] = [
  [
    "Certificate and calibration expiry",
    "Revision mismatches caught before cutting",
    "Quality escapes and corrective actions"
  ],
  [
    "Tooling condition and remaining life",
    "Capacity against committed ramps",
    "Material approvals and substitutions"
  ],
  [
    "IP access reviewed per programme",
    "Late-risk lots escalated early",
    "Weekly exceptions, with owners"
  ]
];

const creativeLists: string[][] = [
  [
    "Photographs of real cells and tooling",
    "Part examples by process and stage",
    "Metrology and calibration evidence",
    "Certificates and quality documents legible"
  ],
  [
    "Capability sheet engineers can file",
    "Finishes and secondary operations shown",
    "Short floor video for vetting",
    "Dated library, updated as cells change"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/mic-tile-factory.webp",
    "alt": "Products moving along a factory conveyor",
    "title": "Production cells"
  },
  {
    "img": "/images/mic-tile-main.webp",
    "alt": "Products arranged for a B2B catalogue photograph",
    "title": "Prototype to production parts"
  },
  {
    "img": "/images/mic-tile-cert.webp",
    "alt": "Certification documents and quality seals",
    "title": "Quality system documents"
  },
  {
    "img": "/images/mic-tile-quality.webp",
    "alt": "A worker folding and inspecting fabric in a factory",
    "title": "Inspection and first articles"
  },
  {
    "img": "/images/b2b-capabilities.webp",
    "alt": "A team reviewing manufacturing capabilities",
    "title": "Process windows in brief"
  },
  {
    "img": "/images/b2b-demand.webp",
    "alt": "Charts showing global product demand",
    "title": "Programme demand"
  },
  {
    "img": "/images/mic-tile-packaging.webp",
    "alt": "Rows of pallets in a distribution warehouse",
    "title": "Packing finished parts"
  },
  {
    "img": "/images/mic-tile-video.webp",
    "alt": "Filming a factory tour video",
    "title": "A short engineering film"
  }
];

const journeyLabels = [
  "Design & DFM",
  "Prototype rounds",
  "Tooling & validation",
  "Production ramp"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Credible",
    "items": [
      "Process window stated honestly",
      "Quality system documented",
      "Capacity evidenced"
    ]
  },
  {
    "title": "Useful",
    "items": [
      "DFM feedback engineers can act on",
      "Revisions turned quickly",
      "Substitutions proposed, never improvised"
    ]
  },
  {
    "title": "Approved",
    "items": [
      "First article measured and filed",
      "Tooling validated before lots",
      "Materials traceable"
    ]
  },
  {
    "title": "Kept",
    "items": [
      "Ramp capacity reserved",
      "Dates hit or flagged early",
      "Learnings carried into next revision"
    ]
  }
];

const campaignTimeline = [
  "Audit",
  "Capability",
  "Prototypes",
  "Tooling",
  "Validation",
  "Ramp"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Launch planning",
    "items": [
      "Tooling and validation backwards from launch",
      "Material secured before quantities spike",
      "Shift and subcontract plans agreed"
    ]
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Bridge production",
    "items": [
      "Urethane or soft tooling where economics fit",
      "Transition point to production tooling defined",
      "Quality bar held across both"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Revision seasons",
    "items": [
      "Design iterations staffed deliberately",
      "Old revisions purged from the floor",
      "Engineering time tracked per programme"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the ramp",
    "items": [
      "Contribution by stage reviewed",
      "Escapes and delays traced to cause",
      "Capacity lessons into the next launch"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit capability",
    "body": "Processes, quality system, records and ramp capacity. Findings stay with you."
  },
  {
    "num": "02",
    "title": "Choose your stages",
    "body": "Prototype, bridge or production focus, priced before applying."
  },
  {
    "num": "03",
    "title": "Build the evidence",
    "body": "DFM windows, certificates, traceability and IP control assembled."
  },
  {
    "num": "04",
    "title": "Apply for vetting",
    "body": "A partner application that matches the floor an auditor would see."
  },
  {
    "num": "05",
    "title": "Earn the programme",
    "body": "Clean prototypes, controlled revisions, honest dates."
  },
  {
    "num": "06",
    "title": "Scale with the work",
    "body": "Tooling and capacity added where programmes prove out."
  }
];

const fitRows = [
  {
    "goal": "Move beyond one-off prototypes",
    "fit": "Systems that carry a part into repeat production."
  },
  {
    "goal": "Survive engineering changes",
    "fit": "Revision control the floor actually follows."
  },
  {
    "goal": "Price tooling properly",
    "fit": "Bridge and production tooling modelled over programme life."
  },
  {
    "goal": "Pass partner vetting",
    "fit": "Quality records and capability evidence in order first."
  },
  {
    "goal": "Handle a launch ramp",
    "fit": "Material, shifts and finishes planned before the spike."
  },
  {
    "goal": "Protect unreleased designs",
    "fit": "Named IP access and controlled drawings."
  },
  {
    "goal": "Stop giving engineering away",
    "fit": "Revision support tracked and costed per programme."
  },
  {
    "goal": "Add programme work to job work",
    "fit": "Fictiv alongside direct customers on one capacity board."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Programme thinking",
    "body": "We prepare you for the production run, not just the first part."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "No acceptance promises",
    "body": "Fictiv vets partners; we prepare evidence and say where you stand."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "DFM honesty",
    "body": "Limits stated early save tooling money and credibility."
  },
  {
    "icon": "fa-solid fa-calculator",
    "title": "Revision discipline",
    "body": "One controlled drawing set, everywhere, always."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Ramp realism",
    "body": "Capacity planned in material and shifts, not optimism."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "IP treated as sacred",
    "body": "Unreleased hardware handled by named access only."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Your account and records",
    "body": "Partner standing and history in your company name."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Stage-by-stage economics",
    "body": "Prototype, bridge and production judged separately."
  }
];

type CaseStudy = {
  name: string; href?: string; sub: string; img: string; alt: string; gallery: string;
  challenge: string; services: string; strategy: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {
    "name": "Illustrative: CNC Shop Chasing Programmes",
    "sub": "Fictiv — machined prototypes to production",
    "img": "/images/mic-case-kaisen.webp",
    "alt": "Revision control and first-article discipline",
    "gallery": "Revision control and first-article discipline",
    "challenge": "Excellent prototypes, chaotic drawings, production work going elsewhere.",
    "services": "Change control and quality records.",
    "strategy": "Controlled revisions, filed first articles, capacity by stage.",
    "result": "A shop product teams could trust with a ramp.",
    "metrics": [
      {
        "value": "Controlled",
        "label": "Revisions"
      },
      {
        "value": "Filed",
        "label": "First articles"
      },
      {
        "value": "Planned",
        "label": "Capacity"
      }
    ]
  },
  {
    "name": "Illustrative: Moulding and Casting Partner",
    "sub": "Fictiv — urethane casting and injection moulding",
    "img": "/images/mic-case-nordray.webp",
    "alt": "Bridge-to-production tooling planning",
    "gallery": "Bridge-to-production tooling planning",
    "challenge": "Casting and moulding quoted interchangeably, tooling life never modelled.",
    "services": "Programme economics and DFM windows.",
    "strategy": "Transition points and tooling costs defined per part.",
    "result": "Quotes that still made sense at production quantity.",
    "metrics": [
      {
        "value": "Modelled",
        "label": "Tooling"
      },
      {
        "value": "Defined",
        "label": "Transitions"
      },
      {
        "value": "Honest",
        "label": "Windows"
      }
    ]
  },
  {
    "name": "Illustrative: Sheet Metal Fabricator",
    "sub": "Fictiv — enclosures through launch",
    "img": "/images/mic-case-weiland.webp",
    "alt": "Launch ramp capacity programme",
    "gallery": "Launch ramp capacity programme",
    "challenge": "Enclosure programmes won, then ramps colliding with direct customers.",
    "services": "Ramp planning and one capacity board.",
    "strategy": "Material and finishing reserved ahead of launch dates.",
    "result": "Launches absorbed without apologising to anyone.",
    "metrics": [
      {
        "value": "Reserved",
        "label": "Material"
      },
      {
        "value": "One",
        "label": "Board"
      },
      {
        "value": "Early",
        "label": "Warnings"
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
    <div className="fic-card-head">
      <span className="fic-tile fic-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="fic-list-card">
      <div className="fic-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function FictivB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero fic-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Fictiv Partner Agency</Pill>
              <h1>Win Fictiv Work That Grows From Prototype Into Production</h1>
              <p className="lead">Fictiv serves product teams taking hardware from prototype to production: engineers upload designs, get design-for-manufacturability feedback and pricing, and vetted partners make the parts across CNC machining, injection moulding, 3D printing, sheet metal and urethane casting. The prize is not a single prototype — it is staying with a programme as revisions settle and quantities climb. We prepare shops for that longer game.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row fic-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request a Fictiv capability review
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  View pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="fic-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A warehouse team preparing shipments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="fic-hero-stats">
                {heroStats.map((s) => (
                  <div className="fic-hero-stat" key={s.label}>
                    <span className="fic-hero-stat-icon">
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
      <section className="section fic-page">
        <div className="container">
          <div className="fic-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>Where Programmes Stall</Pill>
            <h2>Where Fictiv programmes stall for otherwise capable shops</h2>
            <p className="lead">Prototype work forgives improvisation; production does not. These are the gaps that surface when a programme starts to scale.</p>
          </div>
          <div className="fic-prob-grid">
            {problems.map((pr) => (
              <article className="fic-prob-card" key={pr.title}>
                <span className="fic-tile fic-tile-orange fic-tile-lg">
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
      <section className="section section-soft fic-page">
        <div className="container">
          <div className="fic-head">
            <Pill icon="fa-solid fa-layer-group" center>Programme Services</Pill>
            <h2>Services for partners who want the production run, not just the prototype</h2>
            <p className="lead">Eight services built around programme life: vetting, DFM-ready capability, revision control and the capacity planning a ramp demands.</p>
          </div>
          <div className="fic-services-grid">
            {services.map((sv) => (
              <article className="fic-service-card" key={sv.num}>
                <p className="fic-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="fic-closing">Prefer transactional, instantly quoted jobs or industrial discovery instead? Compare our <Link href="/xometry-b2b-agency/">Xometry</Link> and <Link href="/thomasnet-b2b-agency/">Thomasnet</Link> work, or see <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft fic-page">
        <div className="container">
          <div className="fic-head">
            <Pill icon="fa-solid fa-globe" center>Revision Control</Pill>
            <h2>Running revisions, engineering changes and delivery dates</h2>
            <p className="lead">Designs change between prototype rounds, sometimes weekly. Cutting last week’s revision beautifully is still scrap.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="fic-closing">The programme discipline extends our <Link href="/ecommerce-management/">eCommerce management</Link> operating model into engineering change control.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section fic-page">
        <div className="container">
          <div className="fic-head">
            <Pill icon="fa-solid fa-box-open" center>Capability & DFM</Pill>
            <h2>Capability stated the way DFM reviews actually read it</h2>
            <p className="lead">Engineers and the platform read capability through manufacturability: draft, wall thickness, tolerances, finishes and what your process window really allows.</p>
          </div>
          <div className="fic-ops-grid">
            {catalogCards.map((c) => (
              <article className="fic-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fic-closing">Declaring a process window honestly — including what you will not mould or machine — builds more trust than claiming everything.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft fic-page">
        <div className="container">
          <div className="fic-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>Being Selected</Pill>
            <h2>How Fictiv selection weighs process depth and reliability</h2>
            <p className="lead">Selection favours depth over breadth — proven processes, documented quality, capacity that survives a ramp and a record of hitting dates.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="fic-closing">Partner selection is not search ranking. If engineers should also find your own site, our <Link href="/ecommerce-seo/">eCommerce SEO page</Link> covers that craft.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  fic-page">
        <div className="container">
          <div className="fic-head">
            <Pill icon="fa-solid fa-bullseye" center>Programme Economics</Pill>
            <h2>Fictiv seller fees, tooling costs and programme economics</h2>
            <p className="lead">Partner economics here include tooling, bridge production, material carried ahead of ramps and engineering time spent on revisions. We model the programme, in general terms from your agreement, not just the first order.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="fic-closing">No advertisement buys a place in a vetted network. Where paid media fits direct sales, see our <Link href="/ecommerce-ppc/">PPC page</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft fic-page">
        <div className="container">
          <div className="fic-head">
            <Pill icon="fa-solid fa-camera" center>Engineering Evidence</Pill>
            <h2>Engineering evidence: process windows, finishes and records</h2>
            <p className="lead">Product teams trust evidence they can file: process capability, inspection records, material certs and photographs of real cells.</p>
          </div>
          <div className="fic-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="fic-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="fic-bullets-card">
            <div className="fic-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="fic-closing">Engineering evidence is produced to the standard on our <Link href="/ecommerce-creative-content/">creative and content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section fic-page fic-navy">
        <div className="container">
          <div className="fic-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Prototype to Production</Pill>
            <h2>From first article to repeat production without losing the thread</h2>
            <p className="lead">A prototype earns attention; controlled revisions, first-article discipline and honest capacity earn the production run.</p>
          </div>
          <div className="fic-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="fic-journey-item">
                <h4 className="fic-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right fic-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fic-conv-grid">
            {conversionCards.map((c) => (
              <article className="fic-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list fic-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fic-closing fic-closing-navy">Chasing every prototype leaves no capacity for the programme that finally ramps. Selection is a growth strategy.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  fic-page">
        <div className="container">
          <div className="fic-head">
            <Pill icon="fa-solid fa-shield-halved" center>Quality Standing</Pill>
            <h2>Quality systems, traceability and partner standing</h2>
            <p className="lead">Standing rests on quality escapes avoided and dates kept across changing designs. We monitor both before they become conversations.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section fic-page">
        <div className="container">
          <div className="fic-head">
            <Pill icon="fa-solid fa-compass" center>Launch Ramps</Pill>
            <h2>Product launches and production ramps, planned before they spike</h2>
            <p className="lead">Launches compress everything — tooling, validation, first production lots. Shops that planned capacity early keep the programme; others hand it over.</p>
          </div>
          <div className="fic-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="fic-timeline-item">
                <h4 className="fic-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right fic-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fic-ops-grid">
            {campaignCards.map((c) => (
              <article className="fic-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fic-closing">Ramps are won during tooling and validation, weeks before quantities rise.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft fic-page">
        <div className="container">
          <div className="fic-head">
            <Pill icon="fa-solid fa-diagram-project" center>Joining Fictiv</Pill>
            <h2>How to join Fictiv as a vetted manufacturing partner</h2>
            <p className="lead">Six stages from capability audit to production-ready partner. Fictiv vets its network, so acceptance is earned and never ours to promise.</p>
          </div>
          <div className="fic-steps-grid">
            {steps.map((st) => (
              <article className="fic-step-card" key={st.num}>
                <p className="fic-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="fic-closing">Applying with prototype habits and production ambitions is the mismatch vetting is designed to catch.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section fic-page">
        <div className="container">
          <div className="fic-head">
            <Pill icon="fa-solid fa-map-location-dot" center>By Shop Goal</Pill>
            <h2>Fictiv help by shop goal</h2>
            <p className="lead">Tell us whether you want prototype flow, bridge tooling or production volume; the preparation differs.</p>
          </div>
          <div className="fic-compare-head">
            <h4>Shop goal</h4>
            <h4>Preparation that matters</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`fic-compare-row${i % 2 === 1 ? " fic-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft fic-page">
        <div className="container">
          <div className="fic-head">
            <Pill icon="fa-solid fa-award" center>Our Commitments</Pill>
            <h2>Commitments we make to manufacturing partners</h2>
            <p className="lead">Eight commitments, including refusing programmes your process window cannot honestly serve.</p>
          </div>
          <div className="fic-why-grid">
            {whyUs.map((w) => (
              <article className="fic-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section fic-page">
        <div className="container">
          <div className="fic-head">
            <Pill icon="fa-solid fa-chart-line" center>Illustrative Partners</Pill>
            <h2>Three illustrative Fictiv partner programmes</h2>
            <p className="lead">Illustrative programmes, labelled plainly, with no invented volumes. The sequence of work is what transfers to your shop.</p>
          </div>
          <div className="fic-case-grid">
            {cases.map((c) => (
              <article className="fic-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="fic-case-sub">{c.sub}</p>
                <Image className="fic-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="fic-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="fic-case-label">THE GAP</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="fic-case-label">ENGAGEMENT</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="fic-case-label">PROGRAMME APPROACH</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="fic-case-label">POSITION NOW</p>
                  <p>{c.result}</p>
                </div>
                <div className="fic-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="fic-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row fic-case-btns">
            <Link className="btn" href="/case-studies/">
              Full case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              Browse our portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section fic-page">
        <div className="container">
          <div className="fic-head">
            <Pill icon="fa-solid fa-circle-question" center>Partner Questions</Pill>
            <h2>Fictiv partner FAQs</h2>
            <p className="lead">Questions shops ask before pursuing Fictiv programme work. General answers sit on <Link href="/faqs/">our FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section fic-page final-cta-blue fic-cta">
        <div className="container">
          <h2>Test your shop against Fictiv programme work</h2>
          <p className="lead">Share your processes, quality system and largest comfortable ramp. We will say where DFM capability, records or capacity would hold you back, and whether programme work suits your floor at all.</p>
          <div className="btn-row fic-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request a Fictiv capability review
            </Link>
            <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>
              Packages and pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
