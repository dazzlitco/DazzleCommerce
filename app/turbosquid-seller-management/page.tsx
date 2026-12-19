import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "TurboSquid Seller Management | Professional 3D Models",
  description: "TurboSquid seller management: CheckMate and quality certification, royalties and exclusivity in general, enterprise buyers, IP, formats and search.",
  alternates: { canonical: "https://dazzlecommerce.com/turbosquid-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/turbosquid-seller-management/",
    siteName: "Dazzle Commerce",
    title: "TurboSquid Seller Management | Professional 3D Models",
    description: "TurboSquid seller management: CheckMate and quality certification, royalties and exclusivity in general, enterprise buyers, IP, formats and search.",
  },
  twitter: {
    card: "summary_large_image",
    title: "TurboSquid Seller Management | Professional 3D Models",
    description: "TurboSquid seller management: CheckMate and quality certification, royalties and exclusivity in general, enterprise buyers, IP, formats and search.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is CheckMate, and is it worth it?",
    "a": "TurboSquid's quality certification programme, checking models against published standards for geometry, materials, organisation and presentation. For professional buyers it reduces risk, which can support firmer prices — if your categories and labour maths justify the preparation."
  },
  {
    "q": "Can you guarantee certification or sales?",
    "a": "No. TurboSquid decides certification and buyers decide purchases. We prepare models to the standard, fix findings properly and price against the professional comparison set."
  },
  {
    "q": "How do royalties and exclusivity work?",
    "a": "In general terms, royalty depends on the programme and exclusivity choices under current terms, with exclusive catalogues treated differently from non-exclusive ones. We model both routes over years, including the channels exclusivity closes, before you sign anything."
  },
  {
    "q": "Who actually buys here?",
    "a": "Professional and enterprise teams — advertising, film, architecture, product and industrial — who value certified quality, clean licences and models that enter a pipeline without cleanup. That is a different sale from a hobby download."
  },
  {
    "q": "What IP risks matter most?",
    "a": "Trademarks, vehicle and product trade dress, likenesses, and editorial content mislabelled as commercial. Enterprise buyers and Shutterstock's standards make this unforgiving; we audit before upload."
  },
  {
    "q": "Why are prices firmer than other libraries?",
    "a": "Because the buyer is purchasing reduced risk and saved studio time, not just geometry. But firm prices require proof: certification, formats, scale, named parts and evidence."
  },
  {
    "q": "Which formats should we deliver?",
    "a": "The ones your buyers' pipelines use, tested — not every export a button can produce. A broken format in a certified model damages trust faster than a missing one."
  },
  {
    "q": "Should we be on CGTrader too?",
    "a": "Depends on exclusivity, category and price architecture. Many artists run different catalogues or tiers per channel; we decide from current terms and net per model, not habit."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-layer-group",
    "value": "Professional",
    "label": "Enterprise and studio buyers"
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "value": "Certified",
    "label": "CheckMate quality bar"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "Licensed",
    "label": "Rights buyers can defend"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Deliberate",
    "label": "Exclusivity is a decision"
  }
];

