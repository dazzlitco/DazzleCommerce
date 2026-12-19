import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "TradeWheel B2B Agency | Global Trade Lead Generation",
  description: "TradeWheel B2B agency: sell on TradeWheel with verified listings, RFQ triage and lead-quality discipline for manufacturers and exporters.",
  alternates: { canonical: "https://dazzlecommerce.com/tradewheel-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/tradewheel-b2b-agency/",
    siteName: "Dazzle Commerce",
    title: "TradeWheel B2B Agency | Global Trade Lead Generation",
    description: "TradeWheel B2B agency: sell on TradeWheel with verified listings, RFQ triage and lead-quality discipline for manufacturers and exporters.",
  },
  twitter: {
    card: "summary_large_image",
    title: "TradeWheel B2B Agency | Global Trade Lead Generation",
    description: "TradeWheel B2B agency: sell on TradeWheel with verified listings, RFQ triage and lead-quality discipline for manufacturers and exporters.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on TradeWheel?",
    "a": "Build a verified storefront, list products with MOQ, specifications, standards, port and payment terms, then triage RFQs and inquiries by company, quantity and destination. It is a lead marketplace, not a checkout, so verification and follow-up close sales."
  },
  {
    "q": "What are TradeWheel seller fees and premium membership costs?",
    "a": "Free presence and paid premium or promotional packages are offered in changing tiers, often sold directly. We never quote a stale price; we test any quote you receive against verified buyers in your category before you commit."
  },
  {
    "q": "Who is eligible to sell on TradeWheel?",
    "a": "Manufacturers, exporters and traders who can document their business, quote internationally, sample safely and ship. Certificates and factory evidence matter because serious buyers verify you too."
  },
  {
    "q": "Are TradeWheel buying leads genuine?",
    "a": "Mixed, as on any open B2B directory. Some RFQs are real buyers; others are vague, duplicated or unserious. Our job is filtration — named company, checkable footprint, quantity and specification before quotations or samples."
  },
  {
    "q": "What categories is TradeWheel known for?",
    "a": "Textiles and apparel, leather, sports goods, surgical instruments, rice, salt and general trading feature heavily, reflecting its Pakistani roots and US-facing marketing, alongside broader global categories."
  },
  {
    "q": "How do we avoid B2B scams on TradeWheel?",
    "a": "Verify the company independently, distrust huge first orders and unusual payment routes, never pay advance fees to release an order, and keep samples and terms tracked and safeguarded."
  },
  {
    "q": "Is premium membership worth it on TradeWheel?",
    "a": "Only where RFQ quality in your category has been sampled and real buyers exist. We model cost per verified buyer and will recommend against renewal when evidence says so."
  },
  {
    "q": "Can TradeWheel run alongside Alibaba, EC21 and fairs?",
    "a": "Yes, and it should rarely stand alone. One catalogue and one qualified pipeline across channels shows quickly where genuine buyers actually come from."
  },
  {
    "q": "How long should we test TradeWheel before judging it?",
    "a": "Long enough to sample RFQ quality in your season with a complete storefront and proper triage, and no longer. If verified buyers have not appeared after a fair, measured test, budget belongs in Alibaba, EC21, fairs or direct outreach instead."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-globe",
    "value": "RFQs",
    "label": "Triaged, not counted"
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "value": "Verified",
    "label": "Buyers before samples"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Sceptical",
    "label": "Membership maths"
  },
  {
    "icon": "fa-solid fa-handshake",
    "value": "Global",
    "label": "Pakistan-rooted, US-facing"
  }
];

