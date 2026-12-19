import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "ExportHub B2B Agency | Trade Leads for Exporters",
  description: "Turn ExportHub listings and trade leads into qualified buyer talks: storefront, MOQ clarity and lead filtering. Get an honest exporter audit.",
  alternates: { canonical: "https://dazzlecommerce.com/exporthub-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/exporthub-b2b-agency/",
    siteName: "Dazzle Commerce",
    title: "ExportHub B2B Agency | Trade Leads for Exporters",
    description: "Turn ExportHub listings and trade leads into qualified buyer talks: storefront, MOQ clarity and lead filtering. Get an honest exporter audit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ExportHub B2B Agency | Trade Leads for Exporters",
    description: "Turn ExportHub listings and trade leads into qualified buyer talks: storefront, MOQ clarity and lead filtering. Get an honest exporter audit.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do I sell on ExportHub?",
    "a": "You open a supplier storefront, list products with specifications and minimum order quantities, respond to buyer inquiries and matching trade leads, then negotiate samples, price and shipment directly. ExportHub is the introduction; contracts, payment and logistics remain yours to arrange safely."
  },
  {
    "q": "What are ExportHub seller fees and membership costs?",
    "a": "Free registration generally exists, with paid membership and verification or visibility tiers sold in packages whose price and inclusions change over time. We check the current offer, what lead access it really unlocks and whether your category justifies it before you pay."
  },
  {
    "q": "Who is eligible to list on ExportHub?",
    "a": "Manufacturers, exporters, wholesalers and trading companies with a real business identity and products they can ship internationally. If you cannot handle export documentation, samples and freight quotations, fix that before listing anywhere."
  },
  {
    "q": "Are ExportHub trade leads genuine?",
    "a": "Some are excellent, many are vague, and a minority are junk or worse. That is true of every open trade-lead platform. We score leads on company evidence, quantity, destination and specificity, and we teach your team the fraud patterns to refuse."
  },
  {
    "q": "Does ExportHub guarantee orders or payment?",
    "a": "No. There is no checkout holding your money, so use normal export safeguards: verified buyer identity, sensible payment terms, inspection and documentation. Anyone promising guaranteed orders from a directory is selling something else."
  },
  {
    "q": "What do ExportHub verification tiers actually do?",
    "a": "Generally they signal that business details have been checked to some level and may improve placement or lead access. A badge helps a buyer shortlist you; it does not replace specifications, samples or a fast, professional reply."
  },
  {
    "q": "Which products suit ExportHub best?",
    "a": "Exportable lines with clear specifications and container-or-carton economics — textiles, handicrafts, auto parts, food ingredients, building materials and similar. Highly regulated or service-only offers usually do better elsewhere."
  },
  {
    "q": "Should ExportHub run alongside Alibaba?",
    "a": "Often as a second net, yes, provided one catalogue and one lead-scoring system serve both. Duplicate effort with different prices on each platform is how exporters confuse the very buyers they want."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-globe",
    "value": "Trade leads",
    "label": "Filtered hard"
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "value": "Storefront",
    "label": "Products and MOQ"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Verified",
    "label": "Tiers explained"
  },
  {
    "icon": "fa-solid fa-handshake",
    "value": "Off-platform",
    "label": "Deals close there"
  }
];

