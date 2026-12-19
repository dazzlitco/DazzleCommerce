import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Hubs Agency | Protolabs Network Manufacturing Partners",
  description: "Hubs agency for Protolabs Network partners: local CNC, 3D printing and sheet metal capacity, standard materials, quality checks and repeat orders.",
  alternates: { canonical: "https://dazzlecommerce.com/hubs-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/hubs-b2b-agency/", siteName: "Dazzle Commerce",
    title: "Hubs Agency | Protolabs Network Manufacturing Partners", description: "Hubs agency for Protolabs Network partners: local CNC, 3D printing and sheet metal capacity, standard materials, quality checks and repeat orders.",
  },
  twitter: {
    card: "summary_large_image", title: "Hubs Agency | Protolabs Network Manufacturing Partners", description: "Hubs agency for Protolabs Network partners: local CNC, 3D printing and sheet metal capacity, standard materials, quality checks and repeat orders.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  {
    "q": "How do I join Hubs as a manufacturing partner?",
    "a": "You apply to the Protolabs Network with machines, processes, materials and quality evidence, and Hubs vets the shop before orders are routed. We map your capability to network standard first, because vague declarations are where applications stall."
  },
  {
    "q": "Who is eligible for Hubs partner work?",
    "a": "Shops and print farms that can repeatedly meet network standards: maintained machines, standard materials, measurement and quality checks, reliable dispatch and packaging. Certifications help for some work. If uptime or stock would let you down, we will say so before you apply."
  },
  {
    "q": "What are Hubs seller fees and partner costs in general?",
    "a": "Payment follows your network agreement rather than a public price list, and your costs are stocked material, machine time, post-processing, packaging, freight and remakes. We model your actual terms per process instead of inventing a fee percentage."
  },
  {
    "q": "Can you guarantee Hubs acceptance or order volume?",
    "a": "No. Hubs controls vetting and matching, and engineers control demand. We make declarations exact, stock ready and records clean, then report orders and repeats honestly."
  },
  {
    "q": "How is Hubs different from Xometry or Fictiv?",
    "a": "Hubs grew from 3D Hubs into the Protolabs Network, with standardised processes and a strong local-matching flavour across printing, CNC and sheet metal. Programme-led or purely transactional networks suit some shops better; we will compare them against your floor."
  },
  {
    "q": "Why are we matched to so few Hubs orders?",
    "a": "Usually declarations: missing standard materials, fuzzy finishes, stale lead times or machines listed that are not running. Matching can only trust current data, so we fix the declaration before blaming demand."
  },
  {
    "q": "What quality standards does Hubs expect?",
    "a": "Parts to the quoted material, finish and tolerance, checked and packaged so an engineer receives the same result from any partner. Records per shipment and honest remake analysis are how standing is kept."
  },
  {
    "q": "Who owns our Hubs partner account?",
    "a": "Your company does, including declarations and order history. We work under granted access and document the order-desk routines for your team."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-network-wired",
    "value": "Local",
    "label": "Partners near engineers"
  },
  {
    "icon": "fa-solid fa-gears",
    "value": "CNC · 3D",
    "label": "Sheet metal & moulding"
  },
  {
    "icon": "fa-solid fa-user-check",
    "value": "Instant",
    "label": "Quotes with DFM checks"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "Standard",
    "label": "Materials & finishes"
  }
];

