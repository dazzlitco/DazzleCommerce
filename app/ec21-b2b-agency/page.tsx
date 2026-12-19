import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "EC21 B2B Agency | Global B2B Marketplace Lead Generation",
  description: "EC21 B2B agency: sell on EC21 from Korea's trade marketplace — supplier profile, product listings, buying leads and inquiry qualification.",
  alternates: { canonical: "https://dazzlecommerce.com/ec21-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ec21-b2b-agency/",
    siteName: "Dazzle Commerce",
    title: "EC21 B2B Agency | Global B2B Marketplace Lead Generation",
    description: "EC21 B2B agency: sell on EC21 from Korea's trade marketplace — supplier profile, product listings, buying leads and inquiry qualification.",
  },
  twitter: {
    card: "summary_large_image",
    title: "EC21 B2B Agency | Global B2B Marketplace Lead Generation",
    description: "EC21 B2B agency: sell on EC21 from Korea's trade marketplace — supplier profile, product listings, buying leads and inquiry qualification.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on EC21 as an exporter?",
    "a": "Create and verify a supplier profile, build a complete product catalogue with specifications, MOQ and trade terms, then work buying leads and inquiries systematically. EC21 is a B2B directory and lead platform, not a checkout, so response discipline closes the sale."
  },
  {
    "q": "What are EC21 seller fees and membership costs?",
    "a": "Free presence and paid membership or promotional options have existed in various tiers and terms, and pricing changes. We never quote a stale rate card; we model the current package against qualified inquiries before recommending it."
  },
  {
    "q": "Who is eligible to sell on EC21?",
    "a": "Manufacturers, exporters and trading companies that can document their business, quote internationally, sample and ship. Certificates and export history strengthen verification and buyer trust."
  },
  {
    "q": "What is EC21 and who buys there?",
    "a": "A Korea-founded global B2B marketplace where importers, distributors and sourcing agents search suppliers and post buying leads across electronics, machinery, beauty, chemicals, textiles and more."
  },
  {
    "q": "Will EC21 guarantee orders?",
    "a": "No directory can. It delivers exposure and inquiries; orders depend on price, MOQ, standards, samples and how fast and precisely you reply. We report lead quality honestly."
  },
  {
    "q": "Why are our EC21 listings getting no inquiries?",
    "a": "Usually internal product codes, missing MOQ or standards, weak images, or categories where EC21 buyers are thin. We diagnose which before selling you visibility."
  },
  {
    "q": "How fast should EC21 inquiries be answered?",
    "a": "The same business day. Buyers contact several suppliers at once, and the first credible, complete quotation tends to lead the shortlist."
  },
  {
    "q": "Can EC21 run alongside Alibaba and trade fairs?",
    "a": "Yes, and usually should. One catalogue and inquiry pipeline can serve all three, with budget moved toward whichever produces qualified buyers in your category."
  },
  {
    "q": "Does EC21 work for Korean products only?",
    "a": "No. Its roots and buyer awareness are Korean, and K-beauty, electronics and machinery are natural fits, but suppliers and importers from many countries use the directory. Category and market fit, not nationality, should decide the budget."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-globe",
    "value": "Korea-rooted",
    "label": "Global trade directory"
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "value": "Buying leads",
    "label": "Importer RFQs"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Same-day",
    "label": "Inquiry response"
  },
  {
    "icon": "fa-solid fa-handshake",
    "value": "Verified",
    "label": "Supplier evidence"
  }
];

