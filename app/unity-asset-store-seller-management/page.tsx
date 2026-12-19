import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Unity Asset Store Seller Management | Publisher Services",
  description: "Unity Asset Store publisher management: asset review, version compatibility, support burden, sales events, licensing, IP and discovery for tools, art and audio.",
  alternates: { canonical: "https://dazzlecommerce.com/unity-asset-store-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/unity-asset-store-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Unity Asset Store Seller Management | Publisher Services",
    description: "Unity Asset Store publisher management: asset review, version compatibility, support burden, sales events, licensing, IP and discovery for tools, art and audio.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Unity Asset Store Seller Management | Publisher Services",
    description: "Unity Asset Store publisher management: asset review, version compatibility, support burden, sales events, licensing, IP and discovery for tools, art and audio.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can you get our asset accepted or featured?",
    "a": "We can get it ready; Unity decides acceptance, featuring and sale participation. We prepare the package, media, documentation and rights record to current requirements and fix rejection reasons at the root."
  },
  {
    "q": "How does the revenue share work?",
    "a": "In general terms Unity pays publishers a share of Asset Store sales under its current terms, with details that can change. We model from the terms in force, including sale discounts, refunds, taxes and the support years that follow a sale."
  },
  {
    "q": "How many Unity versions must we support?",
    "a": "The ones you claim, honestly tested — and a deliberate policy for the rest. Version, render-pipeline and platform sprawl is where asset businesses bleed. We build a test matrix and a deprecation policy buyers can read."
  },
  {
    "q": "Are sales events worth it?",
    "a": "Often, but participation and discounting are largely Unity's call and the margin maths must include the support wave that follows. A sale that doubles users and triples tickets is not automatically a win."
  },
  {
    "q": "What IP problems do publishers hit?",
    "a": "Fonts, audio, textures, code snippets and open-source libraries whose terms do not allow resale, plus trademarked characters and brands. We audit provenance before submission, not after a takedown."
  },
  {
    "q": "Tool, art pack or template — what sells?",
    "a": "Whatever saves a shipping team measurable time in a category with real demand. We research category depth, review complaints and pricing before you build, because the cheapest asset to support is the one buyers actually needed."
  },
  {
    "q": "How much documentation is enough?",
    "a": "Enough that a competent developer succeeds without emailing you: setup, API or inspector reference, demo scene, known limits and troubleshooting. Documentation is support that works while you sleep."
  },
  {
    "q": "Should we also sell on Fab or directly?",
    "a": "Frequently, subject to current terms and your rights — but each channel is a port with its own versions and support. We sequence channels so support load stays survivable."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-layer-group",
    "value": "Reviewed",
    "label": "Unity controls acceptance"
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "value": "Versioned",
    "label": "Pipelines and platforms"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "Supported",
    "label": "Updates are the product"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Event-led",
    "label": "Sales are Unity's call"
  }
];

const heroChecks = [
  "Publisher and asset review prepared for properly — Unity decides what is accepted and what is featured, and we never promise either",
  "Unity versions, render pipelines, platforms and dependencies tested and stated, because 'works on my machine' is not a compatibility matrix",
  "Support and updates priced into the asset from day one, with documentation that answers recurring questions before they become reviews"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Review rejection by surprise",
    "body": "Guidelines read after submission instead of before building."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compatibility claimed, not tested",
    "body": "Versions and pipelines listed that nobody has imported into."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Console errors on import",
    "body": "The first impression is a wall of red text."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Support unpriced",
    "body": "A cheap asset with expensive users and no documentation."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Sale discount without maths",
    "body": "Revenue celebrated while the ticket queue triples."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Abandoned after an engine update",
    "body": "Reviews announcing the asset no longer works."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Third-party rights assumed",
    "body": "Audio, fonts and code whose licences forbid resale."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Demo scene missing",
    "body": "Buyers asked to imagine the asset working."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Namespaces and folders in chaos",
    "body": "An asset that collides with the project it joins."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Pricing by rival-watching",
    "body": "No account of updates, seats or support years."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Search terms developers never type",
    "body": "Clever names hiding a useful system."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Roadmap promised in reviews",
    "body": "Features committed publicly with no capacity to ship."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Unity Publisher & Review Management",
    "body": "Publisher setup, submission readiness, rejection fixes and catalogue administration.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Asset Packaging & Documentation",
    "body": "Clean imports, demo scenes, setup guides, references and changelogs."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Asset Store Search & Discovery",
    "body": "Categories, keywords and media built around the problem developers are solving.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing, Licences & Sale Readiness",
    "body": "Prices modelled against revenue share, discounts, seats and support load.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Version & Pipeline Management",
    "body": "Test matrices, update cadence and honest deprecation policies."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Demo Video & Creative",
    "body": "Footage of the asset working in a real project, not a slideshow of renders.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Product Page Conversion",
    "body": "Compatibility, limits and evidence in the order a developer checks them.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Net per asset after support, and routing between Unity, Fab, itch.io and direct.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Demand and comparison sets for tools, templates, art, animation, audio, VFX and complete systems",
      "Current review, licence and programme terms, read in full",
      "What indie developers, studios, educators and interactive teams complain about in rival reviews"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Catalogue Content",
    "items": [
      "Technical specs a buyer can verify: clean code and scenes, no console errors, sensible namespaces, demo scenes and performance that matches the claim",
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
    "Unity's publisher and asset review prepared for, findings fixed at the root",
    "Version and pipeline updates, bug reports, integration help and refund questions handled to a response standard",
    "Files, versions and rights records kept in one place"
  ],
  [
    "Delivery checked: a package that imports cleanly into the stated versions and pipelines",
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
    "Titles built around category, pipeline, platform, genre, system and the problem the asset solves",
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
    "Demand from Unity sales events, engine releases, game jams and holiday development time met with ready catalogue"
  ],
  [
    "Sales and discounts joined with margin maths",
    "Flagships promoted, weak items fixed or retired",
    "Direct and community traffic where terms allow"
  ],
  [
    "In the model: the revenue share and payout terms in force at the time, sale discounting, and years of update and support labour",
    "Budget split across channels by net, not habit",
    "Measured on net per item, never downloads alone"
  ]
];

