import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "wlw B2B Agency | Wer Liefert Was Marketing for DACH",
  description: "Reach German, Austrian and Swiss buyers on wlw with a proper German profile, product keywords and inquiry handling. See what a DACH audit finds.",
  alternates: { canonical: "https://dazzlecommerce.com/wlw-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/wlw-b2b-agency/",
    siteName: "Dazzle Commerce",
    title: "wlw B2B Agency | Wer Liefert Was Marketing for DACH",
    description: "Reach German, Austrian and Swiss buyers on wlw with a proper German profile, product keywords and inquiry handling. See what a DACH audit finds.",
  },
  twitter: {
    card: "summary_large_image",
    title: "wlw B2B Agency | Wer Liefert Was Marketing for DACH",
    description: "Reach German, Austrian and Swiss buyers on wlw with a proper German profile, product keywords and inquiry handling. See what a DACH audit finds.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do I sell on wlw from outside Germany?",
    "a": "You list a company profile and products in German, appear in wlw search for the terms DACH buyers type, and receive inquiries directly. There is no wlw checkout or payment protection; quotations, delivery terms and contracts happen between you and the buyer, so German-language follow-up matters enormously."
  },
  {
    "q": "What are wlw seller fees and listing costs?",
    "a": "A basic entry may cost little or nothing, while Visable generally sells profile and visibility packages by quotation, with scope depending on products, keywords and placement. Treat any figure as a proposal to negotiate and test, and ask what inquiry reporting is included before signing."
  },
  {
    "q": "Who is eligible to list on wlw?",
    "a": "Manufacturers, wholesalers, industrial service firms and B2B suppliers who can genuinely deliver into Germany, Austria or Switzerland. Consumer-only shops and firms with no export or delivery route into DACH will waste their money, however good the profile."
  },
  {
    "q": "Do I need German copy on wlw, or is English enough?",
    "a": "German, properly. Buyers search in German, often with compound product terms, and an English profile signals that service and documentation may also be a struggle. English can sit alongside; it cannot lead."
  },
  {
    "q": "How does wlw relate to Europages?",
    "a": "Both belong to Visable. wlw is the German-speaking supplier search, Europages the wider European directory, so one well-built company and product dataset can often support both with localised wording."
  },
  {
    "q": "Will wlw guarantee DACH orders?",
    "a": "No. It generates discovery and Anfragen whose quality varies by category and profile depth. German buyers still test price, delivery reliability, references and compliance before a Rahmenvertrag or even a first order."
  },
  {
    "q": "Which documents convince German procurement on wlw?",
    "a": "CE declarations and relevant DIN or EN standards, ISO certificates, datasheets in German, a clear Impressum-style company identity, delivery area and named contacts. Vague claims are read as risk."
  },
  {
    "q": "Can wlw work for a Mittelstand-sized niche supplier?",
    "a": "That is close to its home ground. Narrow industrial categories, regional service coverage and engineering depth often matter more on wlw than brand fame."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-map-location-dot",
    "value": "DACH",
    "label": "DE, AT and CH buyers"
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "value": "Visable",
    "label": "wlw and Europages"
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "value": "Deutsch",
    "label": "Profile and keywords"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Anfragen",
    "label": "Inquiries, not orders"
  }
];