const heroChecks = [
  "ExportHub connects exporters with buyer inquiries and trade leads — it does not hold payment or guarantee an order, and we plan around that",
  "Listings written with MOQ, FOB terms, lead times and packaging, so serious importers can judge fit in seconds",
  "Lead filtering built in from day one, because raw trade-lead volume always contains noise, resellers and the occasional fraud attempt"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Listings with no MOQ",
    "body": "Importers cannot tell whether you sell cartons or containers, so the serious ones move on."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Price with no terms",
    "body": "A number without FOB port, packaging or validity invites arguments, not orders."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Photos borrowed from the internet",
    "body": "Buyers recognise catalogue images instantly and assume the factory may not exist."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Every trade lead chased",
    "body": "Sales hours burned on vague, anonymous requests while a real importer waits."
  },
  {
    "icon": "fa-solid fa-envelope",
    "title": "No fraud filter",
    "body": "Advance-fee and fake-order patterns reaching staff who were never briefed."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Samples handled casually",
    "body": "No sample price, courier policy or follow-up, so interest dies at the first test."
  },
  {
    "icon": "fa-solid fa-certificate",
    "title": "Specifications missing",
    "body": "Materials, sizes, HS code and certifications absent where buyers compare suppliers."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Storefront with no factory",
    "body": "Products listed, but no capacity, lines or quality process to believe in."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Replies days later",
    "body": "Trade leads are shared; the first credible quotation usually frames the deal."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Membership bought on hope",
    "body": "A paid tier purchased before listings could convert the free traffic."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Countries targeted at random",
    "body": "Visibility spread across markets with no freight route or compliance fit."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No record of lead quality",
    "body": "Inquiries counted monthly, never traced to samples, quotes or shipments."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "ExportHub Storefront Management",
    "body": "Company profile, verification documents and product range kept credible.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Export Product Listings",
    "body": "Specifications, MOQ, packaging, lead time and terms on every line."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Buyer Keyword Research",
    "body": "Terms importers search by product, material and application.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Trade-Lead Filtering",
    "body": "Scoring, fraud checks and fast replies to the leads worth having."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Membership Tier Advice",
    "body": "Paid packages weighed against qualified inquiries, not lead counts.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Factory and Product Photography",
    "body": "Your lines, your packing, your people — evidence buyers trust.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Sample-to-Order Conversion",
    "body": "Sample policy, quotation structure and follow-up until a decision.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Export Market Reporting",
    "body": "Leads, samples and quotes by country, with weak markets named.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Range Triage",
    "items": [
      "Lines with real export economics selected",
      "Compliance and certification needs per market",
      "Competitor MOQ and price positioning checked"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listings Importers Can Use",
    "items": [
      "Materials, dimensions and HS code stated",
      "MOQ, FOB port and lead time up front",
      "Packaging and carton details included",
      "Customisation limits said plainly"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Storefront Credibility",
    "items": [
      "Factory, capacity and quality process shown",
      "Verification documents kept current",
      "Main markets and ports named",
      "Contacts who answer export email"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Range Upkeep",
    "items": [
      "Seasonal lines refreshed before buying windows",
      "Dead listings retired, winners expanded",
      "Prices and terms reviewed as freight moves",
      "New products launched with samples ready"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Storefront and listings maintained weekly",
    "Verification status and documents watched",
    "Competitor offers checked in your categories"
  ],
  [
    "Trade leads scored before sales see them",
    "Real inquiries answered within a business day",
    "Fraud patterns blocked and logged"
  ],
  [
    "Samples and quotations tracked to outcome",
    "Monthly note on lead quality by country",
    "Fixes ordered by export value"
  ]
];

const organicLists: string[][] = [
  [
    "Importer search terms per product",
    "Material and application synonyms",
    "Category placement done precisely"
  ],
  [
    "Specification completeness for filters",
    "MOQ and port clarity as click factors",
    "Verification and factory proof visible"
  ],
  [
    "Fresh listings before buying seasons",
    "Photography that survives comparison",
    "Rival storefronts re-checked quarterly"
  ]
];

const paidLists: string[][] = [
  [
    "Current membership tiers compared honestly",
    "Lead access in each package verified",
    "Free listings fixed before any upgrade"
  ],
  [
    "Visibility tested in proven categories",
    "Contract length and renewal questioned",
    "No tier bought for a badge alone"
  ],
  [
    "Cost per qualified inquiry reported",
    "Countries cut when leads stay poor",
    "Budget shared sensibly with Alibaba"
  ]
];

const healthLists: string[][] = [
  [
    "Verification and certificate expiry",
    "Listing rejections or missing fields",
    "Price and freight terms going stale"
  ],
  [
    "Lead response time and score",
    "Sample-to-quote conversion",
    "Fraud attempts logged and briefed"
  ],
  [
    "Buying-season and fair calendars",
    "Competitor MOQ movements",
    "Exceptions monthly, in plain language"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/mic-tile-factory.webp",
    "alt": "Production lines in an export factory",
    "title": "Your factory"
  },
  {
    "img": "/images/mic-tile-main.webp",
    "alt": "Export products photographed with packaging",
    "title": "Products and cartons"
  },
  {
    "img": "/images/mic-tile-cert.webp",
    "alt": "Test reports and export certificates",
    "title": "Compliance"
  },
  {
    "img": "/images/mic-tile-quality.webp",
    "alt": "Pre-shipment quality inspection",
    "title": "Inspection"
  },
  {
    "img": "/images/b2b-capabilities.webp",
    "alt": "An export team reviewing buyer requirements",
    "title": "Export desk"
  },
  {
    "img": "/images/b2b-demand.webp",
    "alt": "Demand charts by destination country",
    "title": "Destination demand"
  },
  {
    "img": "/images/mic-tile-packaging.webp",
    "alt": "Cartons palletised for container loading",
    "title": "Container-ready"
  },
  {
    "img": "/images/mic-tile-video.webp",
    "alt": "Filming a factory tour for distant buyers",
    "title": "Factory film"
  }
];

const creativeLists: string[][] = [
  [
    "Real product photography, never borrowed",
    "Packaging and carton shots buyers ask for",
    "Line and QC imagery with captions",
    "Certificates and test reports, legible"
  ],
  [
    "Catalogue PDF for importer teams",
    "Sample kit presentation",
    "Short factory video with subtitles",
    "Seasonal range sheets per market"
  ]
];

const journeyLabels = [
  "Importer searches",
  "Lead scored",
  "Sample sent",
  "Shipment agreed"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Fit in Seconds",
    "items": [
      "MOQ and terms impossible to miss",
      "Specifications complete enough to quote",
      "Markets and ports stated"
    ]
  },
  {
    "title": "Believability",
    "items": [
      "Your factory, not stock photos",
      "Verification and documents current",
      "Capacity claims you can defend"
    ]
  },
  {
    "title": "Speed",
    "items": [
      "Scored leads answered first",
      "Quotation template with terms built in",
      "Sample policy without negotiation theatre"
    ]
  },
  {
    "title": "Follow-Through",
    "items": [
      "Sample follow-up on a rhythm",
      "Freight and document help offered",
      "Reliability that earns the repeat container"
    ]
  }
];

const campaignTimeline = [
  "Storefront ready",
  "Listings live",
  "Leads scored",
  "Buying season",
  "Fairs and samples",
  "Season review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Buying Windows",
    "items": [
      "Seasonal ranges ready before importers plan",
      "Freight and capacity checked early",
      "Sample stock prepared, not promised"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Visibility Timing",
    "items": [
      "Listings refreshed ahead of peaks",
      "Paid tier tested when buyers are active",
      "Competitors watched through the season"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Fair Support",
    "items": [
      "Storefront ready when fair contacts search you",
      "Catalogues and sample kits aligned",
      "Leads from both sources scored together"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Season Review",
    "items": [
      "Qualified leads and samples by country",
      "Quotes won, lost and why",
      "Next season range decided on evidence"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit the storefront",
    "body": "Listings, terms, verification and the last batch of leads, scored honestly. You keep the findings."
  },
  {
    "num": "02",
    "title": "Pick the exportable range",
    "body": "Lines, markets and MOQs chosen on economics and compliance, not on everything you make."
  },
  {
    "num": "03",
    "title": "Rebuild the listings",
    "body": "Specifications, packaging, FOB terms and real photography on every product that stays."
  },
  {
    "num": "04",
    "title": "Install lead scoring",
    "body": "Fraud checks, triage and reply templates so sales time goes to real importers."
  },
  {
    "num": "05",
    "title": "Test membership if earned",
    "body": "A paid tier only where free inquiries prove the category, with reporting agreed."
  },
  {
    "num": "06",
    "title": "Scale by country",
    "body": "Markets producing samples and quotes get range and attention; noisy ones are dropped."
  }
];

const fitRows = [
  {
    "goal": "Plenty of leads, no real buyers",
    "fit": "Scoring and fraud filtering before sales touch anything."
  },
  {
    "goal": "Listings that draw price arguments",
    "fit": "MOQ, FOB terms, packaging and validity stated properly."
  },
  {
    "goal": "A membership renewal to judge",
    "fit": "Tier inclusions checked against qualified inquiries received."
  },
  {
    "goal": "Samples sent into silence",
    "fit": "Sample policy and follow-up rhythm with owners."
  },
  {
    "goal": "New export range to launch",
    "fit": "Listings, photography and markets prepared together."
  },
  {
    "goal": "Buyers doubting the factory exists",
    "fit": "Real imagery, capacity and verification evidence."
  },
  {
    "goal": "One good market, then the next",
    "fit": "Country-by-country expansion on sample data."
  },
  {
    "goal": "Alibaba already running",
    "fit": "One catalogue and lead system across both platforms."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-globe",
    "title": "Noise Admitted Up Front",
    "body": "Open trade leads contain junk. Our first job is filtering, not celebrating volume."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Export Terms Fluency",
    "body": "MOQ, FOB, HS codes and packaging treated as sales copy."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Fraud Briefing Included",
    "body": "Your team learns the patterns before a fake order teaches them."
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "title": "No Guaranteed Orders",
    "body": "Directories introduce; samples, price and reliability close."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Tier Scepticism",
    "body": "Badges and packages must earn their renewal."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Sample Discipline",
    "body": "The stage where most export interest quietly dies, managed."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Country Honesty",
    "body": "Markets that do not convert get named and cut."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Your Storefront, Your Leads",
    "body": "Logins, catalogue and buyer history remain yours."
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
    "name": "Jaipur Handicrafts Export",
    "sub": "Illustrative example — handicrafts exporter, Jaipur",
    "img": "/images/mic-case-weiland.webp",
    "alt": "Illustrative listing rebuild",
    "gallery": "Illustrative scenario",
    "challenge": "Beautiful products, borrowed photos, no MOQ or carton details, and inquiries to match.",
    "services": "Photography, terms and range triage.",
    "strategy": "Real imagery, exportable lines only, packaging and lead times stated.",
    "result": "Illustrative outcome: fewer messages, more importers who could actually order.",
    "metrics": [
      {
        "value": "Clear",
        "label": "MOQ and terms"
      },
      {
        "value": "Real",
        "label": "Photography"
      },
      {
        "value": "Better",
        "label": "Lead fit"
      }
    ]
  },
  {
    "name": "Ludhiana Auto Components",
    "sub": "Illustrative example — auto components, Ludhiana",
    "img": "/images/mic-case-kaisen.webp",
    "alt": "Illustrative lead scoring",
    "gallery": "Illustrative scenario",
    "challenge": "Sales drowning in vague trade leads while specific RFQs waited in the same inbox.",
    "services": "Scoring, fraud checks and templates.",
    "strategy": "Leads ranked by part, quantity and destination; junk blocked.",
    "result": "Illustrative outcome: quotation time spent on buyers with drawings.",
    "metrics": [
      {
        "value": "Scored",
        "label": "Every lead"
      },
      {
        "value": "Faster",
        "label": "Real replies"
      },
      {
        "value": "Logged",
        "label": "Fraud tries"
      }
    ]
  },
  {
    "name": "Surat Textile Mills",
    "sub": "Illustrative example — textile mill, Surat",
    "img": "/images/mic-case-nordray.webp",
    "alt": "Illustrative sample system",
    "gallery": "Illustrative scenario",
    "challenge": "Swatches posted worldwide with no policy, tracking or follow-up.",
    "services": "Sample policy and conversion rhythm.",
    "strategy": "Priced sample kits, courier rules and scheduled follow-up.",
    "result": "Illustrative outcome: samples becoming quotations instead of souvenirs.",
    "metrics": [
      {
        "value": "Tracked",
        "label": "Samples"
      },
      {
        "value": "Higher",
        "label": "Quote rate"
      },
      {
        "value": "Repeat",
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
    <div className="exh-card-head">
      <span className="exh-tile exh-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="exh-list-card">
      <div className="exh-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ExporthubB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero exh-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">ExportHub B2B Agency</Pill>
              <h1>ExportHub Agency for Manufacturers Chasing Real Buyers</h1>
              <p className="lead">ExportHub is a global trade platform where manufacturers and exporters keep a storefront, list products and receive buyer inquiries and trade leads. It is not a checkout and it does not protect payment. Used well, it is a second net for importers your other channels miss; used casually, it is an inbox full of vague requests. We build listings serious buyers can act on and filter everything else before it reaches your sales team.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row exh-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your ExportHub audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="exh-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-capabilities.webp"
                  alt="An export factory packing cartons for an overseas buyer"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="exh-hero-stats">
                {heroStats.map((s) => (
                  <div className="exh-hero-stat" key={s.label}>
                    <span className="exh-hero-stat-icon">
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
      <section className="section exh-page">
        <div className="container">
          <div className="exh-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Why ExportHub leads disappoint exporters</h2>
            <p className="lead">Disappointment on ExportHub usually has a cause: missing terms, borrowed photos or unfiltered leads. Twelve familiar ones, all within your control.</p>
          </div>
          <div className="exh-prob-grid">
            {problems.map((pr) => (
              <article className="exh-prob-card" key={pr.title}>
                <span className="exh-tile exh-tile-orange exh-tile-lg">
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
      <section className="section section-soft exh-page">
        <div className="container">
          <div className="exh-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Storefront, listings and a lead filter</h2>
            <p className="lead">Eight services with filtering near the front, because on an open trade platform the lead system matters as much as the listings.</p>
          </div>
          <div className="exh-services-grid">
            {services.map((sv) => (
              <article className="exh-service-card" key={sv.num}>
                <p className="exh-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="exh-closing">Running a bigger net too? See <Link href="/alibaba-b2b-agency/">Alibaba</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft exh-page">
        <div className="container">
          <div className="exh-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>The weekly export desk</h2>
            <p className="lead">Listings maintained, leads scored, samples tracked. The routine that separates an export channel from a hobby.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="exh-closing">Same weekly discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, pointed at export leads.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section exh-page">
        <div className="container">
          <div className="exh-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listings an importer can quote from</h2>
            <p className="lead">An importer comparing five suppliers needs MOQ, specifications and packaging now, not after three emails. This work puts it in the listing.</p>
          </div>
          <div className="exh-ops-grid">
            {catalogCards.map((c) => (
              <article className="exh-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="exh-closing">Adding MOQ, port and packaging to existing listings is free and usually transforms inquiry quality.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft exh-page">
        <div className="container">
          <div className="exh-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Being found by buyers, not browsers</h2>
            <p className="lead">Buyer search terms, precise categories and complete fields — visibility aimed at importers with quantities, not curious browsers.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="exh-closing">Trade-platform search differs from Google; our web method sits on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  exh-page">
        <div className="container">
          <div className="exh-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>ExportHub seller fees and verification tiers</h2>
            <p className="lead">Free registration, paid memberships and verification levels change over time, so we read the current package before recommending a rupee or dollar of it.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="exh-closing">How we judge paid tiers anywhere is explained on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft exh-page">
        <div className="container">
          <div className="exh-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Photography that proves the factory</h2>
            <p className="lead">Your lines, your cartons, your inspection table. Distant buyers believe evidence and discount adjectives.</p>
          </div>
          <div className="exh-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="exh-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="exh-bullets-card">
            <div className="exh-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="exh-closing">Factory shoots and catalogue design come from our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> team.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section exh-page exh-navy">
        <div className="container">
          <div className="exh-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From trade lead to container</h2>
            <p className="lead">ExportHub supplies introductions of very mixed quality. Scoring, samples and follow-up decide what they become.</p>
          </div>
          <div className="exh-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="exh-journey-item">
                <h4 className="exh-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right exh-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="exh-conv-grid">
            {conversionCards.map((c) => (
              <article className="exh-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list exh-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="exh-closing exh-closing-navy">Lead volume is the easiest metric to inflate and the least useful to manage.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  exh-page">
        <div className="container">
          <div className="exh-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Verification, fraud and stale terms</h2>
            <p className="lead">Expired documents, stale freight terms and unbriefed staff are quiet risks. We watch all three.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section exh-page">
        <div className="container">
          <div className="exh-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Buying seasons and fair follow-up</h2>
            <p className="lead">Importers plan seasons early and search after fairs. Presence timed to that rhythm beats year-round sameness.</p>
          </div>
          <div className="exh-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="exh-timeline-item">
                <h4 className="exh-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right exh-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="exh-ops-grid">
            {campaignCards.map((c) => (
              <article className="exh-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="exh-closing">Buying-season ranges are prepared while competitors are still refreshing last year’s photos.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft exh-page">
        <div className="container">
          <div className="exh-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>How to sell on ExportHub without chasing junk</h2>
            <p className="lead">Six steps from hopeful storefront to a scored pipeline, with paid membership deliberately near the end.</p>
          </div>
          <div className="exh-steps-grid">
            {steps.map((st) => (
              <article className="exh-step-card" key={st.num}>
                <p className="exh-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="exh-closing">Paying for a badge before listings can convert is the classic exporter waste.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section exh-page">
        <div className="container">
          <div className="exh-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Start from the exporter headache you have</h2>
            <p className="lead">Junk leads, silent samples and renewal decisions are different problems. Choose the row that sounds like your week.</p>
          </div>
          <div className="exh-compare-head">
            <h4>Exporter headache</h4>
            <h4>What we change</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`exh-compare-row${i % 2 === 1 ? " exh-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft exh-page">
        <div className="container">
          <div className="exh-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why manufacturers hire us for ExportHub</h2>
            <p className="lead">Eight reasons, starting with admitting what open trade leads are really like.</p>
          </div>
          <div className="exh-why-grid">
            {whyUs.map((w) => (
              <article className="exh-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section exh-page">
        <div className="container">
          <div className="exh-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative ExportHub scenarios</h2>
            <p className="lead">Illustrative scenarios based on common exporter situations, clearly labelled — not client results or promised returns.</p>
          </div>
          <div className="exh-case-grid">
            {cases.map((c) => (
              <article className="exh-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="exh-case-sub">{c.sub}</p>
                <Image className="exh-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="exh-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="exh-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="exh-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="exh-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="exh-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="exh-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="exh-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row exh-case-btns">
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
      <section className="section exh-page">
        <div className="container">
          <div className="exh-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>ExportHub questions, answered bluntly</h2>
            <p className="lead">Eligibility, fees, verification and fraud, without varnish. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section exh-page final-cta-blue exh-cta">
        <div className="container">
          <h2>Get your ExportHub leads scored</h2>
          <p className="lead">Book an ExportHub audit. We will score your recent leads, read your listings as an importer would and name the first two fixes.</p>
          <div className="btn-row exh-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your ExportHub audit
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