const heroChecks = [
  "Honest model: EC21 produces inquiries and buying leads, not orders — we build the system that turns them into quotations",
  "Listings with specifications, standards, MOQ, lead time and packaging importers can forward internally",
  "Membership spend judged on qualified conversations by market, with unqualified leads reported plainly"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Profile abandoned after signup",
    "body": "A company page from years ago, models discontinued, certificates expired."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Internal codes as product names",
    "body": "Titles no importer in any country would ever search."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "MOQ and lead time hidden",
    "body": "Buyers unable to judge fit, so serious ones never inquire."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Certificates claimed, never shown",
    "body": "ISO, CE or test claims with no documents behind them."
  },
  {
    "icon": "fa-solid fa-envelope",
    "title": "Inquiries answered next week",
    "body": "Buying leads replied to after three rivals have quoted."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Every market targeted at once",
    "body": "Standards, voltage and labelling for nowhere in particular."
  },
  {
    "icon": "fa-solid fa-certificate",
    "title": "Free listings, paid expectations",
    "body": "No visibility plan, then surprise at silence."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Membership bought before catalogue",
    "body": "Promotion amplifying thin listings to more people."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Samples handled casually",
    "body": "No tracking, no follow-up, no conversion from interest."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Quotations nobody can compare",
    "body": "Prices without Incoterms, packaging or validity."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Lead quality never measured",
    "body": "Inquiries counted proudly, qualification unknown."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Trade fairs disconnected",
    "body": "EC21, exhibitions and email running as separate pipelines."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "EC21 Profile & Verification",
    "body": "Company evidence, certificates and export history presented credibly.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Trade Catalogue Management",
    "body": "Specifications, standards, MOQ and packaging per product."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "EC21 Search & Category Visibility",
    "body": "Importer terms and categories matched to real demand.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Buying-Lead Qualification",
    "body": "RFQs triaged by market, volume and seriousness."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Membership & Featured Strategy",
    "body": "Paid visibility only where qualified leads justify it.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Factory Photography & PDFs",
    "body": "Lines, QC, certificates and downloadable catalogues.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Inquiry-to-Sample System",
    "body": "Same-day replies, clean quotations, tracked samples.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Export Analytics & Channel Advice",
    "body": "Lead quality by market, plus where EC21 fits next.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Buyer Research",
    "items": [
      "Importer search terms by category and region",
      "Rival suppliers, MOQs and price positions",
      "Standards and documents each target market requires"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listings Importers Forward",
    "items": [
      "Product, material and application in the title",
      "Full specifications, MOQ, lead time and packaging",
      "Certificates and test reports attached",
      "Incoterms and payment terms stated plainly"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Categories as sourcing managers browse them",
      "Variants by grade, size and standard",
      "Factory capacity and export history in the profile",
      "New lines separated from the proven core"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Directory Maintenance",
    "items": [
      "Inquiries tracked by listing and market",
      "Unqualified leads traced to vague data",
      "Stale models retired, successors linked",
      "Refreshes timed to fairs and sourcing seasons"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Profile, verification and certificates kept current",
    "Catalogue maintenance and new-model additions",
    "Buying leads reviewed and triaged daily"
  ],
  [
    "Inquiry inbox answered the same business day",
    "Quotations, samples and follow-up coordinated",
    "Trade English that sourcing managers trust"
  ],
  [
    "Membership and featured lines reviewed by lead quality",
    "Reporting on qualified inquiries and quote pipeline",
    "Weekly fixes ranked by orders at stake"
  ]
];

const organicLists: string[][] = [
  [
    "Importer terms, not factory shorthand",
    "Category placement inside EC21 trade taxonomy",
    "Attributes and standards complete for filtering"
  ],
  [
    "Clean first images in directory results",
    "Verified profile and documents as trust signals",
    "MOQ and lead time visible before inquiry"
  ],
  [
    "Fair and sourcing-season terms refreshed",
    "K-beauty, electronics and machinery demand watched by category",
    "Dead models tidied so buyers land on live lines"
  ]
];

const paidLists: string[][] = [
  [
    "Membership tiers modelled on cost per qualified inquiry",
    "Featured products tested in proven categories only",
    "Buying-lead access matched to target markets"
  ],
  [
    "Campaigns timed to trade fairs and sourcing cycles",
    "New-line launches separated from evergreen listings",
    "Multilingual demand considered where EC21 supports it"
  ],
  [
    "Budget weighed against Alibaba, Made-in-China and fairs",
    "Unqualified lead cost included in the maths",
    "Quarterly reallocation by market quality"
  ]
];

const healthLists: string[][] = [
  [
    "Verification and certificate expiry watched",
    "Listing rejections and incompleteness cleared",
    "Response time tracked inquiry by inquiry"
  ],
  [
    "Sample and quotation follow-up ageing",
    "Qualification rate by country and category",
    "Rival MOQ and price movement logged"
  ],
  [
    "Export documents and standards kept current",
    "Fair and sourcing calendar awareness",
    "Exceptions with owners, not inquiry counts"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  { "img": "/images/mic-tile-factory.webp", "alt": "A modern factory floor with production lines", "title": "Factory capability" },
  { "img": "/images/mic-tile-main.webp", "alt": "Products arranged for a B2B catalogue photograph", "title": "Product catalogue" },
  { "img": "/images/mic-tile-cert.webp", "alt": "Certification documents and quality seals", "title": "Certifications & compliance" },
  { "img": "/images/mic-tile-quality.webp", "alt": "Quality inspection of finished products", "title": "Quality control" },
  { "img": "/images/b2b-capabilities.webp", "alt": "A team reviewing manufacturing capabilities", "title": "Supplier capabilities" },
  { "img": "/images/b2b-demand.webp", "alt": "Charts showing global product demand", "title": "Global buyer demand" },
  { "img": "/images/mic-tile-packaging.webp", "alt": "Export packaging prepared for shipment", "title": "Export packaging" },
  { "img": "/images/mic-tile-video.webp", "alt": "Filming a factory tour video", "title": "Factory video tours" }
];

const creativeLists: string[][] = [
  [
    "Products on clean backgrounds, true to specification",
    "Dimension and tolerance graphics engineers can use",
    "Production lines, QC benches and testing",
    "Certificates presented legibly, not as thumbnails"
  ],
  [
    "Export packaging and container loading",
    "Factory video for machinery and lines",
    "Catalogue PDFs buyers can circulate",
    "Team and facility imagery that proves a real company"
  ]
];

const journeyLabels = [
  "Buyer searches",
  "Shortlists suppliers",
  "Sends inquiry",
  "Sample and quote"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Being Shortlisted",
    "items": [
      "Specifications and standards complete",
      "MOQ that fits the buyer",
      "Verified, current profile"
    ]
  },
  {
    "title": "Being Believed",
    "items": [
      "Certificates and factory evidence",
      "Export history and capacity",
      "Reviews and references where available"
    ]
  },
  {
    "title": "Being Easy",
    "items": [
      "Same-day, precise replies",
      "Quotations with Incoterms and validity",
      "Samples tracked to the door"
    ]
  },
  {
    "title": "Being Reordered",
    "items": [
      "Lead times kept, quality stable",
      "Range extensions offered sensibly",
      "Fair meetings that deepen the account"
    ]
  }
];

const campaignTimeline = [
  "Verification",
  "Catalogue",
  "Lead system",
  "Launch",
  "Fair season",
  "Quality review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Trade Seasons",
    "items": [
      "Korean and global fairs in your category",
      "Beauty and consumer sourcing cycles",
      "Industrial budget and project timing"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Visibility Mechanics",
    "items": [
      "Featured lines in proven categories",
      "Membership upgrades tied to lead evidence",
      "Rival monitoring during buyer peaks"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Peak Handling",
    "items": [
      "Inquiry staffing for fair weeks",
      "Samples and quotations ready to move",
      "Capacity checked before promises are made"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Season",
    "items": [
      "Cost per qualified inquiry by market",
      "Quote and sample conversion reviewed",
      "Catalogue lessons for the next cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Category Verdict",
    "body": "Whether EC21 buyers match your products and markets."
  },
  {
    "num": "02",
    "title": "Verification File",
    "body": "Company, certificates and export evidence assembled."
  },
  {
    "num": "03",
    "title": "Catalogue Build",
    "body": "Specifications, MOQs and trade terms line by line."
  },
  {
    "num": "04",
    "title": "Lead System",
    "body": "Triage, reply templates, quotation and sample tracking."
  },
  {
    "num": "05",
    "title": "Seasonal Visibility",
    "body": "Membership and featured lines where proven."
  },
  {
    "num": "06",
    "title": "Widen Carefully",
    "body": "Markets added where standards and capacity allow."
  }
];

const fitRows = [
  {
    "goal": "Start export lead generation",
    "fit": "Verified profile and trade catalogue."
  },
  {
    "goal": "Fix silent listings",
    "fit": "Importer terms, specifications and MOQ clarity."
  },
  {
    "goal": "Qualify buying leads faster",
    "fit": "Triage, templates and same-day replies."
  },
  {
    "goal": "Decide on membership",
    "fit": "Cost per qualified inquiry, honestly modelled."
  },
  {
    "goal": "Prepare a trade-fair season",
    "fit": "Refreshed catalogue and inquiry staffing."
  },
  {
    "goal": "Prove the factory",
    "fit": "Certificates, QC imagery and video."
  },
  {
    "goal": "Convert samples to orders",
    "fit": "Tracked follow-up and clean quotations."
  },
  {
    "goal": "Balance B2B channels",
    "fit": "EC21 beside Alibaba and fairs, one pipeline."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-globe",
    "title": "Directory Realism",
    "body": "Leads, not orders, promised and measured."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Korea-Rooted Context",
    "body": "EC21’s buyer base understood category by category."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Specification Discipline",
    "body": "Data importers can shortlist and forward."
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Same-Day Replies",
    "body": "The first credible quotation usually leads."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Qualification Honesty",
    "body": "Unqualified inquiries reported, not hidden."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Membership Scepticism",
    "body": "Paid visibility earned by evidence."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Factory Evidence",
    "body": "QC, certificates and packaging photographed properly."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Channel Advice Without Bias",
    "body": "Fairs or Alibaba recommended when they fit better."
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
    "name": "Illustrative: industrial components maker",
    "sub": "EC21 — machinery scenario",
    "img": "/images/mic-case-kaisen.webp",
    "alt": "Industrial components arranged on a workbench",
    "gallery": "Specification and standards rebuild",
    "challenge": "Capable factory listed under internal codes, no tolerances, MOQ or test reports.",
    "services": "Catalogue, verification and lead triage.",
    "strategy": "Importer terms, full data, certificates attached and same-day replies.",
    "result": "The intended direction: shortlisted by engineers instead of skipped by them.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Specifications"
      },
      {
        "value": "Faster",
        "label": "Replies"
      },
      {
        "value": "Better",
        "label": "Qualification"
      }
    ]
  },
  {
    "name": "Illustrative: K-beauty adjacent brand",
    "sub": "EC21 — beauty scenario",
    "img": "/images/mic-case-nordray.webp",
    "alt": "LED lighting products in a bright showroom",
    "gallery": "Market and compliance targeting",
    "challenge": "Inquiries from countries the formulas could not be registered in, weeks lost quoting.",
    "services": "Market selection, documents and listings.",
    "strategy": "Target markets chosen by regulation, ingredient and MOQ clarity up front.",
    "result": "The intended direction: fewer wasted quotations, serious distributors only.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Dead-end leads"
      },
      {
        "value": "Clearer",
        "label": "Compliance"
      },
      {
        "value": "Stronger",
        "label": "Distributors"
      }
    ]
  },
  {
    "name": "Illustrative: packaging machinery exporter",
    "sub": "EC21 — equipment scenario",
    "img": "/images/mic-case-weiland.webp",
    "alt": "Packaging machinery on a production line",
    "gallery": "Factory evidence and samples",
    "challenge": "High-value machines sold on text, no video, capacity or installation story.",
    "services": "Creative, catalogue and inquiry system.",
    "strategy": "Line video, QC evidence, dimension graphics and tracked quotations.",
    "result": "The intended direction: larger buyers engaging with confidence.",
    "metrics": [
      {
        "value": "Stronger",
        "label": "Evidence"
      },
      {
        "value": "Shorter",
        "label": "Quote cycles"
      },
      {
        "value": "Better",
        "label": "Fair meetings"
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
    <div className="ec2-card-head">
      <span className="ec2-tile ec2-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ec2-list-card">
      <div className="ec2-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function Ec21B2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ec2-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">EC21 B2B Agency</Pill>
              <h1>EC21 Agency for Global B2B Exporters</h1>
              <p className="lead">EC21 is one of the old names of online trade: a Korea-founded B2B marketplace, running since the early internet export era, where importers, distributors and sourcing agents search supplier catalogues and post buying leads across electronics, machinery, beauty, chemicals, textiles and more. It is a directory and lead engine, not a checkout. Brands that sell on EC21 successfully treat it as a permanent trade-fair stand staffed by somebody who answers inquiries the same day. We build and staff that stand.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ec2-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your EC21 audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ec2-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A warehouse team preparing export shipments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ec2-hero-stats">
                {heroStats.map((s) => (
                  <div className="ec2-hero-stat" key={s.label}>
                    <span className="ec2-hero-stat-icon">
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
      <section className="section ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Why exporters go quiet on EC21</h2>
            <p className="lead">EC21 buyers shortlist quickly and sceptically. A thin profile, missing MOQ or a three-day silence after an inquiry ends the conversation before price is discussed.</p>
          </div>
          <div className="ec2-prob-grid">
            {problems.map((pr) => (
              <article className="ec2-prob-card" key={pr.title}>
                <span className="ec2-tile ec2-tile-orange ec2-tile-lg">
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
      <section className="section section-soft ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>EC21 services for manufacturers, not listing farms</h2>
            <p className="lead">Profile, catalogue, buying-lead work and inquiry handling — with membership spend judged by qualified conversations, never by listing counts.</p>
          </div>
          <div className="ec2-services-grid">
            {services.map((sv) => (
              <article className="ec2-service-card" key={sv.num}>
                <p className="ec2-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ec2-closing">EC21 usually sits beside larger directories — see <Link href="/alibaba-b2b-agency/">Alibaba</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Running an EC21 supplier account weekly</h2>
            <p className="lead">Directories reward maintenance: current models, answered inquiries, refreshed leads and documentation that still matches the factory.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ec2-closing">The operating backbone is our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to trade leads.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings importers can shortlist from</h2>
            <p className="lead">Specifications, standards, MOQ, lead time, packaging and trade terms, in the trade English importers search and forward to colleagues.</p>
          </div>
          <div className="ec2-ops-grid">
            {catalogCards.map((c) => (
              <article className="ec2-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ec2-closing">An importer who cannot see MOQ, lead time or standards does not inquire to ask. They shortlist your rival.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Discovery in EC21 search and trade categories</h2>
            <p className="lead">EC21 search, category browsing and buying-lead matching all feed on complete product data. Keywords without specifications attract the wrong inquiries.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ec2-closing">Directory search and Google reward different content; our web method is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Memberships, featured lines and buying leads</h2>
            <p className="lead">Free presence, paid memberships and promotional placements exist in various forms. We buy visibility only for categories already producing qualified leads.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ec2-closing">Membership and featured spend belong in a measured plan — see <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Factory and product evidence, photographed</h2>
            <p className="lead">Production lines, QC, certificates and export packaging — evidence a sourcing manager can defend internally, not stock photography.</p>
          </div>
          <div className="ec2-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ec2-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ec2-bullets-card">
            <div className="ec2-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ec2-closing">Factory photography and catalogue PDFs come from our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> team.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ec2-page ec2-navy">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From EC21 inquiry to sample and shipment</h2>
            <p className="lead">The listing earns the inquiry; response speed, a clean quotation and sample discipline earn the order. We optimise the whole chain.</p>
          </div>
          <div className="ec2-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ec2-journey-item">
                <h4 className="ec2-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ec2-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ec2-conv-grid">
            {conversionCards.map((c) => (
              <article className="ec2-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ec2-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ec2-closing ec2-closing-navy">A hundred unqualified inquiries cost more than ten real ones. Qualification belongs in the listing itself.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Profile trust and inquiry health</h2>
            <p className="lead">Verification status, response times, lead quality and stale listings are monitored because directory trust decays quietly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Sourcing seasons on a Korean trade platform</h2>
            <p className="lead">Korean and global trade fairs, seasonal sourcing for beauty and consumer goods, and industrial buying cycles shape when buyers appear.</p>
          </div>
          <div className="ec2-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ec2-timeline-item">
                <h4 className="ec2-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ec2-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ec2-ops-grid">
            {campaignCards.map((c) => (
              <article className="ec2-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ec2-closing">Trade-fair season inquiries go to suppliers whose catalogues were refreshed before the fair, not after.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Launching on EC21 in six stages</h2>
            <p className="lead">Verification and catalogue first, leads second, paid visibility last. Six stages in that order.</p>
          </div>
          <div className="ec2-steps-grid">
            {steps.map((st) => (
              <article className="ec2-step-card" key={st.num}>
                <p className="ec2-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ec2-closing">Verification, specifications and response discipline first; paid visibility once leads prove themselves.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>EC21 help by export objective</h2>
            <p className="lead">First export leads, better qualification, or a membership decision — the objective shapes the work.</p>
          </div>
          <div className="ec2-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ec2-compare-row${i % 2 === 1 ? " ec2-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>A Korea-rooted directory, managed with eyes open</h2>
            <p className="lead">We will tell you when EC21’s buyer base does not match your category, and when Alibaba or a trade fair deserves the budget instead.</p>
          </div>
          <div className="ec2-why-grid">
            {whyUs.map((w) => (
              <article className="ec2-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>EC21 scenarios, clearly illustrative</h2>
            <p className="lead">Illustrative scenarios only: typical EC21 situations and the work they need. No invented clients, orders or precise lead statistics.</p>
          </div>
          <div className="ec2-case-grid">
            {cases.map((c) => (
              <article className="ec2-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ec2-case-sub">{c.sub}</p>
                <Image className="ec2-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ec2-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ec2-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ec2-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ec2-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ec2-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ec2-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ec2-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ec2-case-btns">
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
      <section className="section ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>EC21 questions exporters actually ask</h2>
            <p className="lead">Memberships, eligibility and lead quality raise the questions below. General matters are on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ec2-page final-cta-blue ec2-cta">
        <div className="container">
          <h2>Put your factory in front of EC21 buyers</h2>
          <p className="lead">To sell on EC21, send your catalogue, MOQs, certificates and target markets. We will judge category fit and inquiry readiness before anyone buys a membership.</p>
          <div className="btn-row ec2-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your EC21 audit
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