const heroChecks = [
  "Hubs vets Protolabs Network partners — we prepare the shop and never promise acceptance or order flow",
  "Machines, build volumes, materials and finishes declared exactly as the network menu describes them",
  "Stock, lead times and quality checks kept current so local matching can trust you"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Machines declared, not running",
    "body": "A printer or mill listed while it waits for parts and repair."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Standard materials out of stock",
    "body": "Orders declined for want of a common alloy, resin or filament."
  },
  {
    "icon": "fa-solid fa-certificate",
    "title": "Build volume exaggerated",
    "body": "Parts accepted that only fit diagonally and badly."
  },
  {
    "icon": "fa-solid fa-gavel",
    "title": "Finishes promised casually",
    "body": "Bead blast, anodise or powder coat improvised after making."
  },
  {
    "icon": "fa-solid fa-dollar-sign",
    "title": "Lead times never updated",
    "body": "A full shop still advertising quiet-week dispatch."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Sheet metal limits fuzzy",
    "body": "Bend radii, thicknesses and hardware insertion left unclear."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Post-processing uncosted",
    "body": "Support removal and sanding eating the order value."
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Quality checks skipped on repeats",
    "body": "Familiar parts shipped unmeasured, until one drifts."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Packaging below network bar",
    "body": "Good parts arriving scratched, bent or mixed up."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Remakes treated as normal",
    "body": "Rework absorbed silently instead of traced to a cause."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Location advantage wasted",
    "body": "Nearby demand lost to slower responses from further away."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "No repeat-order view",
    "body": "One-off and production work never separated in the numbers."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Hubs Partner Account Management",
    "body": "Standing, declarations and the daily order rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Machine, Material & Finish Declaration",
    "body": "CNC, printing, sheet metal and moulding mapped to network standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Local Demand Research",
    "body": "Which engineers and industries near you actually order what.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-handshake",
    "title": "Order Triage & Lead-Time Control",
    "body": "Accept rules and dispatch dates that reflect the real schedule."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calculator",
    "title": "Material Stock & Order Economics",
    "body": "Standard stock, post-processing and remake risk costed per process."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Process Photography & Documents",
    "body": "Cells, checks and certificates shown the way vetters read them.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-truck-fast",
    "title": "Quality Standard & Remake Reduction",
    "body": "Inspection routines and packaging that protect your record."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Repeat-Order Analytics & Expansion",
    "body": "Production repeats by process, plus adjacent channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Audit the machines",
    "items": [
      "Mills, lathes, printers, lasers and brakes",
      "Build volumes and work envelopes",
      "Condition, calibration and uptime",
      "Post-processing in-house or nearby"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Map to the menu",
    "items": [
      "Standard materials and grades stocked",
      "Finishes offered exactly as described",
      "Tolerances and thicknesses per process",
      "Hardware, inserts and assembly where real"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Prove the standard",
    "items": [
      "Quality checks and measurement kit",
      "Material certificates and traceability",
      "Packaging and labelling routine",
      "Certifications in date where held"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Keep it live",
    "items": [
      "Stock and lead times refreshed weekly",
      "Down machines removed same day",
      "Remakes traced into declaration fixes",
      "New processes added after clean orders"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Orders and files checked on arrival",
    "Material reserved before accepting dates",
    "Jobs nested and scheduled by dispatch"
  ],
  [
    "Post-processing booked with production",
    "Quality check recorded per shipment",
    "Network messages answered same day"
  ],
  [
    "Packaging matched to finish and fragility",
    "Carrier booked to the promised date",
    "Weekly report: orders, remakes, repeats"
  ]
];

const organicLists: string[][] = [
  [
    "Capability mapped to standard process names",
    "Materials and finishes declared in full",
    "Location and shipping reach accurate"
  ],
  [
    "Lead times current, including busy weeks",
    "Build volumes and envelopes exact",
    "Response speed on new orders"
  ],
  [
    "Conformance record protected shipment by shipment",
    "Certifications uploaded and in date",
    "Declarations updated as machines change"
  ]
];

const paidLists: string[][] = [
  [
    "Network terms from your agreement, modelled generally",
    "Standard material stock carried on the shelf",
    "Machine and operator time per process"
  ],
  [
    "Post-processing and finishing honestly timed",
    "Packaging and local or national freight",
    "Remake and scrap allowance by material"
  ],
  [
    "Maintenance and calibration in the rate",
    "Working capital between order and payment",
    "Repeat production priced apart from one-offs"
  ]
];

const healthLists: string[][] = [
  [
    "Machine uptime and declaration accuracy",
    "Stock levels of standard materials",
    "Quality cases and remake causes"
  ],
  [
    "Dispatch dates at risk this week",
    "Certificate and calibration expiry",
    "Packaging damage reports"
  ],
  [
    "Lead-time promises versus reality",
    "Payment reconciliation per order",
    "Weekly exceptions in plain language"
  ]
];

const creativeLists: string[][] = [
  [
    "Clean photographs of each cell",
    "Part examples by process and material",
    "Finish samples shown side by side",
    "Measurement and calibration evidence"
  ],
  [
    "Capability sheet mapped to network terms",
    "Packaging standards demonstrated",
    "Short workshop video for vetting",
    "Dated assets, refreshed when machines change"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/mic-tile-factory.webp",
    "alt": "Products moving along a factory conveyor",
    "title": "Machines in production"
  },
  {
    "img": "/images/mic-tile-main.webp",
    "alt": "Products arranged for a B2B catalogue photograph",
    "title": "Printed and machined parts"
  },
  {
    "img": "/images/mic-tile-cert.webp",
    "alt": "Certification documents and quality seals",
    "title": "Standards and certificates"
  },
  {
    "img": "/images/mic-tile-quality.webp",
    "alt": "A worker folding and inspecting fabric in a factory",
    "title": "Measurement and checks"
  },
  {
    "img": "/images/b2b-capabilities.webp",
    "alt": "A team reviewing manufacturing capabilities",
    "title": "Capability at a glance"
  },
  {
    "img": "/images/b2b-demand.webp",
    "alt": "Charts showing global product demand",
    "title": "Local engineering demand"
  },
  {
    "img": "/images/mic-tile-packaging.webp",
    "alt": "Rows of pallets in a distribution warehouse",
    "title": "Protected packaging"
  },
  {
    "img": "/images/mic-tile-video.webp",
    "alt": "Filming a factory tour video",
    "title": "A short workshop film"
  }
];

const journeyLabels = [
  "Engineer uploads design",
  "Instant quote & checks",
  "Local partner makes it",
  "Repeat order placed"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Matchable",
    "items": [
      "Declarations exact and current",
      "Standard materials in stock",
      "Lead times believable"
    ]
  },
  {
    "title": "Fast",
    "items": [
      "Orders confirmed quickly",
      "Material reserved immediately",
      "Post-processing pre-booked"
    ]
  },
  {
    "title": "Right first time",
    "items": [
      "Checks recorded per shipment",
      "Finishes to network description",
      "Packaging that protects the part"
    ]
  },
  {
    "title": "Repeated",
    "items": [
      "No-drama delivery history",
      "Setup knowledge kept for repeats",
      "Capacity signalled before surges"
    ]
  }
];

const campaignTimeline = [
  "Audit",
  "Declare",
  "Vetting",
  "First orders",
  "Clean record",
  "Repeats"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Demand waves",
    "items": [
      "Prototype seasons and budget deadlines anticipated",
      "Standard stock built ahead of surges",
      "Overtime and outsourcing rules agreed"
    ]
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Repeat production",
    "items": [
      "Recurring parts given kept setups",
      "Material reserved for known repeats",
      "Quality checks never skipped on familiarity"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Local industries",
    "items": [
      "Nearby sectors and their materials tracked",
      "Finishes added where demand proves out",
      "Distance used as a lead-time advantage"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the wave",
    "items": [
      "Remakes and delays reviewed by cause",
      "Stock levels reset from evidence",
      "Declarations corrected before the next surge"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit machines and stock",
    "body": "Equipment, materials, finishes, checks and uptime. Notes are yours regardless."
  },
  {
    "num": "02",
    "title": "Map local demand",
    "body": "Processes and materials engineers near you order, priced against your rates."
  },
  {
    "num": "03",
    "title": "Declare to standard",
    "body": "Capability written in the network’s own terms, with evidence attached."
  },
  {
    "num": "04",
    "title": "Go through vetting",
    "body": "An application the floor can back up on any given Tuesday."
  },
  {
    "num": "05",
    "title": "Ship clean first orders",
    "body": "Right material, right finish, right date, recorded."
  },
  {
    "num": "06",
    "title": "Earn repeats",
    "body": "Capacity and stock widened only where orders repeat."
  }
];

const fitRows = [
  {
    "goal": "Feed idle printers or spindles",
    "fit": "Declarations aimed at machines with genuine spare hours."
  },
  {
    "goal": "Win local engineering work",
    "fit": "Distance, stock and response speed turned into lead time."
  },
  {
    "goal": "Stop remake losses",
    "fit": "Checks and packaging rebuilt around first-time conformance."
  },
  {
    "goal": "Stock the right materials",
    "fit": "Standard alloys, resins and filaments chosen from demand."
  },
  {
    "goal": "Make sheet metal matchable",
    "fit": "Thicknesses, bends and hardware declared precisely."
  },
  {
    "goal": "Turn one-offs into repeats",
    "fit": "Kept setups and a record that needs no conversation."
  },
  {
    "goal": "Pass network vetting",
    "fit": "Evidence and standards assembled before applying."
  },
  {
    "goal": "Balance network and direct work",
    "fit": "One schedule, so neither customer is double-sold."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Declared means running",
    "body": "Only machines and materials available this week stay listed."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "No acceptance promises",
    "body": "Hubs vets the Protolabs Network; we prepare, it decides."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Stock is strategy",
    "body": "Standard material on the shelf wins orders brochures cannot."
  },
  {
    "icon": "fa-solid fa-calculator",
    "title": "First-time conformance",
    "body": "Remakes traced to causes, never absorbed as overhead."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Lead times kept honest",
    "body": "Busy weeks declared busy, before dates are missed."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Local advantage used",
    "body": "Distance converted into dispatch speed engineers feel."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Your account, your record",
    "body": "Partner standing stays in your company name."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Repeats over volume",
    "body": "Production repeats judged above anonymous one-offs."
  }
];

type CaseStudy = {
  name: string; href?: string; sub: string; img: string; alt: string; gallery: string;
  challenge: string; services: string; strategy: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {
    "name": "Illustrative: 3D Printing Partner",
    "sub": "Hubs — FDM, SLS and resin printing",
    "img": "/images/mic-case-kaisen.webp",
    "alt": "Material stock and build-volume declaration",
    "gallery": "Material stock and build-volume declaration",
    "challenge": "Printers listed beyond their reliable volume, common materials often out of stock.",
    "services": "Declaration reset and stock discipline.",
    "strategy": "Exact envelopes, standard materials shelved, post-processing costed.",
    "result": "Orders the farm could finish without heroics.",
    "metrics": [
      {
        "value": "Exact",
        "label": "Volumes"
      },
      {
        "value": "Stocked",
        "label": "Materials"
      },
      {
        "value": "Costed",
        "label": "Finishing"
      }
    ]
  },
  {
    "name": "Illustrative: CNC Machine Shop",
    "sub": "Hubs — machined parts, local matching",
    "img": "/images/mic-case-nordray.webp",
    "alt": "Lead-time and quality-check routine",
    "gallery": "Lead-time and quality-check routine",
    "challenge": "Quiet-week lead times advertised through busy months, remakes following.",
    "services": "Order triage and inspection records.",
    "strategy": "Current dispatch dates, checks per shipment, protected packaging.",
    "result": "A local record engineers could be matched to twice.",
    "metrics": [
      {
        "value": "Current",
        "label": "Lead times"
      },
      {
        "value": "Recorded",
        "label": "Checks"
      },
      {
        "value": "Protected",
        "label": "Parts"
      }
    ]
  },
  {
    "name": "Illustrative: Sheet Metal Fabricator",
    "sub": "Hubs — laser cutting and bending",
    "img": "/images/mic-case-weiland.webp",
    "alt": "Thickness, bend and hardware declaration",
    "gallery": "Thickness, bend and hardware declaration",
    "challenge": "Capability described in workshop shorthand the network could not match.",
    "services": "Standardised declaration and evidence.",
    "strategy": "Thicknesses, radii, finishes and inserts stated to menu.",
    "result": "Enclosure and bracket work arriving in the right shape.",
    "metrics": [
      {
        "value": "Stated",
        "label": "Thicknesses"
      },
      {
        "value": "Clear",
        "label": "Bends"
      },
      {
        "value": "Declared",
        "label": "Hardware"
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
    <div className="hbs-card-head">
      <span className="hbs-tile hbs-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="hbs-list-card">
      <div className="hbs-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function HubsB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero hbs-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Hubs · Protolabs Network</Pill>
              <h1>Become the Local Hubs Partner Engineers Get Matched To</h1>
              <p className="lead">Hubs, the Protolabs Network that grew out of 3D Hubs, gives engineers an instant quote and design feedback for CNC machining, 3D printing, sheet metal and injection moulding, then routes the order to a vetted manufacturing partner — often a local one, because distance is lead time. Winning here is about standard materials in stock, declared machines that match reality, and a record clean enough to be matched again. That is what we manage.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row hbs-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request a Hubs partner review
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  Pricing in brief <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="hbs-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A warehouse team preparing shipments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="hbs-hero-stats">
                {heroStats.map((s) => (
                  <div className="hbs-hero-stat" key={s.label}>
                    <span className="hbs-hero-stat-icon">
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
      <section className="section hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>Why Orders Go Elsewhere</Pill>
            <h2>Why Hubs orders land with another partner down the road</h2>
            <p className="lead">Network orders are lost on mundane things: a material not stocked, a finish not declared, a lead time nobody updated when the shop filled up.</p>
          </div>
          <div className="hbs-prob-grid">
            {problems.map((pr) => (
              <article className="hbs-prob-card" key={pr.title}>
                <span className="hbs-tile hbs-tile-orange hbs-tile-lg">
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
      <section className="section section-soft hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-layer-group" center>Partner Services</Pill>
            <h2>Services for shops inside the Protolabs Network</h2>
            <p className="lead">Eight services shaped by network life — vetting, standardised capability, stock discipline and the repeat orders that make it worthwhile.</p>
          </div>
          <div className="hbs-services-grid">
            {services.map((sv) => (
              <article className="hbs-service-card" key={sv.num}>
                <p className="hbs-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="hbs-closing">Comparing networks before committing capacity? Read our <Link href="/xometry-b2b-agency/">Xometry</Link> and <Link href="/thomasnet-b2b-agency/">Thomasnet</Link> pages, or browse <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-globe" center>Order Desk</Pill>
            <h2>The order desk: files, materials and dispatch dates</h2>
            <p className="lead">Files arrive quoted and checked; your job is making exactly that, in that material, by that date. Small drifts become quality cases.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="hbs-closing">Order discipline follows our <Link href="/ecommerce-management/">eCommerce management</Link> model, tuned to dispatch dates.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-box-open" center>Machines & Materials</Pill>
            <h2>Machines, materials and finishes declared to network standard</h2>
            <p className="lead">The network sells standardised processes, materials and finishes. Your declaration has to map onto that menu precisely, machine by machine.</p>
          </div>
          <div className="hbs-ops-grid">
            {catalogCards.map((c) => (
              <article className="hbs-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hbs-closing">Removing a material you no longer stock beats apologising for it order after order.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>Local Matching</Pill>
            <h2>Local matching: distance, lead time and a clean record</h2>
            <p className="lead">Matching weighs capability, location, lead time, price signals and your history of conforming parts. Being nearby helps only if the record does too.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="hbs-closing">Network matching is not web ranking. For direct engineer traffic, our <Link href="/ecommerce-seo/">eCommerce SEO page</Link> explains the separate craft.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-bullseye" center>Order Economics</Pill>
            <h2>Hubs seller fees, material costs and repeat-order economics</h2>
            <p className="lead">Partner payment follows your network agreement; the costs that decide profit are stocked material, machine time, post-processing, packaging and remakes. We model them generally from your terms, never from invented rates.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="hbs-closing">Visibility cannot be bought inside a vetted network. Where ads do fit, see our <Link href="/ecommerce-ppc/">PPC page</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-camera" center>Proof of Process</Pill>
            <h2>Showing process control, not just finished parts</h2>
            <p className="lead">Engineers buying through a network cannot walk your floor, so process control has to be visible in documents and photographs.</p>
          </div>
          <div className="hbs-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="hbs-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="hbs-bullets-card">
            <div className="hbs-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="hbs-closing">Process photography follows our <Link href="/ecommerce-creative-content/">creative and content</Link> standards.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section hbs-page hbs-navy">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Quote to Repeat</Pill>
            <h2>Instant quote to repeat production order</h2>
            <p className="lead">The quote is instant and the design already checked. Margin lives in material readiness, nesting, setup reuse and not remaking parts.</p>
          </div>
          <div className="hbs-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="hbs-journey-item">
                <h4 className="hbs-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hbs-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hbs-conv-grid">
            {conversionCards.map((c) => (
              <article className="hbs-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list hbs-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="hbs-closing hbs-closing-navy">A partner who remakes parts cheaply is still losing; first-time conformance is the whole game.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-shield-halved" center>Network Standards</Pill>
            <h2>Network quality standards and staying matchable</h2>
            <p className="lead">Network standards exist so an engineer gets the same part in any country. Standing depends on meeting them without drama.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-compass" center>Repeat Production</Pill>
            <h2>Repeat production and seasonal engineering demand</h2>
            <p className="lead">Repeat production, end-of-year budgets and student-to-startup prototype waves all move demand. Stocked, current partners absorb it.</p>
          </div>
          <div className="hbs-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="hbs-timeline-item">
                <h4 className="hbs-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hbs-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hbs-ops-grid">
            {campaignCards.map((c) => (
              <article className="hbs-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hbs-closing">Repeat orders go to partners whose last shipment needed no conversation.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-diagram-project" center>Joining Hubs</Pill>
            <h2>How to join Hubs as a Protolabs Network partner</h2>
            <p className="lead">Six stages from machine audit to repeat orders. Hubs vets its partners, and acceptance is the network’s decision rather than an agency promise.</p>
          </div>
          <div className="hbs-steps-grid">
            {steps.map((st) => (
              <article className="hbs-step-card" key={st.num}>
                <p className="hbs-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="hbs-closing">Declaring a machine that is down for repair is how a clean record ends.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-map-location-dot" center>By Partner Goal</Pill>
            <h2>Hubs help by partner goal</h2>
            <p className="lead">Print farms, machine shops and sheet metal fabricators need different preparation. Start from your row.</p>
          </div>
          <div className="hbs-compare-head">
            <h4>Partner goal</h4>
            <h4>First move</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`hbs-compare-row${i % 2 === 1 ? " hbs-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-award" center>Working Principles</Pill>
            <h2>Principles we run network accounts by</h2>
            <p className="lead">Eight principles, beginning with declaring only machines and materials you can run this week.</p>
          </div>
          <div className="hbs-why-grid">
            {whyUs.map((w) => (
              <article className="hbs-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-chart-line" center>Illustrative Partners</Pill>
            <h2>Three illustrative Hubs partner programmes</h2>
            <p className="lead">Illustrative programmes, clearly labelled, without invented order counts. The operating pattern is the transferable part.</p>
          </div>
          <div className="hbs-case-grid">
            {cases.map((c) => (
              <article className="hbs-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="hbs-case-sub">{c.sub}</p>
                <Image className="hbs-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="hbs-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="hbs-case-label">SITUATION</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="hbs-case-label">SCOPE</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="hbs-case-label">METHOD</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="hbs-case-label">OUTCOME</p>
                  <p>{c.result}</p>
                </div>
                <div className="hbs-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="hbs-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row hbs-case-btns">
            <Link className="btn" href="/case-studies/">
              Read the case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See our portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-circle-question" center>Partner Questions</Pill>
            <h2>Hubs partner FAQs</h2>
            <p className="lead">Questions shops ask about joining Hubs and the Protolabs Network. General answers are on <Link href="/faqs/">our FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section hbs-page final-cta-blue hbs-cta">
        <div className="container">
          <h2>See how your shop maps onto Hubs demand</h2>
          <p className="lead">Send your machine list, materials and location. We will map them against network demand, flag standards or stock gaps, and tell you whether local matching is likely to feed your floor.</p>
          <div className="btn-row hbs-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request a Hubs partner review
            </Link>
            <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>
              Compare packages <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