const heroChecks = [
  "CheckMate and quality certification prepared for as an engineering standard — TurboSquid decides certification, and we never promise it",
  "Royalty and exclusivity options modelled in general from current terms before you commit a catalogue to either",
  "IP, trademarks and likenesses audited for enterprise scrutiny, because studio buyers ask questions hobbyists never do"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Certification attempted by hope",
    "body": "Models submitted to CheckMate without reading the standard."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Exclusivity signed unread",
    "body": "Channels closed for years in exchange for unmodelled royalties."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Trademarked hero models",
    "body": "Branded vehicles and products carrying the catalogue's risk."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Editorial sold as commercial",
    "body": "Licence labels that enterprise legal teams will not accept."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Scale and pivots wrong",
    "body": "Models that cost a studio a cleanup day on arrival."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Parts named by accident",
    "body": "Hierarchies only the author could navigate."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Formats exported, never opened",
    "body": "Broken materials discovered by the buyer, on deadline."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Renders without evidence",
    "body": "No wireframes, UVs or clay renders for a professional price."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Pricing from hobby libraries",
    "body": "Enterprise value given away, or hobby work priced as certified."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Search terms studios never use",
    "body": "Titles missing industry, format and use."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Old catalogue, old standards",
    "body": "Early models quietly defining the studio's reputation."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Enquiries answered slowly",
    "body": "Enterprise deadlines met with hobby response times."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "TurboSquid Seller & Certification Management",
    "body": "Account, submissions, CheckMate preparation and quality fixes.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Model Engineering & Formats",
    "body": "Scale, pivots, named parts, UVs, materials and tested pipeline formats."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "TurboSquid Search & Discovery",
    "body": "Titles and metadata in the language of studios and industries.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Royalty, Exclusivity & Pricing",
    "body": "Programme choices modelled over years against channels opened and closed.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Catalogue & Category Planning",
    "body": "Professional categories where certification and price actually pay."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Renders & Technical Evidence",
    "body": "Clay, wireframe, UV and turntable proof beside the hero image.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Enterprise Buyer Conversion",
    "body": "Licence clarity, specs and response times that survive procurement.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Net per model and routing between TurboSquid, CGTrader, Fab and direct.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Demand and comparison sets for vehicles, architecture, industrial, medical, product, character and environment models",
      "Current review, licence and programme terms, read in full",
      "What advertising, film, architecture, product and enterprise production teams complain about in rival reviews"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Catalogue Content",
    "items": [
      "Technical specs a buyer can verify: real-world scale, clean topology, named parts, working pivots, UVs, materials and formats that open as certified",
      "Known limits stated before purchase, not discovered after",
      "Version, format and dependency information kept current",
      "Licence scope explained in plain language"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Flagship, supporting and long-tail work separated",
      "Sets and series buyers can complete",
      "Retired or risky items removed, not left to define you",
      "One source of truth for files, versions and rights"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Refunds, tickets and reviews traced to causes",
      "Evidence and documentation rebuilt where buyers stall",
      "Prices tested against the real comparison set",
      "Updates shipped on a cadence buyers can see"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "TurboSquid's quality review and CheckMate certification prepared for, findings fixed at the root",
    "Format and pipeline questions, certification fixes and enterprise enquiries handled to a response standard",
    "Files, versions and rights records kept in one place"
  ],
  [
    "Delivery checked: files that enter a studio pipeline without a cleanup day",
    "Enquiries qualified before they consume a week",
    "Reviews read as product research, not insults"
  ],
  [
    "Proceeds reconciled against fees, refunds and labour",
    "Reporting on net per item and support load",
    "Exceptions — IP, breakage, disputes — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Titles built around object, industry, format, certification, poly count and production use",
    "Categories and tags accurate, never stuffed",
    "Series and sets that answer a whole brief"
  ],
  [
    "Evidence that earns the click and the sale",
    "Fresh updates where the platform rewards them",
    "Reviews protected by fixing causes, not arguing"
  ],
  [
    "Rival catalogues tracked category by category",
    "Buyer language harvested from briefs and tickets",
    "No keyword baiting or mislabelled content"
  ]
];

const paidLists: string[][] = [
  [
    "Visibility options only where offered and economical",
    "Price and evidence fixed before promotion, always",
    "Demand from advertising and film production cycles, architectural deadlines and enterprise budgets met with ready catalogue"
  ],
  [
    "Sales and discounts joined with margin maths",
    "Flagships promoted, weak items fixed or retired",
    "Direct and community traffic where terms allow"
  ],
  [
    "In the model: royalty and exclusivity terms in force at the time, certification labour, refunds and update cost",
    "Budget split across channels by net, not habit",
    "Measured on net per item, never downloads alone"
  ]
];