const heroChecks = [
  "Lead-quality discipline first: company, quantity, destination and specification checked before quotations or samples",
  "Listings that filter — MOQ, standards, port, packaging and payment terms explicit in trade English",
  "Premium membership judged on verified buyers per category, never on inquiry volume or sales pressure"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Inquiry volume mistaken for demand",
    "body": "Dozens of vague RFQs celebrated while no buyer has a name or quantity."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Samples sent to ghosts",
    "body": "Freight and product spent on addresses nobody verified."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Premium bought on a sales call",
    "body": "Membership purchased before category demand was tested."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "MOQ and payment terms hidden",
    "body": "Listings attracting everyone and qualifying no one."
  },
  {
    "icon": "fa-solid fa-envelope",
    "title": "Textile specs without substance",
    "body": "GSM, composition, weave and shrinkage missing from fabric lines."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Sports and surgical claims unproven",
    "body": "Standards and certificates asserted with no documents."
  },
  {
    "icon": "fa-solid fa-certificate",
    "title": "Commodity offers without grade",
    "body": "Rice, salt or grain listed with no specification, crop or port."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Too-good orders entertained",
    "body": "Huge quantities, strange payment routes, advance-fee requests."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Quotations nobody can compare",
    "body": "No Incoterms, packaging, validity or loading detail."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Profile that proves nothing",
    "body": "No factory, QC, registration or export evidence."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Every country targeted",
    "body": "Standards and logistics for nowhere in particular."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "TradeWheel run in isolation",
    "body": "RFQs, fairs and other directories never sharing a pipeline."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "TradeWheel Storefront & Verification",
    "body": "Company evidence and export credentials presented credibly.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Filtration-Grade Catalogue",
    "body": "MOQ, specifications, standards and terms on every line."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Categories & RFQ Discovery",
    "body": "Buyer terms and lead streams worked sceptically.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Buyer Verification & Triage",
    "body": "Companies checked before quotations and samples."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Premium Membership Verdict",
    "body": "Paid tiers tested against verified buyers only.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Factory Evidence Creative",
    "body": "Production, QC, certificates and packaging.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Safe Quotation & Sample System",
    "body": "Incoterms, payment safeguards and tracked samples.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Lead-Quality Analytics",
    "body": "Real buyers by market, plus channel advice.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Demand Reality Check",
    "items": [
      "RFQ quality in your category sampled before spend",
      "Rival suppliers, MOQs and price positions",
      "Standards target markets actually enforce"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listings That Filter",
    "items": [
      "Specification, grade and material in the title",
      "MOQ, lead time, packaging and port stated",
      "Certificates attached, claims documented",
      "Payment terms and Incoterms without ambiguity"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Storefront Structure",
    "items": [
      "Textiles by composition and GSM, leather by grade",
      "Sports, surgical and apparel by standard",
      "Commodities by grade, crop and loading",
      "Proven lines separated from experiments"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Ongoing Filtration",
    "items": [
      "RFQs scored by company, quantity and destination",
      "Vague-lead patterns traced to vague listings",
      "Dead lines retired, successors linked",
      "Seasons prepared before genuine buyers arrive"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Storefront, verification and certificates current",
    "RFQ stream triaged daily, ghosts discarded",
    "Catalogue maintained as models and crops change"
  ],
  [
    "Verified inquiries answered the same business day",
    "Quotations and samples tracked with safeguards",
    "Trade English that serious buyers trust"
  ],
  [
    "Membership performance reviewed against real buyers",
    "Reporting on qualified pipeline, not inquiry counts",
    "Weekly fixes ranked by wasted hours saved"
  ]
];

const organicLists: string[][] = [
  [
    "Buyer terms for fabric, leather, goods and grades",
    "Category placement inside TradeWheel taxonomy",
    "Attributes and standards complete for filtering"
  ],
  [
    "Evidence-first images in directory results",
    "Verified profile as a trust signal",
    "MOQ and port visible before inquiry"
  ],
  [
    "Seasonal terms for apparel, sports and harvests",
    "Commodity grades unambiguous in search",
    "Stale lines tidied so RFQs land on live products"
  ]
];

const paidLists: string[][] = [
  [
    "Premium tiers modelled on verified buyers, not leads",
    "Featured lines tested in categories with real RFQs",
    "Membership quotes negotiated with evidence in hand"
  ],
  [
    "Campaigns timed to textile, sports and fair seasons",
    "New lines separated from proven export core",
    "Market targeting by standards and logistics"
  ],
  [
    "Budget weighed against Alibaba, EC21 and exhibitions",
    "Ghost-lead cost included in every calculation",
    "Renewal only where buyers proved themselves"
  ]
];

const healthLists: string[][] = [
  [
    "Fraud and impersonation patterns watched continuously",
    "Verification and certificate expiry tracked",
    "Response time for verified buyers measured"
  ],
  [
    "Sample spend and follow-up ageing controlled",
    "Qualification rate by country and category",
    "Rival MOQ and price movement logged"
  ],
  [
    "Payment safeguards and document checks enforced",
    "Fair, harvest and season calendar awareness",
    "Exceptions with owners, not inquiry theatre"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/b2b-hero.webp",
    "alt": "A warehouse team preparing export shipments",
    "title": "Export operations"
  },
  {
    "img": "/images/b2b-acquisition.webp",
    "alt": "Buyer acquisition planning on a screen",
    "title": "Buyer acquisition"
  },
  {
    "img": "/images/b2b-conversion.webp",
    "alt": "Conversion funnel charts for B2B leads",
    "title": "Lead conversion"
  },
  {
    "img": "/images/b2b-insight-demand.webp",
    "alt": "Demand insight charts by market",
    "title": "Demand insight"
  },
  {
    "img": "/images/mic-tile-custom.webp",
    "alt": "Custom product samples on a bench",
    "title": "Custom & OEM"
  },
  {
    "img": "/images/mic-tile-drawings.webp",
    "alt": "Technical drawings and specifications",
    "title": "Technical drawings"
  },
  {
    "img": "/images/b2b-insight-capability.webp",
    "alt": "Capability assessment documents",
    "title": "Capability proof"
  },
  {
    "img": "/images/b2b-insight-growth.webp",
    "alt": "Growth charts for export markets",
    "title": "Market growth"
  }
];

const creativeLists: string[][] = [
  [
    "Looms, stitching, tanneries and production lines",
    "GSM, grade and tolerance graphics buyers can use",
    "QC benches, testing and certificates legible",
    "Export packaging, bales and container loading"
  ],
  [
    "Sports and surgical detail at specification level",
    "Commodity samples with grade evidence",
    "Catalogue PDFs for internal buyer circulation",
    "Real team and facility, never stock factories"
  ]
];

const journeyLabels = [
  "RFQ arrives",
  "Buyer verified",
  "Quote and sample",
  "Safe payment"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Real Demand",
    "items": [
      "Named company and destination",
      "Quantity that matches your MOQ",
      "Specification a buyer can defend"
    ]
  },
  {
    "title": "Mutual Proof",
    "items": [
      "Your factory evidence complete",
      "Their footprint checkable",
      "Certificates on both sides"
    ]
  },
  {
    "title": "Safe Terms",
    "items": [
      "Incoterms and validity clear",
      "Payment routes with safeguards",
      "Samples tracked, costs agreed"
    ]
  },
  {
    "title": "Repeat Trade",
    "items": [
      "Quality and lead times kept",
      "Seasons planned together",
      "Fairs that turn messages into accounts"
    ]
  }
];

const campaignTimeline = [
  "Reality check",
  "Storefront",
  "Triage system",
  "Launch",
  "Season",
  "Membership verdict"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Genuine Buyer Seasons",
    "items": [
      "Textile and apparel sourcing cycles",
      "Sports-goods and fair calendars",
      "Harvest and commodity contracting"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Visibility With Evidence",
    "items": [
      "Featured lines where RFQs proved real",
      "Premium spend tied to verified pipeline",
      "Rival monitoring in season"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Peak Handling",
    "items": [
      "Triage staffed so real buyers are answered first",
      "Samples and capacity checked before promises",
      "Payment safeguards never relaxed for volume"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Season",
    "items": [
      "Verified buyers and orders, ghosts excluded",
      "Cost per real conversation by market",
      "Renewal decision made coldly"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Lead Reality Check",
    "body": "RFQ quality in your category sampled before any spend."
  },
  {
    "num": "02",
    "title": "Storefront Build",
    "body": "Verification, evidence and filtration-grade catalogue."
  },
  {
    "num": "03",
    "title": "Triage System",
    "body": "Buyer checks, scoring, templates and safeguards."
  },
  {
    "num": "04",
    "title": "Controlled Launch",
    "body": "Core lines live, real inquiries answered fast."
  },
  {
    "num": "05",
    "title": "Seasonal Visibility",
    "body": "Featured or premium only where buyers proved real."
  },
  {
    "num": "06",
    "title": "Renew or Reallocate",
    "body": "Budget kept, cut or moved on evidence."
  }
];

const fitRows = [
  {
    "goal": "Test TradeWheel safely",
    "fit": "Reality check, storefront and triage before premium."
  },
  {
    "goal": "Stop quoting ghosts",
    "fit": "Buyer verification and RFQ scoring."
  },
  {
    "goal": "Decide on premium membership",
    "fit": "Verified-buyer maths, not sales pressure."
  },
  {
    "goal": "Sell textiles or leather properly",
    "fit": "GSM, grade, standards and seasons."
  },
  {
    "goal": "Move commodities credibly",
    "fit": "Grade, crop, port and loading detail."
  },
  {
    "goal": "Protect samples and payments",
    "fit": "Safeguards, tracking and safe terms."
  },
  {
    "goal": "Prove the factory",
    "fit": "QC, certificates and production evidence."
  },
  {
    "goal": "Balance B2B channels",
    "fit": "TradeWheel beside Alibaba, EC21 and fairs."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-globe",
    "title": "No Membership to Sell",
    "body": "Independence from the platform’s sales team."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Filtration Before Marketing",
    "body": "Real buyers separated from RFQ noise daily."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Category Craft",
    "body": "Textiles, leather, sports, surgical and commodities specified properly."
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Fraud Hygiene",
    "body": "Too-good orders and advance fees treated as such."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Evidence Standards",
    "body": "Factories and certificates shown, not claimed."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Same-Day for the Verified",
    "body": "Speed reserved for buyers worth it."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Cold Renewal Maths",
    "body": "Premium kept only where buyers proved real."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Pipeline, Not Platforms",
    "body": "Directories and fairs sharing one qualified list."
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
    "name": "Illustrative: textile exporter",
    "sub": "TradeWheel — fabric scenario",
    "img": "/images/mic-case-nordray.webp",
    "alt": "Sialkot export listing rebuild",
    "gallery": "GSM and triage rebuild",
    "challenge": "Fabric listed without composition or GSM, team drowning in vague RFQs.",
    "services": "Catalogue filtration, buyer verification and seasons.",
    "strategy": "Full specifications, MOQ and port explicit, RFQs scored before quoting.",
    "result": "The intended direction: fewer ghosts, garment buyers with real quantities.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Ghost RFQs"
      },
      {
        "value": "Clearer",
        "label": "Specifications"
      },
      {
        "value": "Better",
        "label": "Buyers"
      }
    ]
  },
  {
    "name": "Illustrative: sports-goods maker",
    "sub": "TradeWheel — Sialkot-style scenario",
    "img": "/images/mic-case-weiland.webp",
    "alt": "Anatolia buyer-market targeting",
    "gallery": "Standards and evidence",
    "challenge": "Capable production, no certificates shown, samples sent unverified.",
    "services": "Factory evidence, safeguards and storefront.",
    "strategy": "QC and standards documented, samples only to checked companies.",
    "result": "The intended direction: sample budget spent on accounts that exist.",
    "metrics": [
      {
        "value": "Safer",
        "label": "Samples"
      },
      {
        "value": "Stronger",
        "label": "Evidence"
      },
      {
        "value": "Steadier",
        "label": "Pipeline"
      }
    ]
  },
  {
    "name": "Illustrative: commodity trader",
    "sub": "TradeWheel — rice and salt scenario",
    "img": "/images/mic-case-kaisen.webp",
    "alt": "BrightPack featured-listing programme",
    "gallery": "Grade and payment discipline",
    "challenge": "Grades, crop and loading vague, strange payment proposals entertained.",
    "services": "Listing precision, triage and safe terms.",
    "strategy": "Grade and port explicit, buyers verified, payment safeguards enforced.",
    "result": "The intended direction: contracting conversations instead of directory theatre.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Grades"
      },
      {
        "value": "Safer",
        "label": "Payments"
      },
      {
        "value": "Real",
        "label": "Conversations"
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
    <div className="trw-card-head">
      <span className="trw-tile trw-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="trw-list-card">
      <div className="trw-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TradewheelB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero trw-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">TradeWheel B2B Agency</Pill>
              <h1>TradeWheel Agency for Global Exporters</h1>
              <p className="lead">TradeWheel is a younger global B2B marketplace with Pakistani roots and a United States presence, heavily marketed to manufacturers and exporters — textiles, leather, sports goods, surgical instruments, rice, salt, apparel and general trading among them — on the promise of buying leads and RFQs. Some of those buyers are real. Some inquiries on any open directory are vague, duplicated or worse. To sell on TradeWheel profitably is therefore a filtration exercise before it is a marketing one, and that is exactly how we run it.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row trw-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your TradeWheel audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="trw-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/mic-hero.webp"
                  alt="A warehouse team preparing export shipments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="trw-hero-stats">
                {heroStats.map((s) => (
                  <div className="trw-hero-stat" key={s.label}>
                    <span className="trw-hero-stat-icon">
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
      <section className="section trw-page">
        <div className="container">
          <div className="trw-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>TradeWheel’s promise and TradeWheel’s problem: lead quality</h2>
            <p className="lead">Exporters rarely fail here for lack of inquiries. They fail by quoting ghosts, sampling the unserious, or buying premium visibility before a single buyer has been verified.</p>
          </div>
          <div className="trw-prob-grid">
            {problems.map((pr) => (
              <article className="trw-prob-card" key={pr.title}>
                <span className="trw-tile trw-tile-orange trw-tile-lg">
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
      <section className="section section-soft trw-page">
        <div className="container">
          <div className="trw-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Services built around verifying the buyer</h2>
            <p className="lead">Storefront, catalogue, RFQ triage and buyer verification, with membership decisions made on evidence rather than sales calls.</p>
          </div>
          <div className="trw-services-grid">
            {services.map((sv) => (
              <article className="trw-service-card" key={sv.num}>
                <p className="trw-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="trw-closing">TradeWheel should rarely be a lone B2B channel — see <Link href="/alibaba-b2b-agency/">Alibaba</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft trw-page">
        <div className="container">
          <div className="trw-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Operating a TradeWheel storefront without chasing ghosts</h2>
            <p className="lead">Daily work is triage: which RFQs name a company, a quantity, a destination and a specification — and which get a polite template or nothing.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="trw-closing">The backbone is our <Link href="/ecommerce-management/">eCommerce management</Link> service, hardened with buyer verification.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section trw-page">
        <div className="container">
          <div className="trw-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listings that filter buyers before they inquire</h2>
            <p className="lead">MOQ, specifications, standards, packaging, port and payment terms stated so clearly that unserious buyers filter themselves out.</p>
          </div>
          <div className="trw-ops-grid">
            {catalogCards.map((c) => (
              <article className="trw-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="trw-closing">A listing without MOQ, port or payment terms invites every vague RFQ on the platform to waste your week.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft trw-page">
        <div className="container">
          <div className="trw-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Discovery among TradeWheel categories and RFQs</h2>
            <p className="lead">Category placement and buyer search terms matter, but on TradeWheel the RFQ stream matters more. We work both, sceptically.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="trw-closing">Directory search and Google reward different content; our web method is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  trw-page">
        <div className="container">
          <div className="trw-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Premium membership, judged coldly</h2>
            <p className="lead">Premium memberships and promotional placements are sold hard in this industry. We test them coldly, category by category, against verified buyers.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="trw-closing">Premium and featured spend belong in a measured plan — see <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft trw-page">
        <div className="container">
          <div className="trw-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Evidence photography for sceptical buyers</h2>
            <p className="lead">Factory, QC, certificates and export packaging photographed as evidence, because serious buyers are verifying you just as you verify them.</p>
          </div>
          <div className="trw-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="trw-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="trw-bullets-card">
            <div className="trw-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="trw-closing">Factory evidence and catalogue PDFs come from our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> team.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section trw-page trw-navy">
        <div className="container">
          <div className="trw-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From RFQ to a buyer worth sampling</h2>
            <p className="lead">Conversion means a named company, a checkable footprint, a real quantity and safe payment terms — then samples and quotations.</p>
          </div>
          <div className="trw-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="trw-journey-item">
                <h4 className="trw-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right trw-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="trw-conv-grid">
            {conversionCards.map((c) => (
              <article className="trw-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list trw-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="trw-closing trw-closing-navy">A buyer who will not name their company is not a lead. Filtration is not rudeness; it is margin.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  trw-page">
        <div className="container">
          <div className="trw-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Scam awareness and account health</h2>
            <p className="lead">Impersonation, advance-fee tricks and too-good orders exist across B2B directories. Account health here includes fraud hygiene.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section trw-page">
        <div className="container">
          <div className="trw-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Textile, leather and seasonal sourcing on TradeWheel</h2>
            <p className="lead">Textile and apparel seasons, sports-goods cycles, harvest-linked commodities and fair calendars shape when genuine buyers appear.</p>
          </div>
          <div className="trw-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="trw-timeline-item">
                <h4 className="trw-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right trw-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="trw-ops-grid">
            {campaignCards.map((c) => (
              <article className="trw-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="trw-closing">Sialkot sports goods and Faisalabad textiles have seasons. Genuine buyers arrive with calendars, ghosts arrive anytime.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft trw-page">
        <div className="container">
          <div className="trw-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Launching on TradeWheel with safeguards</h2>
            <p className="lead">Verification and catalogue first, RFQ discipline second, premium spend only on proof. Six stages, safeguards included.</p>
          </div>
          <div className="trw-steps-grid">
            {steps.map((st) => (
              <article className="trw-step-card" key={st.num}>
                <p className="trw-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="trw-closing">Verify, specify and triage first. Premium visibility only once real buyers prove the category.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section trw-page">
        <div className="container">
          <div className="trw-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>TradeWheel help by export objective</h2>
            <p className="lead">First real buyers, lead cleanup, or a membership verdict — the objective shapes the work.</p>
          </div>
          <div className="trw-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`trw-compare-row${i % 2 === 1 ? " trw-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft trw-page">
        <div className="container">
          <div className="trw-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>We count qualified buyers, not inquiries</h2>
            <p className="lead">We have no membership to sell you. That independence is the service, alongside catalogue and inquiry craft.</p>
          </div>
          <div className="trw-why-grid">
            {whyUs.map((w) => (
              <article className="trw-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section trw-page">
        <div className="container">
          <div className="trw-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>TradeWheel scenarios, clearly illustrative</h2>
            <p className="lead">Illustrative scenarios only: typical TradeWheel situations and the work they need. No invented clients, orders or lead statistics.</p>
          </div>
          <div className="trw-case-grid">
            {cases.map((c) => (
              <article className="trw-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="trw-case-sub">{c.sub}</p>
                <Image className="trw-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="trw-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="trw-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="trw-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="trw-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="trw-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="trw-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="trw-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row trw-case-btns">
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
      <section className="section trw-page">
        <div className="container">
          <div className="trw-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>TradeWheel questions exporters should ask</h2>
            <p className="lead">Fees, eligibility and lead quality raise the questions below. General matters are on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section trw-page final-cta-blue trw-cta">
        <div className="container">
          <h2>Find real buyers on TradeWheel, skip the rest</h2>
          <p className="lead">To sell on TradeWheel, send your catalogue, MOQs and target markets — and any membership quote you have been given. We will test all of it before money moves.</p>
          <div className="btn-row trw-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your TradeWheel audit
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
