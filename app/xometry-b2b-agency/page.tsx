import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Xometry Agency | Fill Idle Spindles With Instant-Quote Jobs",
  description: "Xometry agency for machine shops: partner vetting, capability envelope, instant-quote job selection, ITAR readiness and delivery scores. No volume promised.",
  alternates: { canonical: "https://dazzlecommerce.com/xometry-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/xometry-b2b-agency/",
    siteName: "Dazzle Commerce",
    title: "Xometry Agency | Fill Idle Spindles With Instant-Quote Jobs",
    description: "Xometry agency for machine shops: partner vetting, capability envelope, instant-quote job selection, ITAR readiness and delivery scores. No volume promised.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Xometry Agency | Fill Idle Spindles With Instant-Quote Jobs",
    description: "Xometry agency for machine shops: partner vetting, capability envelope, instant-quote job selection, ITAR readiness and delivery scores. No volume promised.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do I join Xometry as a manufacturing partner?",
    "a": "You apply with your processes, equipment, certifications and capacity, and Xometry vets the shop before any work is offered. We assemble the evidence and draw the capability envelope first, because an application built from brochure claims is the slowest route in. Acceptance is Xometry’s decision."
  },
  {
    "q": "Am I eligible for Xometry if we are a small shop?",
    "a": "Size matters less than provable capability: machines in good order, inspection equipment with calibration, material traceability and the ability to hit ship dates. Certifications such as ISO 9001 help, and some work needs more. If the gaps are fixable we will name them; if the fit is poor we will say so."
  },
  {
    "q": "What are Xometry seller fees for partners?",
    "a": "Partners are generally paid per accepted job under Xometry’s terms rather than buying listings or advertising. Your real costs are material, tooling, setup, inspection, packaging, freight and any rework, carried before payment arrives. We model those per process rather than quoting a headline fee."
  },
  {
    "q": "Can you guarantee Xometry job volume?",
    "a": "No. Offers follow buyer demand, your declared envelope, response speed and your quality and delivery record. We improve each input and report offers, accepts and contribution honestly, including the months when demand is thin."
  },
  {
    "q": "How does Xometry instant quoting affect our margin?",
    "a": "The buyer price comes from the quoting engine, so you cannot negotiate each part the way you would a direct RFQ. Margin is protected by selection: accepting quantities and geometries where your setup and rates work, and declining the rest quickly."
  },
  {
    "q": "Do we need ITAR registration for Xometry work?",
    "a": "Only for controlled defence work. Plenty of commercial machining, printing and sheet metal needs no ITAR registration, but if you want that category you need the registration and the handling controls behind it. We keep unregistered shops out of controlled jobs."
  },
  {
    "q": "Why are we offered Xometry jobs that do not fit?",
    "a": "Almost always an envelope declared too wide — materials, tolerances or quantity bands you can manage occasionally rather than profitably. Tightening the declaration and logging decline reasons fixes the queue faster than complaining about it."
  },
  {
    "q": "Who owns our Xometry partner account?",
    "a": "Your company does. The account, certifications and job history sit in your legal name; we work under granted access and document the routines so your own team can run the queue without us."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gears",
    "value": "CAD in",
    "label": "Instant buyer quotes"
  },
  {
    "icon": "fa-solid fa-file-arrow-up",
    "value": "CNC · AM",
    "label": "Moulding & sheet metal"
  },
  {
    "icon": "fa-solid fa-industry",
    "value": "Vetted",
    "label": "Partner shops only"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Per job",
    "label": "Paid on accepted work"
  }
];