const healthLists: string[][] = [
  [
    "Standing with TurboSquid's quality review and CheckMate certification monitored",
    "Watched closely: trademarks, likenesses, editorial-only content sold as commercial, and textures you cannot redistribute",
    "Licence labels checked against actual rights"
  ],
  [
    "Refunds analysed by cause, with process fixes",
    "Provenance records kept for every element",
    "Suspicious or copied work refused, always"
  ],
  [
    "Tax and payout reporting under current rules",
    "Term and programme changes reviewed as they land",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/daraz-tile-store.webp",
    "alt": "A designer reviewing headphone product graphics on a monitor",
    "title": "Hero renders"
  },
  {
    "img": "/images/walmart-tile-lifestyle.webp",
    "alt": "A styled interior corner with a console table and wine shelving",
    "title": "Clay & wireframe"
  },
  {
    "img": "/images/ecommerce-web-design-hero.webp",
    "alt": "Two people reviewing a design on a desktop screen",
    "title": "UVs & materials"
  },
  {
    "img": "/images/jumia-tile-spec.webp",
    "alt": "A designer working with a tablet and colour swatches beside a laptop",
    "title": "Named parts & scale"
  },
  {
    "img": "/images/squarespace-hero.webp",
    "alt": "Two monitors on a wooden desk in a design studio",
    "title": "Industrial models"
  },
  {
    "img": "/images/marketplace-management-marketing-expansion.webp",
    "alt": "A designer working with a drawing tablet and colour swatches",
    "title": "Architecture"
  },
  {
    "img": "/images/tiktok-tile-beforeafter.webp",
    "alt": "An artist working on a digital tablet in a studio",
    "title": "Products & vehicles"
  },
  {
    "img": "/images/ebay-tile-infographic.webp",
    "alt": "Two designers working at monitors showing layout designs in an office",
    "title": "Certification evidence"
  }
];

const creativeLists: string[][] = [
  [
    "Hero image that survives a thumbnail grid",
    "Technical evidence: wireframes, specs, scale or setup",
    "The work in context, in a real project or scene",
    "Limits and requirements shown, not hidden"
  ],
  [
    "Colour and finish kept truthful",
    "Consistent presentation across a series",
    "Video or turntable where motion is the point",
    "No render promising what the files do not deliver"
  ]
];