const heroChecks = [
  "wlw — wer liefert was — is a Visable supplier search engine, not a shop: Einkäufer compare firms, then send an Anfrage or pick up the phone",
  "German that reads as written, not translated: product terms, DIN and EN references and the formalities DACH procurement expects",
  "Premium packages judged on qualified Anfragen from Germany, Austria and Switzerland — never on profile visits alone"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "English profile, German buyers",
    "body": "Copy pasted from a UK website, invisible to the compound nouns Einkäufer actually search."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Machine-translated Deutsch",
    "body": "Grammar that tells a procurement manager your documentation will be painful too."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Keywords too broad",
    "body": "Bidding your hopes on Maschinenbau instead of the specific component or service you sell."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "No DIN, EN or CE evidence",
    "body": "Standards claimed in prose, with no declaration or datasheet a buyer can file."
  },
  {
    "icon": "fa-solid fa-envelope",
    "title": "Delivery area unstated",
    "body": "A buyer in Baden-Württemberg cannot tell whether you serve them or only your home market."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Anonymous company",
    "body": "No legal form, address or named Ansprechpartner — the opposite of German commercial comfort."
  },
  {
    "icon": "fa-solid fa-certificate",
    "title": "Products without datasheets",
    "body": "Photos and adjectives where dimensions, tolerances and materials should be."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Austria and Switzerland forgotten",
    "body": "A Germany-only profile on a platform whose audience is the whole DACH region."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Anfragen answered in English, late",
    "body": "Three days later, in the wrong language, after a local rival has quoted."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Premium package, empty profile",
    "body": "Paid visibility purchased before products and keywords were worth showing."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No references or Branchen",
    "body": "Industries served left blank, so buyers cannot place you in their world."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Trade fair season ignored",
    "body": "Profile untouched while Hannover and sector fairs send buyers searching."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "wlw Profile Management in German",
    "body": "Company profile, contacts, delivery areas and categories maintained in proper business German.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Product and Service Listings",
    "body": "Produkte and Dienstleistungen with datasheets, standards and specifications attached."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "German Keyword Research",
    "body": "The compound terms, synonyms and abbreviations DACH buyers really type into wlw.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Anfrage Handling",
    "body": "Inquiry triage and German response templates your sales team can send with confidence."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Visable Package Advice",
    "body": "Premium and placement proposals read critically before you commit a budget.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Datasheets and Imagery",
    "body": "German technical documents and plant photography that survive procurement scrutiny.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Quotation-Stage Support",
    "body": "Angebot structure, delivery terms and follow-up rhythm in DACH commercial style.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "DACH Market Reporting",
    "body": "Anfragen by country, category and quality, alongside Europages where relevant.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Terminology First",
    "items": [
      "Product names checked against German trade usage",
      "DIN and EN designations gathered per line",
      "Rival Mittelstand profiles read in the original"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Firmendaten That Reassure",
    "items": [
      "Legal identity, address and named contacts",
      "Delivery and service areas across DE, AT and CH",
      "Certifications and declarations uploaded",
      "Industries and references, honestly stated"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Products With Paperwork",
    "items": [
      "Dimensions, materials and tolerances per item",
      "German datasheets ready to download",
      "Variants grouped as buyers browse them",
      "Services described with scope and limits"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Seasonal Upkeep",
    "items": [
      "New lines live before sector fairs",
      "Keywords pruned where Anfragen miss the mark",
      "Certificates renewed before they lapse",
      "Swiss and Austrian wording checked, not assumed"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Profile and product data kept current in German",
    "Contacts and delivery areas verified",
    "Visable package deliverables chased"
  ],
  [
    "Anfragen triaged on business days",
    "Urgent production-stop requests escalated",
    "German first replies within a day where possible"
  ],
  [
    "Monthly note by country and category",
    "Inquiry quality scored, not just counted",
    "Fixes ordered by quotation impact"
  ]
];

const organicLists: string[][] = [
  [
    "Compound nouns and trade synonyms mapped",
    "Abbreviations buyers use on the shop floor",
    "Regional terms for Austria and Switzerland"
  ],
  [
    "Categories matched to wlw taxonomy",
    "Standards and certificates in structured fields",
    "Delivery geography made explicit"
  ],
  [
    "Datasheet depth as a ranking and trust signal",
    "Product freshness before fair season",
    "Rival profiles re-read quarterly"
  ]
];

const paidLists: string[][] = [
  [
    "Visable proposals compared line by line",
    "Keywords priced against order value",
    "Free foundations fixed before premium"
  ],
  [
    "Placement tested in narrow categories first",
    "Europages bundling judged on its own merits",
    "Contract length questioned, always"
  ],
  [
    "Spend weighed against fairs and agents",
    "Cost per qualified Anfrage reported",
    "Weak categories dropped without sentiment"
  ]
];

const healthLists: string[][] = [
  [
    "CE and ISO document expiry",
    "Named contacts who have left the firm",
    "Datasheets that no longer match products"
  ],
  [
    "Response time in German, measured",
    "Anfrage-to-Angebot rate by country",
    "Lost inquiries logged with reasons"
  ],
  [
    "Fair and holiday calendars for DACH",
    "Rival certification changes",
    "A short exception list, monthly"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/mic-tile-factory.webp",
    "alt": "A German production hall with machining centres",
    "title": "Produktion"
  },
  {
    "img": "/images/mic-tile-main.webp",
    "alt": "Industrial products arranged with datasheets",
    "title": "Produkte"
  },
  {
    "img": "/images/mic-tile-cert.webp",
    "alt": "CE declarations and ISO certificates",
    "title": "Zertifikate"
  },
  {
    "img": "/images/mic-tile-quality.webp",
    "alt": "Quality testing in a German laboratory",
    "title": "Qualitätsprüfung"
  },
  {
    "img": "/images/b2b-capabilities.webp",
    "alt": "Engineers discussing a technical drawing",
    "title": "Engineering"
  },
  {
    "img": "/images/b2b-demand.webp",
    "alt": "Demand data for DACH industrial categories",
    "title": "DACH demand"
  },
  {
    "img": "/images/mic-tile-packaging.webp",
    "alt": "Pallets prepared for European road freight",
    "title": "Lieferung"
  },
  {
    "img": "/images/mic-tile-video.webp",
    "alt": "A filmed tour of a Mittelstand factory",
    "title": "Firmenvideo"
  }
];

const creativeLists: string[][] = [
  [
    "Plant and machinery photography with captions",
    "German datasheets, print-ready",
    "Certificates legible and current",
    "Dimension drawings buyers can file"
  ],
  [
    "Company presentation for DACH readers",
    "Fair-season campaign material",
    "Short factory film with German subtitles",
    "Reference sheets by Branche"
  ]
];

const journeyLabels = [
  "Einkäufer sucht",
  "Profil verglichen",
  "Anfrage gesendet",
  "Angebot und Auftrag"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Sprache",
    "items": [
      "German written by competence, not software",
      "Terms your buyers use internally",
      "Formal, clear commercial tone"
    ]
  },
  {
    "title": "Belege",
    "items": [
      "Standards and declarations attached",
      "References and industries named",
      "Delivery reliability evidenced"
    ]
  },
  {
    "title": "Reaktion",
    "items": [
      "Anfragen answered within the day",
      "Missing details asked once, politely",
      "Named Ansprechpartner throughout"
    ]
  },
  {
    "title": "Bindung",
    "items": [
      "Follow-up until a decision lands",
      "Service and spares made easy",
      "Reliability that earns the framework deal"
    ]
  }
];

const campaignTimeline = [
  "Profil auf Deutsch",
  "Produkte live",
  "Keywords getestet",
  "Messevorbereitung",
  "Messezeit",
  "Auswertung"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Messe Calendar",
    "items": [
      "Hannover Messe and sector fairs planned around",
      "Buyer searches that spike before events",
      "Summer and Christmas slowdowns respected"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Keyword Timing",
    "items": [
      "Visibility raised for fair windows",
      "New lines published with datasheets ready",
      "Rivals watched through peak months"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Regional Pushes",
    "items": [
      "Austrian and Swiss coverage checked separately",
      "Service partners highlighted where they exist",
      "Delivery promises kept regionally honest"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Auswertung",
    "items": [
      "Qualified Anfragen by country",
      "Angebot rate and order reasons",
      "Next fair funded on evidence"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Read your wlw presence",
    "body": "What a German buyer sees today, which terms you surface for and which Mittelstand rivals surround you."
  },
  {
    "num": "02",
    "title": "Build the terminology",
    "body": "Product and service vocabulary agreed in German first, because every later field depends on it."
  },
  {
    "num": "03",
    "title": "Choose categories and countries",
    "body": "Germany alone or full DACH, narrow categories, and a view on any Visable proposal on the table."
  },
  {
    "num": "04",
    "title": "Publish profile and products",
    "body": "Firmendaten, datasheets, certificates and listings go live complete and in German."
  },
  {
    "num": "05",
    "title": "Install Anfrage handling",
    "body": "Templates, triage and escalation so inquiries get a credible German reply fast."
  },
  {
    "num": "06",
    "title": "Test paid visibility",
    "body": "Premium placement only where organic Anfragen prove the category, then review by country."
  }
];

const fitRows = [
  {
    "goal": "First move into German-speaking markets",
    "fit": "A credible German profile before agents or a subsidiary."
  },
  {
    "goal": "English listings drawing silence",
    "fit": "Terminology and copy rebuilt in buyers’ own language."
  },
  {
    "goal": "Niche industrial product, few buyers",
    "fit": "Narrow keywords and datasheet depth over broad reach."
  },
  {
    "goal": "A Visable proposal to evaluate",
    "fit": "Independent reading of package, keywords and contract."
  },
  {
    "goal": "Fairs that produce no follow-up",
    "fit": "wlw presence ready when fair visitors search you later."
  },
  {
    "goal": "Austria or Switzerland specifically",
    "fit": "Regional wording, delivery and service made explicit."
  },
  {
    "goal": "Service coverage to sell",
    "fit": "Dienstleistungen described with scope, area and response."
  },
  {
    "goal": "Europages as the next step",
    "fit": "One dataset extended across Visable’s European directory."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-globe",
    "title": "German Done Properly",
    "body": "Terminology and tone checked as commercial German, not translation output."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "DACH, Not Just Germany",
    "body": "Austria and Switzerland treated as markets, not afterthoughts."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Paperwork Respect",
    "body": "DIN, EN, CE and datasheets put where procurement files them."
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "title": "No Order Theatre",
    "body": "wlw brings Anfragen; your Angebot and reliability win work."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Package Scepticism",
    "body": "We question contract length and keyword lists before you sign."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Fair-Aware Timing",
    "body": "Visibility planned around the Messe calendar."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Quality Over Counts",
    "body": "Anfragen scored by fit and country."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Your Profile Stays Yours",
    "body": "Logins, documents and inquiry history remain your property."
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
    "name": "Bavaria Precision Parts",
    "sub": "Illustrative example — precision parts into Bavaria",
    "img": "/images/mic-case-nordray.webp",
    "alt": "Illustrative German profile rebuild",
    "gallery": "Illustrative scenario",
    "challenge": "An English profile with broad keywords drew visits and almost no Anfragen from German buyers.",
    "services": "Terminology, categories and datasheets.",
    "strategy": "Rebuild in German around specific components, standards and delivery area.",
    "result": "Illustrative outcome: fewer, far better-matched inquiries.",
    "metrics": [
      {
        "value": "German",
        "label": "Search terms"
      },
      {
        "value": "Better",
        "label": "Anfrage fit"
      },
      {
        "value": "Clearer",
        "label": "DACH coverage"
      }
    ]
  },
  {
    "name": "Nordic Timber Systems",
    "sub": "Illustrative example — timber systems, AT and CH",
    "img": "/images/mic-case-weiland.webp",
    "alt": "Illustrative regional expansion",
    "gallery": "Illustrative scenario",
    "challenge": "A supplier visible in Germany was effectively absent for Austrian and Swiss searches.",
    "services": "Regional wording and service areas.",
    "strategy": "Separate regional checks, delivery evidence and named contacts.",
    "result": "Illustrative outcome: inquiries spread across all three countries.",
    "metrics": [
      {
        "value": "DE AT CH",
        "label": "Coverage"
      },
      {
        "value": "Named",
        "label": "Contacts"
      },
      {
        "value": "Steadier",
        "label": "Pipeline"
      }
    ]
  },
  {
    "name": "Rhein Industrial Services",
    "sub": "Illustrative example — industrial services on the Rhine",
    "img": "/images/mic-case-kaisen.webp",
    "alt": "Illustrative Anfrage system",
    "gallery": "Illustrative scenario",
    "challenge": "Urgent service Anfragen waited in a general inbox until local rivals had responded.",
    "services": "Triage and German templates.",
    "strategy": "Same-day first reply, scope questions asked once, escalation for stoppages.",
    "result": "Illustrative outcome: more inquiries reaching a priced Angebot.",
    "metrics": [
      {
        "value": "Same day",
        "label": "First reply"
      },
      {
        "value": "Higher",
        "label": "Angebot rate"
      },
      {
        "value": "Logged",
        "label": "Loss reasons"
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
    <div className="wlw-card-head">
      <span className="wlw-tile wlw-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="wlw-list-card">
      <div className="wlw-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function WlwB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero wlw-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">wlw B2B Agency</Pill>
              <h1>wlw Agency for Suppliers Selling into Germany, Austria and Switzerland</h1>
              <p className="lead">wlw, short for wer liefert was and run by Visable, is where purchasing teams in Germany, Austria and Switzerland search for manufacturers, wholesalers and industrial services. There is no basket and no wlw payment step. An Einkäufer compares company profiles, products, standards and delivery areas, then sends an Anfrage to the firms that look dependable. We build the German presence that earns that inquiry — and the reply system that turns it into an Angebot.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row wlw-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your wlw audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="wlw-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-acquisition.webp"
                  alt="A Mittelstand production hall supplying German-speaking industry"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="wlw-hero-stats">
                {heroStats.map((s) => (
                  <div className="wlw-hero-stat" key={s.label}>
                    <span className="wlw-hero-stat-icon">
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
      <section className="section wlw-page">
        <div className="container">
          <div className="wlw-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Where wlw profiles lose German buyers</h2>
            <p className="lead">German procurement is unforgiving about language, paperwork and anonymity. These are the twelve ways foreign and domestic suppliers alike talk themselves out of a shortlist.</p>
          </div>
          <div className="wlw-prob-grid">
            {problems.map((pr) => (
              <article className="wlw-prob-card" key={pr.title}>
                <span className="wlw-tile wlw-tile-orange wlw-tile-lg">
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
      <section className="section section-soft wlw-page">
        <div className="container">
          <div className="wlw-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our wlw work, in German from the start</h2>
            <p className="lead">Eight services built around one fact: on wlw, terminology is targeting. Get the German right and the rest has something to work with.</p>
          </div>
          <div className="wlw-services-grid">
            {services.map((sv) => (
              <article className="wlw-service-card" key={sv.num}>
                <p className="wlw-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="wlw-closing">Selling beyond DACH as well? See <Link href="/alibaba-b2b-agency/">Alibaba</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft wlw-page">
        <div className="container">
          <div className="wlw-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Keeping the Firmendaten honest</h2>
            <p className="lead">Profiles decay — contacts leave, certificates lapse, delivery areas change. This is the weekly housekeeping that stops it.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="wlw-closing">Run with the same discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, in German.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section wlw-page">
        <div className="container">
          <div className="wlw-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Produkte, datasheets and DIN evidence</h2>
            <p className="lead">Buyers file datasheets and declarations before they ever write to you. Product data here is sales material, not admin.</p>
          </div>
          <div className="wlw-ops-grid">
            {catalogCards.map((c) => (
              <article className="wlw-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wlw-closing">Most silent wlw profiles we read lack datasheets and a delivery area. Both fixes are free.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft wlw-page">
        <div className="container">
          <div className="wlw-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>The compound nouns Einkäufer type</h2>
            <p className="lead">wlw search runs on German product vocabulary, categories and profile completeness. English keywords are simply not in the race.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="wlw-closing">Directory vocabulary differs from Google vocabulary; our web method is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  wlw-page">
        <div className="container">
          <div className="wlw-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>wlw seller fees and Visable packages, examined</h2>
            <p className="lead">Visable generally quotes visibility packages rather than posting a universal price, so the skill is judging a proposal, not reading a rate card.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="wlw-closing">How we interrogate any paid package is explained on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft wlw-page">
        <div className="container">
          <div className="wlw-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Imagery and documents DACH procurement trusts</h2>
            <p className="lead">Plant, products, certificates and people — in that order of credibility for a DACH buyer who has never visited you.</p>
          </div>
          <div className="wlw-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="wlw-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="wlw-bullets-card">
            <div className="wlw-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="wlw-closing">German datasheets and plant photography sit within our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> work.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section wlw-page wlw-navy">
        <div className="container">
          <div className="wlw-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From Anfrage to Angebot</h2>
            <p className="lead">An Anfrage is an introduction with a short shelf life. Language, evidence and speed decide whether it becomes an order.</p>
          </div>
          <div className="wlw-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="wlw-journey-item">
                <h4 className="wlw-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right wlw-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wlw-conv-grid">
            {conversionCards.map((c) => (
              <article className="wlw-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list wlw-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="wlw-closing wlw-closing-navy">More Anfragen in the wrong language helps nobody. Fit and reply speed are the levers.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  wlw-page">
        <div className="container">
          <div className="wlw-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Certificates, contacts and other quiet risks</h2>
            <p className="lead">Small staleness reads as big risk in German procurement. We watch the details buyers use to eliminate suppliers.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section wlw-page">
        <div className="container">
          <div className="wlw-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Hannover, sector fairs and the Messe year</h2>
            <p className="lead">Search behaviour in DACH follows fairs and holidays. A profile prepared for Messe season outperforms one maintained evenly.</p>
          </div>
          <div className="wlw-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="wlw-timeline-item">
                <h4 className="wlw-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right wlw-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wlw-ops-grid">
            {campaignCards.map((c) => (
              <article className="wlw-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wlw-closing">Fair-season visibility is prepared months ahead, not bought during Hannover week.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft wlw-page">
        <div className="container">
          <div className="wlw-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>How to sell on wlw without a German office</h2>
            <p className="lead">Six steps from invisible English listing to a German profile producing Anfragen you can quote, with paid packages tested last.</p>
          </div>
          <div className="wlw-steps-grid">
            {steps.map((st) => (
              <article className="wlw-step-card" key={st.num}>
                <p className="wlw-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="wlw-closing">Premium placement on an English profile is money spent showing buyers the wrong thing.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section wlw-page">
        <div className="container">
          <div className="wlw-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Match the wlw work to your DACH aim</h2>
            <p className="lead">Entering DACH, fixing silence or judging a Visable contract are different jobs. Pick yours.</p>
          </div>
          <div className="wlw-compare-head">
            <h4>Your DACH aim</h4>
            <h4>What we set up on wlw</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`wlw-compare-row${i % 2 === 1 ? " wlw-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft wlw-page">
        <div className="container">
          <div className="wlw-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why suppliers use us for wer liefert was</h2>
            <p className="lead">Eight reasons rooted in language and paperwork rather than promises. Challenge any of them on a call.</p>
          </div>
          <div className="wlw-why-grid">
            {whyUs.map((w) => (
              <article className="wlw-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section wlw-page">
        <div className="container">
          <div className="wlw-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative wlw scenarios</h2>
            <p className="lead">Illustrative scenarios drawn from common wlw situations, clearly labelled — not named client results or invented statistics.</p>
          </div>
          <div className="wlw-case-grid">
            {cases.map((c) => (
              <article className="wlw-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="wlw-case-sub">{c.sub}</p>
                <Image className="wlw-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="wlw-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="wlw-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="wlw-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="wlw-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="wlw-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="wlw-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="wlw-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row wlw-case-btns">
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
      <section className="section wlw-page">
        <div className="container">
          <div className="wlw-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>wlw questions from exporters</h2>
            <p className="lead">Eligibility, fees, German copy and Europages, answered plainly. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section wlw-page final-cta-blue wlw-cta">
        <div className="container">
          <h2>Find out how German buyers see you on wlw</h2>
          <p className="lead">Book a wlw audit and we will read your presence as a German Einkäufer would, then tell you the two changes that matter first.</p>
          <div className="btn-row wlw-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your wlw audit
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