const heroChecks = [
  "Vetting is Xometry’s call: we prepare the application and evidence, and never promise acceptance or a volume of jobs",
  "Capability envelope drawn from your real machines — work area, materials, tolerances, finishes and certifications",
  "Every offer costed against setup, material and inspection before anyone clicks accept"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Envelope drawn too wide",
    "body": "Every process and material declared, so the queue fills with parts your machines do badly."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Accepting to stay busy",
    "body": "Jobs taken at the engine’s price without checking setup time against quantity."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Tolerances you can hit sometimes",
    "body": "Capability claimed from a best day, then rework when the shop is under pressure."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Offers answered tomorrow",
    "body": "Good work taken by another partner while the queue sat unread."
  },
  {
    "icon": "fa-solid fa-envelope",
    "title": "Inspection as an afterthought",
    "body": "Parts measured at the packing bench, records written from memory."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Certificates out of date",
    "body": "ISO 9001 or AS9100 lapsed, discovered during vetting rather than before it."
  },
  {
    "icon": "fa-solid fa-certificate",
    "title": "ITAR assumed, not held",
    "body": "Controlled defence work chased without registration or handling controls."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Material certs missing",
    "body": "Traceability broken between stock rack, traveller and shipped part."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Finishing outsourced late",
    "body": "Anodising or coating booked after machining, eating the ship date."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Late without a warning",
    "body": "Slippage found by Xometry instead of reported by the shop."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No cost per job",
    "body": "Revenue tracked, contribution per process never calculated."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Drawings in personal inboxes",
    "body": "Customer CAD forwarded casually, with no control over who holds it."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Xometry Partner Account Management",
    "body": "Profile, standing and the daily offer queue owned by a named person.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Capability Envelope Build",
    "body": "Processes, envelopes, materials, tolerances, finishes and certifications declared precisely."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Job-Fit & Demand Research",
    "body": "Which part families and quantities actually suit your machines and shift pattern.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Offer Triage & Accept/Decline Rules",
    "body": "Costing thresholds so good jobs are taken fast and poor ones refused without debate."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Partner Economics & Pricing Review",
    "body": "Job price against setup, material, tooling, inspection, freight and rework risk.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Shop Photography & Evidence",
    "body": "Machines, metrology and certificates documented the way vetters read them.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Quality & Delivery Score Recovery",
    "body": "Inspection plans, packaging standards and early-warning communication.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Job Analytics & Channel Expansion",
    "body": "Contribution by process and quantity band, plus adjacent demand routes.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Read the floor first",
    "items": [
      "Machine list with travels, axes and condition",
      "Materials you stock versus materials you can source fast",
      "Finishes in-house and finishes you subcontract",
      "Shift pattern and genuine spare capacity"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Declare the envelope",
    "items": [
      "Work envelope per process, not one optimistic number",
      "Tolerances you hold in production, not on a test piece",
      "Quantity bands where setup still makes sense",
      "Lead times by process and finish"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Attach the proof",
    "items": [
      "ISO 9001, AS9100 or other certificates in date",
      "Calibration records for inspection equipment",
      "Material traceability and cert handling",
      "ITAR registration where controlled work is wanted"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Tune it from results",
    "items": [
      "Declined offers reviewed for envelope errors",
      "Rework traced back to a declaration",
      "Processes widened only after clean jobs",
      "Quarterly envelope review with the shop lead"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Offer queue checked through the working day",
    "Drawings and revisions controlled in one place",
    "Accepted jobs entered on the production board"
  ],
  [
    "Material and tooling ordered against ship dates",
    "Subcontract finishing booked at acceptance, not completion",
    "Buyer and platform messages answered same day"
  ],
  [
    "Inspection records attached before dispatch",
    "Packaging and carrier booked to the promised date",
    "Weekly report: offers, accepts, declines, margin"
  ]
];

const organicLists: string[][] = [
  [
    "Process coverage matched to how parts are categorised",
    "Materials and grades declared in full, not abbreviated",
    "Work envelope and tolerance data kept accurate"
  ],
  [
    "Certifications current, because filters use them",
    "Location and shipping reach stated plainly",
    "Response speed treated as a matching input"
  ],
  [
    "Quality and on-time record protected job by job",
    "Capacity signals updated when the shop fills",
    "Envelope widened deliberately, never by accident"
  ]
];

const paidLists: string[][] = [
  [
    "Job price checked against setup plus run time",
    "Material, tooling and fixturing carried before payment",
    "Inspection and documentation time costed in"
  ],
  [
    "Packaging and freight by size, weight and destination",
    "Rework and scrap allowance by process",
    "Subcontract finishing priced before accepting"
  ],
  [
    "Working capital reserved for stock and inserts",
    "Contribution per process reviewed monthly",
    "Quantity bands that never pay removed from the envelope"
  ]
];

const healthLists: string[][] = [
  [
    "Certificate and calibration expiry dates watched",
    "Standing and score changes flagged immediately",
    "Open jobs tracked against promised ship dates"
  ],
  [
    "Nonconformances logged with a cause, not a shrug",
    "Late-risk jobs escalated while recovery is possible",
    "Drawing revision changes checked before cutting"
  ],
  [
    "ITAR and customer-IP handling audited",
    "Payment status per job reconciled",
    "Exceptions reported weekly, in plain language"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/mic-tile-factory.webp",
    "alt": "A modern factory floor with production lines",
    "title": "Machines and work envelopes"
  },
  {
    "img": "/images/mic-tile-main.webp",
    "alt": "Products arranged for a B2B catalogue photograph",
    "title": "Parts you make well"
  },
  {
    "img": "/images/mic-tile-cert.webp",
    "alt": "Certification documents and quality seals",
    "title": "Certificates in date"
  },
  {
    "img": "/images/mic-tile-quality.webp",
    "alt": "Quality inspection of finished products",
    "title": "Metrology and inspection"
  },
  {
    "img": "/images/b2b-capabilities.webp",
    "alt": "A team reviewing manufacturing capabilities",
    "title": "Capability in one view"
  },
  {
    "img": "/images/b2b-demand.webp",
    "alt": "Charts showing global product demand",
    "title": "Demand by process"
  },
  {
    "img": "/images/mic-tile-packaging.webp",
    "alt": "Export packaging prepared for shipment",
    "title": "Packing that survives freight"
  },
  {
    "img": "/images/mic-tile-video.webp",
    "alt": "Filming a factory tour video",
    "title": "A short shop-floor film"
  }
];

const creativeLists: string[][] = [
  [
    "Clean photographs of each machine and cell",
    "Example parts by process and material",
    "Inspection equipment and calibration evidence",
    "Certificates scanned legibly, with expiry visible"
  ],
  [
    "Capability sheet engineers can forward internally",
    "Finishing and packaging standards shown, not described",
    "Short floor video for vetting and direct sales",
    "A dated asset library so nothing stale is submitted"
  ]
];

const journeyLabels = [
  "CAD quoted instantly",
  "Job offered to partners",
  "Part machined & inspected",
  "Shipped on the date"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Select",
    "items": [
      "Accept only inside the declared envelope",
      "Quantity and setup checked before committing",
      "Poor-fit offers declined quickly, with reasons"
    ]
  },
  {
    "title": "Make",
    "items": [
      "Setup sheets reused for repeat part families",
      "Material certs tied to the traveller",
      "Finishing scheduled alongside machining"
    ]
  },
  {
    "title": "Prove",
    "items": [
      "Inspection plan written before first cut",
      "Records completed as parts are measured",
      "Packaging matched to finish and fragility"
    ]
  },
  {
    "title": "Repeat",
    "items": [
      "Ship dates hit or flagged early",
      "Nonconformances closed with a corrective action",
      "Clean record widening the work you are offered"
    ]
  }
];

const campaignTimeline = [
  "Audit the floor",
  "Draw the envelope",
  "Apply & vet",
  "First jobs",
  "Score building",
  "Widen carefully"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Demand surges",
    "items": [
      "Prototype rushes and quarter-end orders anticipated",
      "Spare capacity signalled before the surge",
      "Overtime rules agreed in advance"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Capacity honesty",
    "items": [
      "Queue paused when machines are genuinely full",
      "Lead times lengthened rather than dates missed",
      "Subcontract finishers warned early"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Repeat part families",
    "items": [
      "Setup knowledge captured for recurring geometries",
      "Fixturing kept where repeats justify it",
      "Material remnants tracked and reused"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the surge",
    "items": [
      "Contribution by process, not just hours billed",
      "Late and reworked jobs reviewed by cause",
      "Envelope adjusted before the next cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Walk the floor",
    "body": "Machines, metrology, certificates, capacity and how jobs are costed today. The notes are yours either way."
  },
  {
    "num": "02",
    "title": "Model the economics",
    "body": "Likely part families priced against your setup, rates and material costs before anyone applies."
  },
  {
    "num": "03",
    "title": "Prepare the evidence",
    "body": "Certificates, calibration, traceability and IP handling brought up to vetting standard."
  },
  {
    "num": "04",
    "title": "Apply and declare",
    "body": "Application submitted with an envelope drawn from production reality, not brochure claims."
  },
  {
    "num": "05",
    "title": "Run the first jobs tightly",
    "body": "Small, clean, on time. Early record shapes what you are offered next."
  },
  {
    "num": "06",
    "title": "Widen on evidence",
    "body": "Processes, materials or quantity bands added only where contribution is proven."
  }
];

const fitRows = [
  {
    "goal": "Fill idle spindle time",
    "fit": "An envelope aimed at the machines and shifts with genuine spare hours."
  },
  {
    "goal": "Stop losing money on small batches",
    "fit": "Quantity bands and accept rules that respect setup time."
  },
  {
    "goal": "Get through vetting cleanly",
    "fit": "Certificates, calibration and traceability assembled before applying."
  },
  {
    "goal": "Pursue ITAR work properly",
    "fit": "Registration and handling controls checked before controlled jobs are chased."
  },
  {
    "goal": "Recover a damaged score",
    "fit": "Inspection, packaging and communication routines rebuilt job by job."
  },
  {
    "goal": "Answer offers faster",
    "fit": "A daily job desk with costing thresholds instead of ad-hoc decisions."
  },
  {
    "goal": "Know contribution per process",
    "fit": "Job-level costing across CNC, printing, sheet metal or moulding."
  },
  {
    "goal": "Add a second demand channel",
    "fit": "Xometry alongside direct engineering sales on one capacity board."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-globe",
    "title": "We price the setup",
    "body": "Instant quotes reward shops that know their setup cost. We start there."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "No acceptance promises",
    "body": "Xometry vets its network. Anyone selling a guaranteed place is mis-selling it."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Declining is allowed",
    "body": "We would rather refuse a bad job than report a busy, unprofitable month."
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Paperwork treated as production",
    "body": "Certs, calibration and inspection records kept as carefully as tooling."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Scores watched weekly",
    "body": "Quality and delivery standing monitored before it becomes a problem."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "IP handled properly",
    "body": "Customer CAD controlled by named access, not forwarded around."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Your account, your record",
    "body": "The partner account and history sit in your company name."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "One capacity board",
    "body": "Network work and direct customers scheduled together, never double-sold."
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
    "name": "Illustrative: Three-Axis CNC Shop",
    "sub": "Xometry — machined parts, envelope reset",
    "img": "/images/mic-case-kaisen.webp",
    "alt": "Capability envelope review on the shop floor",
    "gallery": "Capability envelope review on the shop floor",
    "challenge": "Every offer accepted, including tiny batches whose setup swallowed the job price.",
    "services": "Envelope build and accept/decline rules.",
    "strategy": "Quantity bands and materials narrowed to work the machines do profitably.",
    "result": "A shorter queue the shop could actually plan and price.",
    "metrics": [
      {
        "value": "Narrower",
        "label": "Envelope"
      },
      {
        "value": "Costed",
        "label": "Every offer"
      },
      {
        "value": "Logged",
        "label": "Decline reasons"
      }
    ]
  },
  {
    "name": "Illustrative: Additive Manufacturing Partner",
    "sub": "Xometry — 3D printing, score recovery",
    "img": "/images/mic-case-nordray.webp",
    "alt": "Inspection and packaging routine for printed parts",
    "gallery": "Inspection and packaging routine for printed parts",
    "challenge": "Good prints undermined by thin inspection records and damaged shipments.",
    "services": "Quality routines and packaging standards.",
    "strategy": "Checklists per material, records completed at the bench, packing by fragility.",
    "result": "Fewer arguments about parts that were right when they left.",
    "metrics": [
      {
        "value": "Per job",
        "label": "Records"
      },
      {
        "value": "By material",
        "label": "Checklists"
      },
      {
        "value": "Protected",
        "label": "Finishes"
      }
    ]
  },
  {
    "name": "Illustrative: Sheet Metal Fabricator",
    "sub": "Xometry — sheet metal, capacity signalling",
    "img": "/images/mic-case-weiland.webp",
    "alt": "Capacity board for cutting, bending and finishing",
    "gallery": "Capacity board for cutting, bending and finishing",
    "challenge": "Surges accepted on top of direct customers, ship dates missed in both directions.",
    "services": "Capacity signalling and job triage.",
    "strategy": "One board for all work, lead times lengthened honestly when full.",
    "result": "Dates promised from the schedule rather than optimism.",
    "metrics": [
      {
        "value": "One",
        "label": "Capacity board"
      },
      {
        "value": "Honest",
        "label": "Lead times"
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
    <div className="xom-card-head">
      <span className="xom-tile xom-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="xom-list-card">
      <div className="xom-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function XometryB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero xom-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Xometry Partner Agency</Pill>
              <h1>Turn Xometry’s Instant-Quote Demand Into Profitable Spindle Time</h1>
              <p className="lead">A buyer uploads a CAD file, Xometry’s instant-quoting engine prices CNC machining, 3D printing, sheet metal or injection moulding in minutes, and vetted partner shops are offered the work. You do not set that buyer price — so profit is decided by which jobs you accept, how tightly your capability envelope is drawn, and whether parts ship conforming and on time. That is the operation we manage.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row xom-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request a Xometry shop review
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See agency pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="xom-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-insight-growth.webp"
                  alt="A warehouse team preparing export shipments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="xom-hero-stats">
                {heroStats.map((s) => (
                  <div className="xom-hero-stat" key={s.label}>
                    <span className="xom-hero-stat-icon">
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
      <section className="section xom-page">
        <div className="container">
          <div className="xom-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>Where Margin Leaks</Pill>
            <h2>Why good shops lose money on Xometry jobs</h2>
            <p className="lead">None of these is a machining problem. They are envelope, quoting and paperwork problems, and each one quietly taxes every part that leaves the building.</p>
          </div>
          <div className="xom-prob-grid">
            {problems.map((pr) => (
              <article className="xom-prob-card" key={pr.title}>
                <span className="xom-tile xom-tile-orange xom-tile-lg">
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
      <section className="section section-soft xom-page">
        <div className="container">
          <div className="xom-head">
            <Pill icon="fa-solid fa-layer-group" center>Shop-Floor Services</Pill>
            <h2>What we run for Xometry manufacturing partners</h2>
            <p className="lead">Eight pieces of work, sequenced the way a shop actually feels them: get vetted, draw the envelope, then run the offer queue like a production schedule rather than an inbox.</p>
          </div>
          <div className="xom-services-grid">
            {services.map((sv) => (
              <article className="xom-service-card" key={sv.num}>
                <p className="xom-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="xom-closing">Also exporting standard, catalogue parts rather than custom ones? That is a different trade — see our <Link href="/alibaba-b2b-agency/">Alibaba</Link> work or browse <Link href="/platforms/">every platform we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft xom-page">
        <div className="container">
          <div className="xom-head">
            <Pill icon="fa-solid fa-globe" center>Daily Job Desk</Pill>
            <h2>The daily job desk: offers, drawings and deadlines</h2>
            <p className="lead">Offers expire, drawings get revised and ship dates do not move because a machine went down. Someone has to watch the queue every working day; usually nobody does.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="xom-closing">The same daily-operations discipline behind our <Link href="/ecommerce-management/">eCommerce management</Link> service, pointed at a job queue instead of a storefront.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section xom-page">
        <div className="container">
          <div className="xom-head">
            <Pill icon="fa-solid fa-box-open" center>Capability Envelope</Pill>
            <h2>Setting your capability envelope so the right parts arrive</h2>
            <p className="lead">Xometry can only match what you declare. Declare every process you have ever touched and you will be offered work your machines hate; declare too little and the queue stays thin.</p>
          </div>
          <div className="xom-ops-grid">
            {catalogCards.map((c) => (
              <article className="xom-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="xom-closing">The commonest fix is subtraction: removing a material or tolerance you can hit only on a good day usually improves margin faster than adding a process.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft xom-page">
        <div className="container">
          <div className="xom-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>How Matching Works</Pill>
            <h2>How Xometry matching reads processes, tolerances and scores</h2>
            <p className="lead">There is no keyword trick here. Matching weighs process coverage, materials, work envelope, tolerances, certifications, location and your record on previous jobs.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="xom-closing">Matching algorithms and search engines reward different things. If you also want engineers finding your own website, that method sits on our <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  xom-page">
        <div className="container">
          <div className="xom-head">
            <Pill icon="fa-solid fa-bullseye" center>Partner Economics</Pill>
            <h2>Xometry seller fees and partner costs, without the sales gloss</h2>
            <p className="lead">Partners are generally paid per accepted job under Xometry’s terms rather than buying listings, but that does not make the channel free. Material, tooling, inspection time, packaging, freight and rework all land before payment does.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="xom-closing">There is no ad auction to win inside a vetted network. Where paid media genuinely applies to your shop, our <Link href="/ecommerce-ppc/">PPC and paid advertising</Link> page explains how we run it.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft xom-page">
        <div className="container">
          <div className="xom-head">
            <Pill icon="fa-solid fa-camera" center>Evidence, Not Gloss</Pill>
            <h2>Shop evidence: machines, inspection kit and certificates</h2>
            <p className="lead">Buyers never tour your shop, so the platform’s view of you is built from documents and photographs. Dated, legible and specific beats polished and vague.</p>
          </div>
          <div className="xom-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="xom-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="xom-bullets-card">
            <div className="xom-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="xom-closing">Photography and document presentation follow the process on our <Link href="/ecommerce-creative-content/">creative and content</Link> page, adapted for a shop floor.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section xom-page xom-navy">
        <div className="container">
          <div className="xom-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Accept or Decline</Pill>
            <h2>Accept, decline or requote — the decision that sets your margin</h2>
            <p className="lead">The quoting engine has already priced the part. Your remaining levers are selection, setup discipline and not shipping a nonconformance. Used well, they are enough.</p>
          </div>
          <div className="xom-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="xom-journey-item">
                <h4 className="xom-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right xom-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="xom-conv-grid">
            {conversionCards.map((c) => (
              <article className="xom-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list xom-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="xom-closing xom-closing-navy">A shop that accepts everything is busy and broke. Declining poor-fit work quickly, with reasons logged, is a margin strategy rather than a failure.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  xom-page">
        <div className="container">
          <div className="xom-head">
            <Pill icon="fa-solid fa-shield-halved" center>Scores & Standing</Pill>
            <h2>Quality scores, late parts and staying in good standing</h2>
            <p className="lead">One late or out-of-tolerance job echoes through future matching. Standing is easier to keep than to win back, so we monitor it like a machine alarm.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section xom-page">
        <div className="container">
          <div className="xom-head">
            <Pill icon="fa-solid fa-compass" center>Capacity Cycles</Pill>
            <h2>Planning capacity around surges in quoted work</h2>
            <p className="lead">Quoted demand is lumpy — prototype rushes, end-of-quarter orders, a customer’s launch. Capacity signalling decides whether a surge becomes overtime profit or late parts.</p>
          </div>
          <div className="xom-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="xom-timeline-item">
                <h4 className="xom-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right xom-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="xom-ops-grid">
            {campaignCards.map((c) => (
              <article className="xom-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="xom-closing">Surges reward shops that signalled capacity honestly weeks earlier. The ones that over-accepted spend the surge apologising.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft xom-page">
        <div className="container">
          <div className="xom-head">
            <Pill icon="fa-solid fa-diagram-project" center>Joining the Network</Pill>
            <h2>How to join Xometry as a manufacturing partner</h2>
            <p className="lead">Six stages from first look at your floor to a queue you can plan around. Vetting comes before volume, always, and acceptance is Xometry’s decision rather than ours.</p>
          </div>
          <div className="xom-steps-grid">
            {steps.map((st) => (
              <article className="xom-step-card" key={st.num}>
                <p className="xom-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="xom-closing">Applying before the inspection records and certificates are in order is the slowest route in. Paperwork first, application second.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section xom-page">
        <div className="container">
          <div className="xom-head">
            <Pill icon="fa-solid fa-map-location-dot" center>By Shop Goal</Pill>
            <h2>Xometry help matched to what your shop needs next</h2>
            <p className="lead">Pick the row that sounds like your shop this quarter. Most partners need two of these fixed, not all eight at once.</p>
          </div>
          <div className="xom-compare-head">
            <h4>What your shop needs</h4>
            <h4>What we put in place</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`xom-compare-row${i % 2 === 1 ? " xom-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft xom-page">
        <div className="container">
          <div className="xom-head">
            <Pill icon="fa-solid fa-award" center>Our Ground Rules</Pill>
            <h2>Rules we work to on partner accounts</h2>
            <p className="lead">Eight commitments you can hold us to in writing, starting with the one most agencies avoid: no promise of acceptance or job volume.</p>
          </div>
          <div className="xom-why-grid">
            {whyUs.map((w) => (
              <article className="xom-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section xom-page">
        <div className="container">
          <div className="xom-head">
            <Pill icon="fa-solid fa-chart-line" center>Illustrative Shops</Pill>
            <h2>Three illustrative Xometry shop programmes</h2>
            <p className="lead">Illustrative programmes, labelled as such, showing the pattern of work rather than invented percentages. Your numbers will come from your own job history.</p>
          </div>
          <div className="xom-case-grid">
            {cases.map((c) => (
              <article className="xom-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="xom-case-sub">{c.sub}</p>
                <Image className="xom-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="xom-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="xom-case-label">THE SITUATION</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="xom-case-label">OUR WORK</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="xom-case-label">THE APPROACH</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="xom-case-label">WHERE IT LANDED</p>
                  <p>{c.result}</p>
                </div>
                <div className="xom-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="xom-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row xom-case-btns">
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
      <section className="section xom-page">
        <div className="container">
          <div className="xom-head">
            <Pill icon="fa-solid fa-circle-question" center>Partner Questions</Pill>
            <h2>Xometry partner FAQs</h2>
            <p className="lead">Questions machine-shop owners ask us before applying to Xometry. Broader agency answers live on <Link href="/faqs/">our FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section xom-page final-cta-blue xom-cta">
        <div className="container">
          <h2>Find out whether your machines suit Xometry work</h2>
          <p className="lead">Send us your machine list and certifications. We will tell you which processes are worth declaring, where ITAR or inspection gaps would stall vetting, and whether the job economics look worth chasing at all.</p>
          <div className="btn-row xom-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request a Xometry shop review
            </Link>
            <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>
              Compare pricing and packages <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
