import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Thomasnet B2B Agency | US Industrial Supplier Marketing",
  description: "Get found by US engineers and buyers on Thomasnet: supplier profile, CAD-ready catalog and category visibility built for RFQs. Book an audit.",
  alternates: { canonical: "https://dazzlecommerce.com/thomasnet-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/thomasnet-b2b-agency/",
    siteName: "Dazzle Commerce",
    title: "Thomasnet B2B Agency | US Industrial Supplier Marketing",
    description: "Get found by US engineers and buyers on Thomasnet: supplier profile, CAD-ready catalog and category visibility built for RFQs. Book an audit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Thomasnet B2B Agency | US Industrial Supplier Marketing",
    description: "Get found by US engineers and buyers on Thomasnet: supplier profile, CAD-ready catalog and category visibility built for RFQs. Book an audit.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do I sell on Thomasnet if there is no checkout?",
    "a": "You list as a supplier, not a storefront. Engineers and procurement teams search Thomas Supplier Discovery by product, process or service, compare profiles, then send an RFQ or call you directly. The sale closes in your normal quoting process — Thomasnet supplies the introduction, never the purchase order."
  },
  {
    "q": "What are Thomasnet seller fees and listing costs?",
    "a": "A basic company listing can be claimed without a large programme, while enhanced profiles, catalogs, CAD models and category advertising are generally quoted by Thomas based on categories and scope rather than one published rate card. We review the actual proposal against likely RFQ value before you sign anything."
  },
  {
    "q": "Who is eligible to list on Thomasnet?",
    "a": "North American industrial suppliers fit best: custom manufacturers, OEMs, distributors, fabricators and industrial service firms with verifiable company details. Consumer brands and general retailers rarely belong here, and we will say so before taking a fee."
  },
  {
    "q": "Does Thomasnet work for custom manufacturers with no catalog?",
    "a": "Yes — much of Thomas is capability search. A job shop is found on processes such as CNC machining, injection molding or metal fabrication, plus materials, tolerances, equipment, secondary operations and industries served. No SKU catalog is required."
  },
  {
    "q": "Why do CAD models matter on Thomasnet?",
    "a": "Design engineers often download a 2D or 3D CAD model and drop it into an assembly long before procurement gets involved. A component that is easy to specify has a real head start when the bill of materials is approved."
  },
  {
    "q": "Can Thomasnet guarantee RFQs or orders?",
    "a": "No, and neither can we. Lead quality varies by category, geography and how complete your evidence is. Orders still depend on price, lead time, certifications and how fast an estimator answers."
  },
  {
    "q": "Which certifications should a Thomasnet profile show?",
    "a": "Only ones you hold: ISO quality registrations, AS9100 for aerospace, ITAR registration where applicable, plus diversity status and compliance statements buyers filter on. Expired certificates do more harm than none."
  },
  {
    "q": "Should Thomasnet sit alongside Xometry or Alibaba?",
    "a": "Often, yes. Thomas is part of Xometry and suits North American sourcing; Alibaba reaches a different, price-led global buyer. One clean capability dataset can feed both, with wording changed for each audience."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-industry",
    "value": "Engineers",
    "label": "And MRO buyers"
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "value": "Thomas",
    "label": "Supplier Discovery"
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "value": "CAD-ready",
    "label": "Product data"
  },
  {
    "icon": "fa-solid fa-certificate",
    "value": "RFQs",
    "label": "Not checkout sales"
  }
];