const journeyLabels = [
  "Search",
  "Evidence",
  "Licence check",
  "In production"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Priced against the real TurboSquid comparison set",
      "Licence scope matched to buyer need",
      "Categories where quality actually pays"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Specs, formats and versions verifiable",
      "Technical evidence beside the hero image",
      "Known limits stated plainly"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Clean rights: no trademarks, likenesses, editorial-only content sold as commercial, and textures you cannot redistribute",
      "Documentation that answers before tickets",
      "A changelog that proves the catalogue lives"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Support for format and pipeline questions, certification fixes and enterprise enquiries",
      "Updates before complaints write the roadmap",
      "Enquiries answered at buyer speed"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Rights check",
  "Catalogue ready",
  "Launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Channel Calendar",
    "items": [
      "Advertising and film production cycles, architectural deadlines and enterprise budgets",
      "Catalogue and evidence ready before the window",
      "Support capacity planned for the wave after"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Discounts modelled against current terms",
      "Flagships and long tail treated differently",
      "Prices restored deliberately after events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Buyer Traffic",
    "items": [
      "Sets completed where briefs demand them",
      "Community and direct traffic where terms allow",
      "No mislabelled or bait content"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net after fees, refunds and support",
      "Tickets and reviews traced to fixes",
      "Learnings fed into the next release"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Quality, rights, formats, search and net per item on TurboSquid. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Category demand and current terms, plus a model with support labour in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A release calendar, with channel, licence and price decided per range."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Packaging, evidence and documentation fixed before promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Timing around advertising and film production cycles, architectural deadlines and enterprise budgets, within platform rules."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Standing, tickets and net monitored weekly, then more ranges where the model works."
  }
];

const fitRows = [
  {
    "goal": "Pass the gate properly",
    "fit": "Preparation for TurboSquid's quality review and CheckMate certification — the decision remains the platform's."
  },
  {
    "goal": "Stop IP risk",
    "fit": "Provenance records and audits covering trademarks, likenesses, editorial-only content sold as commercial, and textures you cannot redistribute."
  },
  {
    "goal": "Be found by buyers",
    "fit": "Search built around object, industry, format, certification, poly count and production use."
  },
  {
    "goal": "Price with maths",
    "fit": "Models including royalty and exclusivity terms in force at the time, certification labour, refunds and update cost."
  },
  {
    "goal": "Cut support load",
    "fit": "Documentation and evidence that answer recurring questions first."
  },
  {
    "goal": "Licence without leaking value",
    "fit": "Turbosquid licence terms, editorial and enterprise use rules, matched to what buyers actually do."
  },
  {
    "goal": "Survive updates",
    "fit": "Version and format discipline with an honest cadence."
  },
  {
    "goal": "Choose the right channel",
    "fit": "TurboSquid for what it does best, other libraries and direct for the rest."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Catalogue-First Thinking",
    "body": "We run TurboSquid as a production-supply business, not a file upload."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Gates",
    "body": "No promised acceptance, certification, featuring or sales; we prepare and say so."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Rights Discipline",
    "body": "Provenance and licences treated as part of the product."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Reviews, refunds and tickets monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Releases planned while files can still be tested."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net per item and support load drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after fees, refunds and labour — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Marketplaces, direct and custom work, each used for what it is good at."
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
    "name": "Industrial model studio",
    "sub": "TurboSquid — industrial & technical",
    "img": "/images/aliexpress-tile-spec.webp",
    "alt": "Designer reviewing brand artwork on a desktop screen",
    "gallery": "Certification prepared",
    "challenge": "Accurate machinery failing quality checks on organisation and naming.",
    "services": "CheckMate preparation, formats and evidence.",
    "strategy": "Pivots, parts and scale rebuilt to standard, tested exports, technical renders.",
    "result": "A flagship range studios could approve.",
    "metrics": [
      {
        "value": "Cleaner",
        "label": "Pipeline fit"
      },
      {
        "value": "Firmer",
        "label": "Prices"
      },
      {
        "value": "Fewer",
        "label": "Findings"
      }
    ]
  },
  {
    "name": "Architectural artist",
    "sub": "TurboSquid — architecture & interiors",
    "img": "/images/jumia-tile-campaign.webp",
    "alt": "A woman drawing on a tablet at a desk in front of bookshelves",
    "gallery": "Enterprise-ready",
    "challenge": "Beautiful interiors with murky texture rights and hobby metadata.",
    "services": "IP audit, licence labels and search.",
    "strategy": "Textures re-sourced, industry metadata, scale and format proof.",
    "result": "Better qualified enquiries and calmer licensing.",
    "metrics": [
      {
        "value": "Safer",
        "label": "Rights"
      },
      {
        "value": "Better",
        "label": "Enquiries"
      },
      {
        "value": "Clearer",
        "label": "Licences"
      }
    ]
  },
  {
    "name": "Product modeller",
    "sub": "TurboSquid — products & vehicles",
    "img": "/images/ecommerce-development-hero.webp",
    "alt": "Developer editing code on a laptop screen",
    "gallery": "Exclusivity decided",
    "challenge": "Exclusivity debated from forum percentages and fear.",
    "services": "Royalty modelling, channel plan and catalogue tiers.",
    "strategy": "Current terms modelled over years, trademark risk retired, tiers per channel.",
    "result": "A decision made with numbers.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Economics"
      },
      {
        "value": "Safer",
        "label": "Catalogue"
      },
      {
        "value": "Better",
        "label": "Net per model"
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
    <div className="tbs-card-head">
      <span className="tbs-tile tbs-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="tbs-list-card">
      <div className="tbs-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TurboSquidSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero tbs-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">TurboSquid Seller Management</Pill>
              <h1>TurboSquid Seller Management for Professional 3D Artists</h1>
              <p className="lead">TurboSquid, part of Shutterstock, is where professional and enterprise buyers go when a 3D model has to be right, licensed and defensible — advertising, film, architecture, product and industrial work with deadlines and legal departments. That buyer changes everything: quality certification such as CheckMate matters, editorial and IP standards are serious, exclusivity and royalty choices have long consequences, and a model that opens broken in a studio pipeline is remembered. Prices can be firmer here, but only for work that proves itself. We manage TurboSquid as a professional supply business, not a file dump with renders.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row tbs-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a TurboSquid audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="tbs-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-creative-content-ad-banners.webp"
                  alt="A hand holding a stylus over an open illustrated book beside a drawing tablet"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="tbs-hero-stats">
                {heroStats.map((s) => (
                  <div className="tbs-hero-stat" key={s.label}>
                    <span className="tbs-hero-stat-icon">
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
      <section className="section tbs-page">
        <div className="container">
          <div className="tbs-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>TurboSquid seller challenges we solve</h2>
            <p className="lead">Professional buyers pay for reduced risk. Uncertified claims, murky trademarks and broken formats remove exactly what they came here to buy.</p>
          </div>
          <div className="tbs-prob-grid">
            {problems.map((pr) => (
              <article className="tbs-prob-card" key={pr.title}>
                <span className="tbs-tile tbs-tile-orange tbs-tile-lg">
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
      <section className="section section-soft tbs-page">
        <div className="container">
          <div className="tbs-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our TurboSquid services</h2>
            <p className="lead">Eight services in the order this channel judges you: quality and rights, certification and formats, then search, exclusivity and price.</p>
          </div>
          <div className="tbs-services-grid">
            {services.map((sv) => (
              <article className="tbs-service-card" key={sv.num}>
                <p className="tbs-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="tbs-closing">Selling beyond TurboSquid too — <Link href="/cgtrader-seller-management/">CGTrader</Link>, <Link href="/fab-seller-management/">Fab</Link>, <Link href="/unity-asset-store-seller-management/">Unity Asset Store</Link> and <Link href="/superhive-seller-management/">Superhive</Link>? See <Link href="/platforms/">all 484 platforms we support</Link> (76 storefronts / 371 consumer / 37 B2B) for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft tbs-page">
        <div className="container">
          <div className="tbs-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Professional 3D catalogue management</h2>
            <p className="lead">Daily operations for a professional catalogue — enquiries answered at studio speed, findings fixed, formats tested and standards kept current.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="tbs-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a quality and rights gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section tbs-page">
        <div className="container">
          <div className="tbs-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Catalogue, certification &amp; format optimization</h2>
            <p className="lead">Scale, pivots, named parts, UVs and clean topology are the product. Geometry is assumed; pipeline readiness is what is purchased.</p>
          </div>
          <div className="tbs-ops-grid">
            {catalogCards.map((c) => (
              <article className="tbs-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tbs-closing">On many catalogues we review, the real standard lives in one artist's head. Writing it down is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft tbs-page">
        <div className="container">
          <div className="tbs-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>TurboSquid search &amp; studio discovery</h2>
            <p className="lead">Studios search by object, industry, format and certification, then inspect evidence. Metadata and proof do the selling.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="tbs-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  tbs-page">
        <div className="container">
          <div className="tbs-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Royalties, exclusivity &amp; pricing</h2>
            <p className="lead">Royalty and exclusivity choices compound for years. We model them from current terms before a catalogue is committed.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="tbs-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, price and evidence are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft tbs-page">
        <div className="container">
          <div className="tbs-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Renders, evidence &amp; creative</h2>
            <p className="lead">Hero renders open the conversation; clay, wireframes and UVs close it. Eight asset types below — illustrative pool photography, not platform screenshots.</p>
          </div>
          <div className="tbs-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="tbs-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="tbs-bullets-card">
            <div className="tbs-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="tbs-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section tbs-page tbs-navy">
        <div className="container">
          <div className="tbs-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from search to studio pipeline</h2>
            <p className="lead">Conversion is a producer, a technical artist and a legal reviewer all finding nothing to object to.</p>
          </div>
          <div className="tbs-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="tbs-journey-item">
                <h4 className="tbs-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tbs-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tbs-conv-grid">
            {conversionCards.map((c) => (
              <article className="tbs-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list tbs-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="tbs-closing tbs-closing-navy">Verifiable quality shipped with clean rights is worth more than a cheap listing refunded tomorrow. Trust quietly out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  tbs-page">
        <div className="container">
          <div className="tbs-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Quality, IP &amp; seller standing</h2>
            <p className="lead">The monitoring layer. Certification standing, IP complaints, licence accuracy and response times protect enterprise trust.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section tbs-page">
        <div className="container">
          <div className="tbs-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Production cycles &amp; enterprise demand</h2>
            <p className="lead">Advertising, film and architectural cycles rather than discount theatre — catalogue ready before the brief lands.</p>
          </div>
          <div className="tbs-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="tbs-timeline-item">
                <h4 className="tbs-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tbs-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tbs-ops-grid">
            {campaignCards.map((c) => (
              <article className="tbs-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tbs-closing">Peak demand is won on catalogue tested weeks earlier, not on uploads done during the event.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft tbs-page">
        <div className="container">
          <div className="tbs-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our TurboSquid growth process</h2>
            <p className="lead">Six steps, with rights and engineering first. Marketing uncertified risk to enterprise buyers only surfaces it faster.</p>
          </div>
          <div className="tbs-steps-grid">
            {steps.map((st) => (
              <article className="tbs-step-card" key={st.num}>
                <p className="tbs-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="tbs-closing">Promoting broken or risky work only gets it refunded faster. Quality and rights come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section tbs-page">
        <div className="container">
          <div className="tbs-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>TurboSquid services by business goal</h2>
            <p className="lead">Start from the outcome: a certified flagship range, an exclusivity decision made with numbers, or a catalogue cleaned for studio scrutiny.</p>
          </div>
          <div className="tbs-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`tbs-compare-row${i % 2 === 1 ? " tbs-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft tbs-page">
        <div className="container">
          <div className="tbs-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for TurboSquid</h2>
            <p className="lead">Eight reasons you can check. Ask us which models we would not certify, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="tbs-why-grid">
            {whyUs.map((w) => (
              <article className="tbs-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section tbs-page">
        <div className="container">
          <div className="tbs-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>TurboSquid results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for industrial, architectural and product models — directional outcomes only, never guaranteed certification, enterprise orders or sales. Full write-ups on the case studies page.</p>
          </div>
          <div className="tbs-case-grid">
            {cases.map((c) => (
              <article className="tbs-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="tbs-case-sub">{c.sub}</p>
                <Image className="tbs-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="tbs-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="tbs-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="tbs-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="tbs-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="tbs-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="tbs-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="tbs-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row tbs-case-btns">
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
      <section className="section tbs-page">
        <div className="container">
          <div className="tbs-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>TurboSquid FAQs</h2>
            <p className="lead">Eight questions that come up in most TurboSquid conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section tbs-page final-cta-blue tbs-cta">
        <div className="container">
          <h2>Sell 3D work studios can defend</h2>
          <p className="lead">Book a TurboSquid audit. We will review certification readiness, IP and licence labels, formats, search, royalty and exclusivity economics, and tell you which models belong here, which belong elsewhere, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row tbs-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a TurboSquid audit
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