const healthLists: string[][] = [
  [
    "Standing with Unity's publisher and asset review monitored",
    "Watched closely: third-party code and art you cannot sublicense, trademarked content, and open-source obligations nobody read",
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
    "img": "/images/ecommerce-development-hero.webp",
    "alt": "Developer editing code on a laptop screen",
    "title": "Tools in the editor"
  },
  {
    "img": "/images/walmart-tile-main.webp",
    "alt": "A white game controller with colourful buttons photographed close up",
    "title": "Demo scenes"
  },
  {
    "img": "/images/mic-tile-drawings.webp",
    "alt": "Technical drawings and specifications",
    "title": "Art & environments"
  },
  {
    "img": "/images/ecommerce-web-design-design-system.webp",
    "alt": "Laptop and phone showing a design system with colour and component styles",
    "title": "Animation & VFX"
  },
  {
    "img": "/images/cmpseo-headless.webp",
    "alt": "A developer workspace with code and design tools",
    "title": "Inspector & setup"
  },
  {
    "img": "/images/tro-analytics.webp",
    "alt": "Desk with monitors showing analytics charts and dashboards",
    "title": "Performance proof"
  },
  {
    "img": "/images/ebay-tile-branding.webp",
    "alt": "Desk with laptop, tablet, colour swatches and a hand sketching",
    "title": "Documentation"
  },
  {
    "img": "/images/careers-life-creative-work.webp",
    "alt": "Designers collaborating around a table with sketches and laptops",
    "title": "Changelog & updates"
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
      "Priced against the real Unity Asset Store comparison set",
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
      "Clean rights: no third-party code and art you cannot sublicense, trademarked content, and open-source obligations nobody read",
      "Documentation that answers before tickets",
      "A changelog that proves the catalogue lives"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Support for version and pipeline updates, bug reports, integration help and refund questions",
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
      "Unity sales events, engine releases, game jams and holiday development time",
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
    "body": "Quality, rights, formats, search and net per item on Unity Asset Store. You keep the document either way."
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
    "body": "Timing around Unity sales events, engine releases, game jams and holiday development time, within platform rules."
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
    "fit": "Preparation for Unity's publisher and asset review — the decision remains the platform's."
  },
  {
    "goal": "Stop IP risk",
    "fit": "Provenance records and audits covering third-party code and art you cannot sublicense, trademarked content, and open-source obligations nobody read."
  },
  {
    "goal": "Be found by buyers",
    "fit": "Search built around category, pipeline, platform, genre, system and the problem the asset solves."
  },
  {
    "goal": "Price with maths",
    "fit": "Models including the revenue share and payout terms in force at the time, sale discounting, and years of update and support labour."
  },
  {
    "goal": "Cut support load",
    "fit": "Documentation and evidence that answer recurring questions first."
  },
  {
    "goal": "Licence without leaking value",
    "fit": "Unity asset store licence terms, seat and use rules, matched to what buyers actually do."
  },
  {
    "goal": "Survive updates",
    "fit": "Version and format discipline with an honest cadence."
  },
  {
    "goal": "Choose the right channel",
    "fit": "Unity Asset Store for what it does best, other libraries and direct for the rest."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Catalogue-First Thinking",
    "body": "We run Unity Asset Store as a production-supply business, not a file upload."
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
    "name": "Editor tool publisher",
    "sub": "Unity Asset Store — tools",
    "img": "/images/elc-insight-seo.webp",
    "alt": "A desk with a monitor, keyboard and headphones under pink light",
    "gallery": "Compatibility tested",
    "challenge": "A useful tool drowning in version and pipeline tickets.",
    "services": "Test matrix, documentation and deprecation policy.",
    "strategy": "Claims narrowed to what was tested, setup guide rebuilt from tickets, update cadence published.",
    "result": "Fewer tickets per sale and steadier reviews.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Tickets"
      },
      {
        "value": "Steadier",
        "label": "Reviews"
      },
      {
        "value": "Clearer",
        "label": "Versions"
      }
    ]
  },
  {
    "name": "Stylised art studio",
    "sub": "Unity Asset Store — art packs",
    "img": "/images/ecommerce-creative-content-ad-banners.webp",
    "alt": "A hand holding a stylus over an open illustrated book beside a drawing tablet",
    "gallery": "Pipelines covered",
    "challenge": "Lovely art that arrived pink in the wrong render pipeline.",
    "services": "Pipeline variants, demo scenes and media.",
    "strategy": "Materials prepared per pipeline, performance notes for mobile, footage in a real scene.",
    "result": "Better conversion and fewer refunds.",
    "metrics": [
      {
        "value": "Better",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Refunds"
      },
      {
        "value": "Cleaner",
        "label": "Imports"
      }
    ]
  },
  {
    "name": "Template creator",
    "sub": "Unity Asset Store — game templates",
    "img": "/images/daraz-tile-store.webp",
    "alt": "A designer reviewing headphone product graphics on a monitor",
    "gallery": "Support priced in",
    "challenge": "Sale events that multiplied users and buried the author.",
    "services": "Pricing, documentation and support triage.",
    "strategy": "Price rebuilt around support years, troubleshooting guide, roadmap promises retired.",
    "result": "A template business that stayed survivable.",
    "metrics": [
      {
        "value": "Better",
        "label": "Net per sale"
      },
      {
        "value": "Calmer",
        "label": "Support"
      },
      {
        "value": "Honest",
        "label": "Roadmap"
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
    <div className="uas-card-head">
      <span className="uas-tile uas-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="uas-list-card">
      <div className="uas-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function UnityAssetStoreSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero uas-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Unity Asset Store Seller Management</Pill>
              <h1>Unity Asset Store Seller Management for Asset Publishers</h1>
              <p className="lead">The Unity Asset Store sells time to people shipping games: a character controller that works, an environment that performs on a phone, a tool that saves a sprint. Publishers discover quickly that the asset is only half the product. The other half is review readiness, compatibility across Unity versions and render pipelines, documentation, and support that arrives at 2 a.m. before someone's launch. Sales events are Unity's call, reviews are unforgiving about abandonment, and one broken update can undo a year. We manage Unity publishing as a small software business, because that is what a successful asset becomes.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row uas-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Unity Asset Store audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="uas-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/jumia-tile-campaign.webp"
                  alt="A woman drawing on a tablet at a desk in front of bookshelves"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="uas-hero-stats">
                {heroStats.map((s) => (
                  <div className="uas-hero-stat" key={s.label}>
                    <span className="uas-hero-stat-icon">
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
      <section className="section uas-page">
        <div className="container">
          <div className="uas-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Unity Asset Store publisher challenges we solve</h2>
            <p className="lead">Developers forgive a modest asset that imports cleanly and is supported. They do not forgive console errors, silent abandonment or compatibility claims that collapse on import.</p>
          </div>
          <div className="uas-prob-grid">
            {problems.map((pr) => (
              <article className="uas-prob-card" key={pr.title}>
                <span className="uas-tile uas-tile-orange uas-tile-lg">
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
      <section className="section section-soft uas-page">
        <div className="container">
          <div className="uas-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Unity Asset Store services</h2>
            <p className="lead">Eight services in the order publishing judges you: review and rights, packaging and compatibility, then discovery, pricing and support.</p>
          </div>
          <div className="uas-services-grid">
            {services.map((sv) => (
              <article className="uas-service-card" key={sv.num}>
                <p className="uas-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="uas-closing">Selling beyond Unity Asset Store too — <Link href="/fab-seller-management/">Fab</Link>, <Link href="/steam-seller-management/">Steam</Link>, <Link href="/itch-io-seller-management/">itch.io</Link> and <Link href="/cgtrader-seller-management/">CGTrader</Link>? See <Link href="/platforms/">all 484 platforms we support</Link> (76 storefronts / 371 consumer / 37 B2B) for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft uas-page">
        <div className="container">
          <div className="uas-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Asset publisher operations management</h2>
            <p className="lead">Daily operations for an asset catalogue — tickets answered, reviews read, versions tested and updates shipped on a cadence buyers can see.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="uas-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a quality and rights gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section uas-page">
        <div className="container">
          <div className="uas-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Catalogue, packaging &amp; compatibility optimization</h2>
            <p className="lead">Clean code, demo scenes, namespaces and a tested version matrix are the product. An asset that fights the project it joins gets refunded.</p>
          </div>
          <div className="uas-ops-grid">
            {catalogCards.map((c) => (
              <article className="uas-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="uas-closing">On many catalogues we review, the real standard lives in one artist's head. Writing it down is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft uas-page">
        <div className="container">
          <div className="uas-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Asset Store search &amp; developer discovery</h2>
            <p className="lead">Developers search by problem, category and pipeline, then read reviews like incident reports. Discovery and reputation are the same job.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="uas-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  uas-page">
        <div className="container">
          <div className="uas-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Pricing, sales events &amp; visibility</h2>
            <p className="lead">Sales events are Unity's call, so pricing must work at full price and survive a discount — including the support wave afterwards.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="uas-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, price and evidence are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft uas-page">
        <div className="container">
          <div className="uas-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Demo media &amp; creative</h2>
            <p className="lead">Show the asset working in a project, with the inspector, the frame rate and the setup. Eight asset types below — illustrative pool photography, not platform screenshots.</p>
          </div>
          <div className="uas-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="uas-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="uas-bullets-card">
            <div className="uas-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="uas-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section uas-page uas-navy">
        <div className="container">
          <div className="uas-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from search to imported package</h2>
            <p className="lead">Conversion is a developer concluding this will save a sprint without costing one: compatibility, limits, documentation and a living changelog.</p>
          </div>
          <div className="uas-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="uas-journey-item">
                <h4 className="uas-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right uas-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="uas-conv-grid">
            {conversionCards.map((c) => (
              <article className="uas-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list uas-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="uas-closing uas-closing-navy">Verifiable quality shipped with clean rights is worth more than a cheap listing refunded tomorrow. Trust quietly out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  uas-page">
        <div className="container">
          <div className="uas-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Review, IP &amp; publisher standing</h2>
            <p className="lead">The monitoring layer. Review standing, IP complaints, refund patterns and unanswered tickets decide whether a catalogue compounds or decays.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section uas-page">
        <div className="container">
          <div className="uas-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Engine releases, jams &amp; sales events</h2>
            <p className="lead">Engine releases, Unity sales, jams and holiday dev time — planned with updates tested before the event sends you new users.</p>
          </div>
          <div className="uas-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="uas-timeline-item">
                <h4 className="uas-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right uas-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="uas-ops-grid">
            {campaignCards.map((c) => (
              <article className="uas-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="uas-closing">Peak demand is won on catalogue tested weeks earlier, not on uploads done during the event.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft uas-page">
        <div className="container">
          <div className="uas-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Unity Asset Store growth process</h2>
            <p className="lead">Six steps, with rights and compatibility first. Marketing an asset that errors on import only gets it refunded faster.</p>
          </div>
          <div className="uas-steps-grid">
            {steps.map((st) => (
              <article className="uas-step-card" key={st.num}>
                <p className="uas-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="uas-closing">Promoting broken or risky work only gets it refunded faster. Quality and rights come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section uas-page">
        <div className="container">
          <div className="uas-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Unity Asset Store services by business goal</h2>
            <p className="lead">Start from the outcome: a first asset through review, a catalogue rescued after an engine update, or support that stops eating the margin.</p>
          </div>
          <div className="uas-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`uas-compare-row${i % 2 === 1 ? " uas-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft uas-page">
        <div className="container">
          <div className="uas-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for the Unity Asset Store</h2>
            <p className="lead">Eight reasons you can check. Ask us which version we would drop support for, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="uas-why-grid">
            {whyUs.map((w) => (
              <article className="uas-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section uas-page">
        <div className="container">
          <div className="uas-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Unity Asset Store results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for tools, art and templates — directional outcomes only, never guaranteed acceptance, featuring, sale places or sales. Full write-ups on the case studies page.</p>
          </div>
          <div className="uas-case-grid">
            {cases.map((c) => (
              <article className="uas-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="uas-case-sub">{c.sub}</p>
                <Image className="uas-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="uas-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="uas-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="uas-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="uas-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="uas-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="uas-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="uas-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row uas-case-btns">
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
      <section className="section uas-page">
        <div className="container">
          <div className="uas-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Unity Asset Store FAQs</h2>
            <p className="lead">Eight questions that come up in most Unity Asset Store conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section uas-page final-cta-blue uas-cta">
        <div className="container">
          <h2>Publish assets developers can ship with</h2>
          <p className="lead">Book a Unity Asset Store audit. we will check review-readiness, compatibility, documentation, IP, pricing, sale economics and support load, and tell you which assets belong here, which belong elsewhere, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row uas-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Unity Asset Store audit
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
