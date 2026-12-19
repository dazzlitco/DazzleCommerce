import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Kompass B2B Agency | Global Directory Profile & Booster",
  description: "Make your Kompass company profile findable across country sites: classification, keywords and Booster judged on inquiries. Request a profile audit.",
  alternates: { canonical: "https://dazzlecommerce.com/kompass-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/kompass-b2b-agency/",
    siteName: "Dazzle Commerce",
    title: "Kompass B2B Agency | Global Directory Profile & Booster",
    description: "Make your Kompass company profile findable across country sites: classification, keywords and Booster judged on inquiries. Request a profile audit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kompass B2B Agency | Global Directory Profile & Booster",
    description: "Make your Kompass company profile findable across country sites: classification, keywords and Booster judged on inquiries. Request a profile audit.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do I sell on Kompass if it is a directory?",
    "a": "You do not transact there. A complete Kompass company profile, correctly classified products and services, and keywords in the languages of your target countries put you in front of buyers researching suppliers; they then email, call or send an inquiry, and the deal happens off-platform."
  },
  {
    "q": "What are Kompass seller fees and Booster costs?",
    "a": "Basic company data may already exist in the database, while profile enhancement and visibility products such as Booster are generally sold by quotation or package depending on country and scope. Ask which country sites, keywords and reporting are included before comparing any price."
  },
  {
    "q": "Who is eligible for a Kompass company profile?",
    "a": "Registered B2B companies — manufacturers, distributors, wholesalers and service firms — with verifiable identity, address and activity. Pure consumer sellers and firms that cannot document who they are gain little from a database buyers use for verification."
  },
  {
    "q": "Why does Kompass classification matter so much?",
    "a": "Kompass organises companies by detailed product and service classifications alongside keywords. If your real lines sit under vague or legacy headings, buyers filtering precisely will never meet you, however polished the description."
  },
  {
    "q": "What company data do buyers check on Kompass?",
    "a": "Legal identity, address, executives or contacts, activity, size indicators, export areas and identifiers such as a DUNS number where available. Inconsistencies between Kompass, your website and registries quietly cost trust."
  },
  {
    "q": "Do I need separate Kompass profiles per country?",
    "a": "Not separate companies, but country sites and languages matter. We prioritise the markets you can actually supply, localise keywords and descriptions there, and avoid paying for global visibility you cannot service."
  },
  {
    "q": "Can Kompass guarantee export leads?",
    "a": "No. Directory inquiry quality varies widely by sector and country, and some contacts will be researchers or competitors. We score what arrives and tell you when a market is not paying."
  },
  {
    "q": "How is Kompass different from Alibaba or wlw?",
    "a": "Kompass is verification-led and global; Alibaba is product-and-price led, wlw is German-speaking supplier search. Many exporters use Kompass as the credibility layer beneath more transactional channels."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-globe",
    "value": "Global",
    "label": "Country directories"
  },
  {
    "icon": "fa-solid fa-sitemap",
    "value": "Classified",
    "label": "Products and services"
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "value": "Company",
    "label": "Data buyers check"
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "value": "Inquiries",
    "label": "No checkout"
  }
];