const heroChecks = [
  "Thomasnet is supplier discovery, not a store: we earn the shortlist spot, then help your estimators turn RFQs into quoted jobs",
  "Custom manufacturer, distributor or service company — your profile is built around processes, tolerances, materials and certifications, not slogans",
  "Category advertising is only recommended after the free profile and catalog can actually convert a procurement visit"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "An unclaimed Thomas Register stub",
    "body": "Your company appears with a phone number and little else, while rivals show equipment lists and certifications."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Wrong supplier type",
    "body": "Listed as a distributor when you manufacture, or the reverse — buyers filtering by supplier type never see you."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Processes buried in prose",
    "body": "Five-axis machining and wire EDM mentioned in a paragraph instead of the structured fields search reads."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "No tolerances or materials",
    "body": "An engineer cannot tell whether you hold their tolerance in their alloy, so the RFQ goes elsewhere."
  },
  {
    "icon": "fa-solid fa-envelope",
    "title": "Categories chosen by ego",
    "body": "Placed in broad headings you like, missing the narrow product and service terms buyers actually type."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Certifications out of date",
    "body": "An ISO certificate that lapsed two audits ago quietly removes you from approved-vendor conversations."
  },
  {
    "icon": "fa-solid fa-certificate",
    "title": "Service area left blank",
    "body": "MRO buyers with a down line search locally first; no geography means no emergency calls."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Catalog without part numbers",
    "body": "Distributors list product families but not the SKUs and standards procurement searches by."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "No CAD downloads",
    "body": "Designers specify the competitor whose model dropped straight into their assembly."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "RFQs sitting in a shared inbox",
    "body": "Inquiries wait behind invoices until the buyer has already received three quotes."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Advertising bought too early",
    "body": "Paid category placement sending engineers to a profile with nothing to evaluate."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Views reported as success",
    "body": "Profile traffic celebrated while nobody tracks which RFQs became quoted jobs."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Thomasnet Profile Management",
    "body": "Claiming, verifying and maintaining the supplier profile, contacts and capability fields.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Industrial Catalog & CAD Listings",
    "body": "Part numbers, standards, specifications and downloadable models where your products suit them."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Thomas Supplier Discovery SEO",
    "body": "Product, process and service terms mapped to how engineers and buyers search Thomas.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "RFQ Triage for Estimators",
    "body": "Routing inquiries by process and urgency, with response templates your shop can actually use."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Category Advertising Advice",
    "body": "Enhanced listings and placements weighed against quoted-job value, not impressions.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Shop-Floor Photography",
    "body": "Machines, inspection gear and finished parts photographed as evidence, not decoration.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Quote-Stage Conversion",
    "body": "Capability sheets, tolerance tables and follow-up that help estimators win the shortlist.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Sourcing Analytics",
    "body": "RFQs, quote rate and industries served, reviewed against your other industrial channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Capability Audit",
    "items": [
      "Processes, equipment and secondary operations inventoried",
      "Materials, size envelopes and tolerances confirmed with the shop",
      "Certifications and registrations checked for expiry"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Structured Profile Fields",
    "items": [
      "Supplier type, industries served and service area set correctly",
      "Diversity status and compliance statements where they apply",
      "Contacts routed to people who can quote",
      "Company description written for procurement, not a brochure"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog Depth",
    "items": [
      "Part numbers, standards and specifications per line",
      "CAD models and drawings for specifiable components",
      "Brands carried listed for distributors",
      "Discontinued lines removed before buyers find them"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Keeping It Current",
    "items": [
      "New machines and certifications added as they arrive",
      "Category coverage reviewed against RFQs received",
      "Thin categories merged, strong ones expanded",
      "A named owner for the profile, not a shared login"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Profile, contacts and capability fields kept accurate",
    "New equipment, processes and certifications published promptly",
    "Category rivals checked for claims you should be matching"
  ],
  [
    "RFQ inbox watched on business days",
    "Urgent MRO inquiries flagged ahead of routine quotes",
    "Drawings and attachments passed to estimators intact"
  ],
  [
    "Advertising placements reviewed by category",
    "Monthly note on RFQs, quotes and jobs — plain English",
    "Fixes queued by quoting impact, not cosmetic preference"
  ]
];

const organicLists: string[][] = [
  [
    "Search terms taken from drawings and purchase orders",
    "Synonyms engineers use for the same process",
    "Narrow categories favoured over vanity headings"
  ],
  [
    "Structured fields completed so filters can find you",
    "Geography set for local and regional sourcing",
    "Certifications surfaced where buyers screen on them"
  ],
  [
    "Catalog depth for part-number searches",
    "CAD downloads as a specification route",
    "Rival profiles re-checked each quarter"
  ]
];

const paidLists: string[][] = [
  [
    "Quoted Thomas programmes read line by line",
    "Categories priced against average job value",
    "Free profile fixed before any paid placement"
  ],
  [
    "Enhanced profile tested where rivals are thin",
    "Catalog and CAD options judged per product line",
    "No multi-year commitment without RFQ evidence"
  ],
  [
    "Spend compared with trade shows and reps",
    "Cost per quoted job, not cost per click",
    "Categories cut when inquiries stay unqualified"
  ]
];

const healthLists: string[][] = [
  [
    "Certificate expiry dates diarised",
    "Contacts and phone numbers tested",
    "Broken catalog links and stale drawings"
  ],
  [
    "First-response time on RFQs",
    "Quote rate by process and industry",
    "Inquiries lost to missing capability, logged"
  ],
  [
    "Rival certification and equipment changes",
    "Seasonal shutdown and maintenance demand",
    "One exception list each month, no data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/mic-tile-factory.webp",
    "alt": "CNC machines running on a job-shop floor",
    "title": "The shop floor"
  },
  {
    "img": "/images/mic-tile-main.webp",
    "alt": "Finished industrial components laid out for inspection",
    "title": "Parts and products"
  },
  {
    "img": "/images/mic-tile-cert.webp",
    "alt": "ISO and industry certification documents",
    "title": "Registrations"
  },
  {
    "img": "/images/mic-tile-quality.webp",
    "alt": "A coordinate measuring machine checking a part",
    "title": "Inspection capability"
  },
  {
    "img": "/images/b2b-capabilities.webp",
    "alt": "Engineers reviewing a drawing together",
    "title": "Engineering support"
  },
  {
    "img": "/images/b2b-demand.webp",
    "alt": "Demand charts for industrial categories",
    "title": "Category demand"
  },
  {
    "img": "/images/mic-tile-packaging.webp",
    "alt": "Crated equipment ready for freight",
    "title": "Freight and crating"
  },
  {
    "img": "/images/mic-tile-video.webp",
    "alt": "Filming a walkthrough of a machining facility",
    "title": "Facility tours"
  }
];

const creativeLists: string[][] = [
  [
    "Machines photographed with capacity captions",
    "Tolerance and material tables buyers can forward",
    "Inspection equipment shown, not just claimed",
    "Certificates legible and in date"
  ],
  [
    "Capability statement as a downloadable PDF",
    "Part photography on clean backgrounds",
    "Short facility video for distant buyers",
    "Drawings and CAD previews where useful"
  ]
];

const journeyLabels = [
  "Engineer searches",
  "Profile compared",
  "RFQ with drawing",
  "Quote, then PO"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Being Specified",
    "items": [
      "CAD models designers can drop in",
      "Standards and materials stated plainly",
      "Tolerances matched to real capability"
    ]
  },
  {
    "title": "Passing Screening",
    "items": [
      "Certifications procurement filters on",
      "Industries served, with examples",
      "Service area and lead-time honesty"
    ]
  },
  {
    "title": "Quoting Fast",
    "items": [
      "Same-day acknowledgement of every RFQ",
      "Missing drawing details asked for once",
      "Capability sheet attached to the quote"
    ]
  },
  {
    "title": "Becoming the Vendor",
    "items": [
      "Follow-up until the job is awarded",
      "Blanket and repeat-order conversations",
      "Performance that earns approved-vendor status"
    ]
  }
];

const campaignTimeline = [
  "Claim profile",
  "Capabilities live",
  "Catalog & CAD",
  "Category test",
  "Shutdown season",
  "Review RFQs"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Industrial Calendar",
    "items": [
      "Plant shutdowns and turnarounds anticipated",
      "Maintenance budgets that open with the fiscal year",
      "Trade shows where your buyers already gather"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Category Timing",
    "items": [
      "Visibility raised before sourcing peaks",
      "New processes launched with evidence ready",
      "Rivals watched during busy quoting months"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Design-In Work",
    "items": [
      "CAD and catalog pushed to engineers early",
      "Specification wins tracked long before POs",
      "Samples and prototypes coordinated"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Honest Review",
    "items": [
      "RFQs that became quotes, by category",
      "Jobs won and lost, with reasons",
      "Next season funded only where it paid"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Check the stub",
    "body": "We look at what Thomas already shows for your company, which categories you sit in and who outranks you there."
  },
  {
    "num": "02",
    "title": "Interview the shop",
    "body": "Processes, envelopes, tolerances, materials and certifications gathered from the people who run the machines."
  },
  {
    "num": "03",
    "title": "Decide the categories",
    "body": "Narrow product and service headings chosen from buyer language, with paid options priced but not yet bought."
  },
  {
    "num": "04",
    "title": "Publish the evidence",
    "body": "Profile, catalog, CAD and photography go live complete, so the first engineer who lands can evaluate you."
  },
  {
    "num": "05",
    "title": "Work the RFQs",
    "body": "Triage, response templates and follow-up installed with your estimators, not imposed on them."
  },
  {
    "num": "06",
    "title": "Scale what quotes",
    "body": "Categories producing quoted jobs get investment; the rest are trimmed or left on the free listing."
  }
];

const fitRows = [
  {
    "goal": "A job shop nobody finds online",
    "fit": "Capability profile built on processes, tolerances and equipment."
  },
  {
    "goal": "Distributor SKUs invisible to buyers",
    "fit": "Catalog published with part numbers, brands and standards."
  },
  {
    "goal": "Components designers should specify",
    "fit": "CAD models and drawings placed where engineers look."
  },
  {
    "goal": "Certifications doing no work",
    "fit": "ISO, AS9100 or ITAR status surfaced in the fields buyers filter."
  },
  {
    "goal": "RFQs answered too slowly",
    "fit": "Triage and templates that get estimators moving same day."
  },
  {
    "goal": "A Thomas sales proposal to judge",
    "fit": "Independent reading of categories, scope and likely return."
  },
  {
    "goal": "New process or machine to fill",
    "fit": "Categories and evidence added around the capacity you bought."
  },
  {
    "goal": "Approved-vendor ambitions",
    "fit": "Documentation and profile depth procurement can defend internally."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-globe",
    "title": "Industrial, Not Generic",
    "body": "We know a tolerance table outsells a tagline with this audience."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "No Order Promises",
    "body": "Thomasnet introduces buyers; your quote wins the job. We never blur that."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Estimators Included",
    "body": "Response systems designed with the people who price the work."
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Structured Data First",
    "body": "Filters and fields before prose, because that is how discovery works."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "CAD Where It Counts",
    "body": "Models for specifiable parts, skipped where they would be theatre."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Quoted Jobs as the Metric",
    "body": "RFQ quality and quote rate, not profile views."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Proposal Scrutiny",
    "body": "We will talk you out of categories that cannot pay."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Your Profile, Your Leads",
    "body": "Logins, catalog and inquiry history stay with your company."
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
    "name": "Hartwell Machining",
    "sub": "Illustrative example — precision CNC machining",
    "img": "/images/mic-case-kaisen.webp",
    "alt": "Illustrative machining profile rebuild",
    "gallery": "Illustrative scenario",
    "challenge": "A capable shop sat on Thomas as a name and phone number, with no processes, tolerances or certifications shown.",
    "services": "Profile claim, capability fields and categories.",
    "strategy": "Rebuild around five-axis work, materials and inspection evidence, in buyer language.",
    "result": "The kind of outcome we aim for: RFQs that match the machines, from industries the shop wanted.",
    "metrics": [
      {
        "value": "Matched",
        "label": "RFQ fit"
      },
      {
        "value": "Same day",
        "label": "Acknowledgement"
      },
      {
        "value": "Clearer",
        "label": "Quote pipeline"
      }
    ]
  },
  {
    "name": "Meridian Fasteners",
    "sub": "Illustrative example — industrial fastener distributor",
    "img": "/images/mic-case-nordray.webp",
    "alt": "Illustrative catalog depth programme",
    "gallery": "Illustrative scenario",
    "challenge": "Thousands of SKUs in the warehouse, none searchable; part-number searches found national rivals instead.",
    "services": "Catalog listings and standards data.",
    "strategy": "Publish lines by standard and part number, then test a few categories before spending more.",
    "result": "Illustrative result: specification-led inquiries instead of generic price checks.",
    "metrics": [
      {
        "value": "Searchable",
        "label": "Part numbers"
      },
      {
        "value": "Fewer",
        "label": "Dead-end leads"
      },
      {
        "value": "Steadier",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Allegheny Process Systems",
    "sub": "Illustrative example — process equipment builder",
    "img": "/images/mic-case-weiland.webp",
    "alt": "Illustrative RFQ response system",
    "gallery": "Illustrative scenario",
    "challenge": "Good inquiries waited days in a shared inbox while competitors quoted first.",
    "services": "RFQ triage and estimator templates.",
    "strategy": "Same-day acknowledgement, one clarifying question list, capability sheet attached.",
    "result": "Illustrative result: more of the same inquiries reaching a real quote.",
    "metrics": [
      {
        "value": "Hours",
        "label": "First response"
      },
      {
        "value": "Higher",
        "label": "Quote rate"
      },
      {
        "value": "Tracked",
        "label": "Win reasons"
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
    <div className="thm-card-head">
      <span className="thm-tile thm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="thm-list-card">
      <div className="thm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ThomasnetB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero thm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Thomasnet B2B Agency</Pill>
              <h1>Thomasnet Marketing for North American Industrial Suppliers</h1>
              <p className="lead">Thomasnet, the old Thomas Register in digital form, is where North American engineers, maintenance managers and procurement teams look for manufacturers, distributors and industrial services. Nobody checks out there. A buyer searches a process or a part, screens suppliers on certifications and capability, and sends an RFQ to the few who look credible. Our work is making sure your company is one of the few — and that the inquiry is answered while it is still winnable.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row thm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Thomasnet audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="thm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A machining floor where engineers source custom industrial components"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="thm-hero-stats">
                {heroStats.map((s) => (
                  <div className="thm-hero-stat" key={s.label}>
                    <span className="thm-hero-stat-icon">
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
      <section className="section thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Why good shops stay invisible on Thomasnet</h2>
            <p className="lead">Most weak Thomasnet results are self-inflicted: an unclaimed listing, the wrong categories, or capability claims locked in a paragraph search cannot read. Twelve versions of that problem, all fixable.</p>
          </div>
          <div className="thm-prob-grid">
            {problems.map((pr) => (
              <article className="thm-prob-card" key={pr.title}>
                <span className="thm-tile thm-tile-orange thm-tile-lg">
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
      <section className="section section-soft thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>What we actually do inside Thomas Supplier Discovery</h2>
            <p className="lead">Eight services, sequenced the way sourcing actually happens. Evidence first, advertising only once the profile can hold an engineer’s attention.</p>
          </div>
          <div className="thm-services-grid">
            {services.map((sv) => (
              <article className="thm-service-card" key={sv.num}>
                <p className="thm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="thm-closing">Also sourcing demand beyond North America? See <Link href="/alibaba-b2b-agency/">Alibaba</Link> or <Link href="/platforms/">every platform we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Running the profile week to week</h2>
            <p className="lead">The unglamorous weekly work: accurate fields, watched inboxes and RFQs reaching an estimator the same business day.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="thm-closing">The same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, pointed at a supplier profile instead of a store.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Capabilities, catalogs and CAD: the evidence layer</h2>
            <p className="lead">Buyers shortlist on evidence. This is where processes, tolerances, part numbers and CAD models get published properly.</p>
          </div>
          <div className="thm-ops-grid">
            {catalogCards.map((c) => (
              <article className="thm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="thm-closing">Adding tolerances, materials and service area costs nothing and is usually the fastest inquiry-quality improvement available.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Getting found when an engineer searches Thomas</h2>
            <p className="lead">Thomas search blends categories, structured filters, geography and catalog depth. Keywords alone cover perhaps a quarter of it.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="thm-closing">Directory search is not Google. Our web-side method lives on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Thomasnet seller fees, advertising and what is worth paying for</h2>
            <p className="lead">Thomas generally quotes enhanced profiles, catalogs and category placement rather than publishing one price. That makes independent scrutiny of the proposal the valuable part.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="thm-closing">How we judge any paid placement is set out on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Photography that proves capacity</h2>
            <p className="lead">A clean photo of the machine that will run the job beats a stock image of sparks. Eight asset types, in the order buyers use them.</p>
          </div>
          <div className="thm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="thm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="thm-bullets-card">
            <div className="thm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="thm-closing">Shop-floor shoots and capability documents are covered on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section thm-page thm-navy">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From shortlist to purchase order</h2>
            <p className="lead">Thomasnet hands you a conversation, not an order. Specification, screening, quoting speed and follow-up decide what that conversation is worth.</p>
          </div>
          <div className="thm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="thm-journey-item">
                <h4 className="thm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right thm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="thm-conv-grid">
            {conversionCards.map((c) => (
              <article className="thm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list thm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="thm-closing thm-closing-navy">Chasing RFQ volume alone buries estimators in work you cannot run. Filtering for fit in the profile is worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Keeping registrations and contacts from going stale</h2>
            <p className="lead">Expired certificates and dead phone numbers quietly end sourcing conversations. This layer catches them first.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Shutdowns, turnarounds and the industrial calendar</h2>
            <p className="lead">Industrial demand has a calendar — shutdowns, turnarounds, fiscal-year maintenance budgets. Visibility planned around it beats visibility bought evenly.</p>
          </div>
          <div className="thm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="thm-timeline-item">
                <h4 className="thm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right thm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="thm-ops-grid">
            {campaignCards.map((c) => (
              <article className="thm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="thm-closing">Shutdown work is won on preparation done months earlier, not on a category upgrade bought in the same week.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>How to sell on Thomasnet, step by step</h2>
            <p className="lead">Six steps from unclaimed stub to a profile that produces quoted jobs, with paid placement deliberately late in the sequence.</p>
          </div>
          <div className="thm-steps-grid">
            {steps.map((st) => (
              <article className="thm-step-card" key={st.num}>
                <p className="thm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="thm-closing">Paying to promote an empty profile is the classic Thomasnet waste. Evidence first, every time.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Pick the job you need Thomasnet to do</h2>
            <p className="lead">A job shop, a distributor and an OEM need different things from Thomas. Start from your situation, not our service list.</p>
          </div>
          <div className="thm-compare-head">
            <h4>What your shop needs</h4>
            <h4>The Thomasnet work</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`thm-compare-row${i % 2 === 1 ? " thm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why industrial suppliers hire us for Thomas</h2>
            <p className="lead">Eight claims you can test in a first call. Ask for the reasoning behind any of them.</p>
          </div>
          <div className="thm-why-grid">
            {whyUs.map((w) => (
              <article className="thm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative Thomasnet scenarios</h2>
            <p className="lead">Illustrative scenarios based on common Thomasnet situations, labelled as such — not client results, and no invented percentages.</p>
          </div>
          <div className="thm-case-grid">
            {cases.map((c) => (
              <article className="thm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="thm-case-sub">{c.sub}</p>
                <Image className="thm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="thm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="thm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="thm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="thm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="thm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="thm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="thm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row thm-case-btns">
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
      <section className="section thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Thomasnet questions, answered straight</h2>
            <p className="lead">Fees, eligibility, CAD models and lead quality — the questions suppliers ask before listing. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section thm-page final-cta-blue thm-cta">
        <div className="container">
          <h2>See what Thomasnet could send your estimators</h2>
          <p className="lead">Book a Thomasnet audit. We will check your listing, categories, certifications and RFQ handling, then name the two fixes that matter most — whether or not you hire us.</p>
          <div className="btn-row thm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Thomasnet audit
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