const heroChecks = [
  "Kompass is a company database with country sites, not a marketplace till: buyers verify who you are, then contact you directly",
  "Classification and keywords do the heavy lifting — a firm filed under the wrong headings is invisible in every country at once",
  "Booster and other paid visibility assessed against inquiries and target markets, not directory page views"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "A database entry you never wrote",
    "body": "Kompass holds legacy company data — old address, departed executives, activities you dropped years ago."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Filed under the wrong headings",
    "body": "Classification chosen from a registration form, not from what buyers search today."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Keywords in one language only",
    "body": "English terms on country sites where buyers search in Spanish, French or German."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Identity that does not match",
    "body": "Name, address or identifiers differing from your website and official registry."
  },
  {
    "icon": "fa-solid fa-envelope",
    "title": "No export areas",
    "body": "Buyers cannot tell which countries you supply, so they assume you do not supply theirs."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Products listed as a paragraph",
    "body": "Lines buried in description text instead of classified products and services."
  },
  {
    "icon": "fa-solid fa-certificate",
    "title": "Size and capability blank",
    "body": "Employees, facilities and certifications missing where buyers screen for substance."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Contacts nobody monitors",
    "body": "Inquiries routed to a former employee or a generic mailbox nobody opens."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Booster bought globally",
    "body": "Paid visibility in countries you cannot ship to, flattering views and nothing else."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Duplicate or split entries",
    "body": "Subsidiaries and old names scattering your presence across the database."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No proof attached",
    "body": "Certificates, brands and references absent from a profile buyers use to verify."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Never revisited",
    "body": "A profile built once, then left while ranges, markets and people change."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Kompass Profile Correction",
    "body": "Company data, executives, address and activity brought back to the truth.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Classification and Product Listings",
    "body": "Products and services filed under the headings buyers filter by."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Multilingual Keyword Work",
    "body": "Search terms per target country, in the language of that country site.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Inquiry Routing",
    "body": "Contacts, triage and response templates so directory leads reach sales."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Booster and Package Advice",
    "body": "Visibility proposals judged by country, keyword and inquiry potential.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Credibility Assets",
    "body": "Certificates, facility imagery and company documents buyers can verify.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Verification-Stage Conversion",
    "body": "The evidence and consistency that get you past a buyer’s first check.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Country-by-Country Reporting",
    "body": "Inquiries and quality by market, with weak countries named plainly.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Data Forensics",
    "items": [
      "Existing Kompass entries and duplicates found",
      "Registry, website and directory data compared",
      "Classifications audited against real lines"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Company Identity",
    "items": [
      "Legal name, address and identifiers aligned",
      "Executives and contacts who still work there",
      "Size, facilities and certifications stated",
      "Export areas you can genuinely serve"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Classified Offer",
    "items": [
      "Products and services under precise headings",
      "Brands represented, where relevant",
      "Keywords per country and language",
      "Legacy activities removed, not hidden"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Governance",
    "items": [
      "One owner for directory data",
      "Changes pushed when people or lines move",
      "Country priorities reviewed twice a year",
      "Duplicates merged or suppressed where possible"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Company data and contacts kept accurate",
    "New lines classified as they launch",
    "Country-site presence checked"
  ],
  [
    "Inquiries routed to named sales owners",
    "Researchers separated from real buyers",
    "Replies in the buyer’s language where we can"
  ],
  [
    "Monthly market note, no vanity metrics",
    "Booster deliverables verified",
    "Corrections queued by buyer impact"
  ]
];

const organicLists: string[][] = [
  [
    "Classification headings chosen precisely",
    "Keywords researched per language",
    "Synonyms buyers use in each market"
  ],
  [
    "Country sites prioritised by supply ability",
    "Export areas and sectors explicit",
    "Profile completeness as a ranking input"
  ],
  [
    "Certificates and brands as trust signals",
    "Fresh products ahead of sector events",
    "Rival entries re-checked periodically"
  ]
];

const paidLists: string[][] = [
  [
    "Booster scope read country by country",
    "Keywords in the proposal challenged",
    "Free data corrected before paid reach"
  ],
  [
    "Priority markets tested before global spend",
    "Package length and renewal terms questioned",
    "Reporting requirements agreed up front"
  ],
  [
    "Cost per qualified inquiry by country",
    "Markets cut when leads stay poor",
    "Budget moved to channels that convert"
  ]
];

const healthLists: string[][] = [
  [
    "Executive and contact changes",
    "Certificate expiry and address moves",
    "Duplicate entries reappearing"
  ],
  [
    "Inquiry source and quality by country",
    "Response time to directory leads",
    "Competitor and researcher contacts filtered"
  ],
  [
    "Registry changes mirrored promptly",
    "Sector event calendars per market",
    "Exceptions reported, not buried"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/b2b-hero.webp",
    "alt": "A team verifying international company records",
    "title": "Company identity"
  },
  {
    "img": "/images/b2b-acquisition.webp",
    "alt": "Products catalogued for export markets",
    "title": "Classified products"
  },
  {
    "img": "/images/b2b-conversion.webp",
    "alt": "Certificates and registration documents",
    "title": "Documents"
  },
  {
    "img": "/images/b2b-insight-demand.webp",
    "alt": "Quality checks before export shipment",
    "title": "Quality evidence"
  },
  {
    "img": "/images/mic-tile-custom.webp",
    "alt": "Colleagues planning target export countries",
    "title": "Market selection"
  },
  {
    "img": "/images/mic-tile-drawings.webp",
    "alt": "Charts of demand by country",
    "title": "Country demand"
  },
  {
    "img": "/images/b2b-insight-capability.webp",
    "alt": "Freight prepared for several destinations",
    "title": "Export logistics"
  },
  {
    "img": "/images/b2b-insight-growth.webp",
    "alt": "A corporate film introducing a facility",
    "title": "Company film"
  }
];

const creativeLists: string[][] = [
  [
    "Facility and team photography that looks real",
    "Certificates and registrations, legible",
    "Product imagery per classified line",
    "Company presentation in priority languages"
  ],
  [
    "Brand and reference sheets",
    "Country-specific capability summaries",
    "Short corporate video with subtitles",
    "Documents buyers can forward to compliance"
  ]
];

const journeyLabels = [
  "Buyer researches",
  "Company verified",
  "Inquiry sent",
  "Negotiation off-platform"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Consistency",
    "items": [
      "Directory, registry and website agree",
      "Identifiers and address exact",
      "People named still work there"
    ]
  },
  {
    "title": "Substance",
    "items": [
      "Facilities, size and certifications shown",
      "Export areas with evidence",
      "Brands and references stated"
    ]
  },
  {
    "title": "Reachability",
    "items": [
      "Monitored contacts per market",
      "Replies in the buyer’s language",
      "Clear next step in every answer"
    ]
  },
  {
    "title": "Patience",
    "items": [
      "Long research cycles respected",
      "Follow-up without pestering",
      "Credibility that survives compliance checks"
    ]
  }
];

const campaignTimeline = [
  "Data corrected",
  "Classified",
  "Countries chosen",
  "Booster test",
  "Sector events",
  "Market review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Market Calendar",
    "items": [
      "Sector fairs in priority countries",
      "Budget cycles that drive supplier reviews",
      "Holiday patterns per region"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Country Focus",
    "items": [
      "Visibility concentrated where you deliver",
      "Localised keywords before events",
      "New markets entered one at a time"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Credibility Pushes",
    "items": [
      "Certificates and references refreshed",
      "Company news where the profile allows",
      "Agents and partners aligned"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Review",
    "items": [
      "Qualified inquiries by country",
      "Booster return, honestly stated",
      "Countries kept, cut or added"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Find every entry",
    "body": "We locate your Kompass records, duplicates and country presence, and compare them with official data."
  },
  {
    "num": "02",
    "title": "Correct the company",
    "body": "Identity, people, activity and export areas fixed before anyone pays for visibility."
  },
  {
    "num": "03",
    "title": "Classify the offer",
    "body": "Products and services placed under precise headings, with keywords per priority language."
  },
  {
    "num": "04",
    "title": "Choose countries",
    "body": "Markets you can supply get attention; the rest are deliberately left quiet."
  },
  {
    "num": "05",
    "title": "Wire up inquiries",
    "body": "Monitored contacts, triage and templates so research-stage leads are handled well."
  },
  {
    "num": "06",
    "title": "Test Booster carefully",
    "body": "Paid visibility in proven markets only, reviewed on qualified inquiries."
  }
];

const fitRows = [
  {
    "goal": "Buyers find outdated company data",
    "fit": "Profile correction and duplicate clean-up across Kompass."
  },
  {
    "goal": "Invisible under your real products",
    "fit": "Classification and keyword rebuild, per language."
  },
  {
    "goal": "Entering two or three export markets",
    "fit": "Country-focused presence instead of global scatter."
  },
  {
    "goal": "A Booster proposal on your desk",
    "fit": "Independent judgement on scope, countries and terms."
  },
  {
    "goal": "Compliance checks stalling deals",
    "fit": "Consistent identity, documents and identifiers."
  },
  {
    "goal": "Distributors researching you first",
    "fit": "Credibility layer that supports agent recruitment."
  },
  {
    "goal": "Subsidiaries muddling the picture",
    "fit": "Entries organised so buyers reach the right entity."
  },
  {
    "goal": "Directory leads going nowhere",
    "fit": "Routing, scoring and honest market reporting."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-globe",
    "title": "Data Before Decoration",
    "body": "We fix the record buyers verify, then worry about presentation."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Classification Obsession",
    "body": "Headings and keywords are the targeting on Kompass."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Country Discipline",
    "body": "Visibility only where you can deliver and reply."
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Multilingual Realism",
    "body": "Priority languages done well, not forty done badly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "No Lead Guarantees",
    "body": "Directory quality varies; we score it and say so."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Proposal Scrutiny",
    "body": "Booster scope questioned line by line."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Consistency Checks",
    "body": "Registry, website and directory kept in agreement."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Your Data, Your Control",
    "body": "Profile ownership and inquiry history stay with you."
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
    "name": "Atlas Industrial Group",
    "sub": "Illustrative example — industrial group, several entities",
    "img": "/images/mic-case-weiland.webp",
    "alt": "Illustrative duplicate clean-up",
    "gallery": "Illustrative scenario",
    "challenge": "Old names and subsidiaries scattered across Kompass, with buyers reaching a closed office.",
    "services": "Data forensics and profile correction.",
    "strategy": "Entries organised, contacts fixed, classifications aligned to current lines.",
    "result": "Illustrative outcome: inquiries landing with the right entity first time.",
    "metrics": [
      {
        "value": "One",
        "label": "Clear identity"
      },
      {
        "value": "Current",
        "label": "Contacts"
      },
      {
        "value": "Fewer",
        "label": "Dead ends"
      }
    ]
  },
  {
    "name": "Helvetia Components",
    "sub": "Illustrative example — components maker entering Iberia",
    "img": "/images/mic-case-kaisen.webp",
    "alt": "Illustrative country focus",
    "gallery": "Illustrative scenario",
    "challenge": "Global English visibility, near-zero presence in the two markets the firm could actually serve.",
    "services": "Localised keywords and country priorities.",
    "strategy": "Spanish and Portuguese terms, export areas and certificates published.",
    "result": "Illustrative outcome: fewer countries, more relevant research-stage inquiries.",
    "metrics": [
      {
        "value": "Focused",
        "label": "Markets"
      },
      {
        "value": "Local",
        "label": "Keywords"
      },
      {
        "value": "Better",
        "label": "Lead fit"
      }
    ]
  },
  {
    "name": "Iberia Food Machinery",
    "sub": "Illustrative example — food machinery exporter",
    "img": "/images/mic-case-nordray.webp",
    "alt": "Illustrative Booster test",
    "gallery": "Illustrative scenario",
    "challenge": "A broad paid package produced views from countries with no delivery route.",
    "services": "Package review and inquiry scoring.",
    "strategy": "Spend narrowed to serviceable markets, leads scored monthly.",
    "result": "Illustrative outcome: a smaller bill and a pipeline sales would open.",
    "metrics": [
      {
        "value": "Narrower",
        "label": "Spend"
      },
      {
        "value": "Scored",
        "label": "Inquiries"
      },
      {
        "value": "Honest",
        "label": "Reporting"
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
    <div className="kmp-card-head">
      <span className="kmp-tile kmp-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="kmp-list-card">
      <div className="kmp-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function KompassB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero kmp-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Kompass B2B Agency</Pill>
              <h1>Kompass Agency for Companies Buyers Verify Before They Call</h1>
              <p className="lead">Kompass is a global company database with country directories, used by buyers, distributors and compliance teams to find and verify B2B suppliers. Nothing is bought on the platform. A researcher filters by classification and country, checks your identity, size, certifications and export areas, and only then makes contact. We make that record accurate, findable in the right languages and worth trusting — then judge any paid Booster on inquiries, not views.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row kmp-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Kompass audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="kmp-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-conversion.webp"
                  alt="An export team checking company data across international markets"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="kmp-hero-stats">
                {heroStats.map((s) => (
                  <div className="kmp-hero-stat" key={s.label}>
                    <span className="kmp-hero-stat-icon">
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
      <section className="section kmp-page">
        <div className="container">
          <div className="kmp-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>The Kompass record buyers find before you do</h2>
            <p className="lead">Most Kompass problems predate your marketing: legacy data, wrong headings and contacts who left. Twelve common versions, each quietly costing shortlist places.</p>
          </div>
          <div className="kmp-prob-grid">
            {problems.map((pr) => (
              <article className="kmp-prob-card" key={pr.title}>
                <span className="kmp-tile kmp-tile-orange kmp-tile-lg">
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
      <section className="section section-soft kmp-page">
        <div className="container">
          <div className="kmp-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Correcting, classifying and localising your profile</h2>
            <p className="lead">Eight services in data order. Identity and classification first, because paid visibility on a wrong record simply broadcasts the error.</p>
          </div>
          <div className="kmp-services-grid">
            {services.map((sv) => (
              <article className="kmp-service-card" key={sv.num}>
                <p className="kmp-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="kmp-closing">Pairing credibility with product-led channels? See <Link href="/alibaba-b2b-agency/">Alibaba</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft kmp-page">
        <div className="container">
          <div className="kmp-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Directory housekeeping across country sites</h2>
            <p className="lead">People move, lines change, duplicates reappear. A directory profile needs an owner and a rhythm, which this provides.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="kmp-closing">The same maintenance discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to company data.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section kmp-page">
        <div className="container">
          <div className="kmp-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Classification: where Kompass visibility is won</h2>
            <p className="lead">Kompass buyers filter precisely. This work files your products and services where those filters can actually find them.</p>
          </div>
          <div className="kmp-ops-grid">
            {catalogCards.map((c) => (
              <article className="kmp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kmp-closing">Correcting classification and export areas is usually free and frequently the whole problem.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft kmp-page">
        <div className="container">
          <div className="kmp-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Keywords in the language of each market</h2>
            <p className="lead">Country sites mean country languages. Keywords researched per market beat one English list pasted everywhere.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="kmp-closing">Database search is not web search; our Google-side method is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  kmp-page">
        <div className="container">
          <div className="kmp-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Kompass seller fees and Booster, without the sales gloss</h2>
            <p className="lead">Enhancement and Booster-style visibility are generally packaged and quoted, so scope — countries, keywords, reporting — is where value hides or leaks.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="kmp-closing">Our approach to any paid visibility is set out on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft kmp-page">
        <div className="container">
          <div className="kmp-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Evidence a compliance-minded buyer can file</h2>
            <p className="lead">Real facilities, real certificates, real people. On a verification platform, stock-photo polish can work against you.</p>
          </div>
          <div className="kmp-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="kmp-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="kmp-bullets-card">
            <div className="kmp-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="kmp-closing">Company documents and facility imagery come from our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> team.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section kmp-page kmp-navy">
        <div className="container">
          <div className="kmp-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Passing the verification check</h2>
            <p className="lead">The sale happens later and elsewhere. Kompass decides whether you survive the first check, and consistency is the currency.</p>
          </div>
          <div className="kmp-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="kmp-journey-item">
                <h4 className="kmp-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right kmp-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kmp-conv-grid">
            {conversionCards.map((c) => (
              <article className="kmp-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list kmp-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="kmp-closing kmp-closing-navy">A thousand directory views from countries you cannot ship to are worth less than one verified inquiry.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  kmp-page">
        <div className="container">
          <div className="kmp-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Duplicates, departures and data drift</h2>
            <p className="lead">Data drift is slow and invisible until a buyer emails a former employee. We watch for it on a schedule.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section kmp-page">
        <div className="container">
          <div className="kmp-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Fairs and budget cycles, country by country</h2>
            <p className="lead">Supplier reviews cluster around fairs and budget cycles that differ by country. Presence planned per market beats global noise.</p>
          </div>
          <div className="kmp-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="kmp-timeline-item">
                <h4 className="kmp-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right kmp-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kmp-ops-grid">
            {campaignCards.map((c) => (
              <article className="kmp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kmp-closing">Country focus is prepared before sector events, not improvised during them.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft kmp-page">
        <div className="container">
          <div className="kmp-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>How to sell on Kompass when nothing is sold there</h2>
            <p className="lead">Six steps from inherited database entry to a classified, localised profile with inquiries routed to sales.</p>
          </div>
          <div className="kmp-steps-grid">
            {steps.map((st) => (
              <article className="kmp-step-card" key={st.num}>
                <p className="kmp-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="kmp-closing">Never pay to amplify a record you have not read. Correction first, Booster second.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section kmp-page">
        <div className="container">
          <div className="kmp-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Start from the visibility gap you have</h2>
            <p className="lead">Outdated data, wrong headings and unserviceable global spend need different fixes. Find your row.</p>
          </div>
          <div className="kmp-compare-head">
            <h4>The visibility gap</h4>
            <h4>The Kompass fix</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`kmp-compare-row${i % 2 === 1 ? " kmp-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft kmp-page">
        <div className="container">
          <div className="kmp-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why exporters trust us with company data</h2>
            <p className="lead">Eight reasons about accuracy and restraint. If you want guaranteed leads, we are the wrong agency and will say so.</p>
          </div>
          <div className="kmp-why-grid">
            {whyUs.map((w) => (
              <article className="kmp-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section kmp-page">
        <div className="container">
          <div className="kmp-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative Kompass scenarios</h2>
            <p className="lead">Illustrative scenarios based on typical Kompass situations, labelled as such — not client case studies with invented numbers.</p>
          </div>
          <div className="kmp-case-grid">
            {cases.map((c) => (
              <article className="kmp-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="kmp-case-sub">{c.sub}</p>
                <Image className="kmp-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="kmp-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="kmp-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="kmp-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="kmp-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="kmp-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="kmp-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="kmp-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row kmp-case-btns">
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
      <section className="section kmp-page">
        <div className="container">
          <div className="kmp-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Kompass questions, answered</h2>
            <p className="lead">Eligibility, fees, classification and DUNS-style identifiers. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section kmp-page final-cta-blue kmp-cta">
        <div className="container">
          <h2>See your company as Kompass shows it</h2>
          <p className="lead">Book a Kompass audit. We will pull your entries, check classification and countries, and show you exactly what a buyer sees.</p>
          <div className="btn-row kmp-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Kompass audit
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
