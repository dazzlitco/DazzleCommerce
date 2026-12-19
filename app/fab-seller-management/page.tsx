import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Fab Seller Management | Epic Digital Asset Marketplace",
  description: "Fab seller management for Unreal and real-time 3D creators: seller onboarding and review, licensing tiers, AI-content disclosure, IP, discovery and support.",
  alternates: { canonical: "https://dazzlecommerce.com/fab-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/fab-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Fab Seller Management | Epic Digital Asset Marketplace",
    description: "Fab seller management for Unreal and real-time 3D creators: seller onboarding and review, licensing tiers, AI-content disclosure, IP, discovery and support.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fab Seller Management | Epic Digital Asset Marketplace",
    description: "Fab seller management for Unreal and real-time 3D creators: seller onboarding and review, licensing tiers, AI-content disclosure, IP, discovery and support.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Fab, in practical terms?",
    "a": "Epic's consolidated marketplace for digital production assets, succeeding and gathering earlier Epic content stores including the Unreal Engine Marketplace and Quixel material. For sellers it means one storefront in front of real-time creators, under Epic's current review, licensing and revenue-share terms."
  },
  {
    "q": "Can you guarantee our product passes review?",
    "a": "No, and nobody honest can. Epic controls seller onboarding and product review. We prepare packages, media, documentation and rights records to the published requirements, fix rejection reasons properly, and never promise acceptance or featuring."
  },
  {
    "q": "How does the revenue share work?",
    "a": "In general terms, Fab pays sellers a share of sales under its current terms, and the details can change and can differ by programme or circumstance. We model from the terms in force when you publish, including taxes, refunds, update labour and support — not from a percentage remembered from a forum."
  },
  {
    "q": "Which licence should we offer?",
    "a": "The tier your buyers' productions actually need, priced for the rights granted. Personal, professional and enterprise-style uses are different products. We map what each current Fab licence permits against your costs and your own upstream rights before choosing."
  },
  {
    "q": "What about AI-generated content?",
    "a": "Disclose it as Fab's current rules require, precisely and without euphemism. Production buyers have their own legal and platform obligations; a surprise after purchase destroys trust and can end a catalogue. We keep a provenance record for every element."
  },
  {
    "q": "Can we sell the same pack on Unity and elsewhere?",
    "a": "Often, subject to each marketplace's current terms and your own rights — but a port is a product, not a folder copy. Shaders, materials, scale, naming and documentation differ, and each version carries its own support burden."
  },
  {
    "q": "What makes an asset pack convert here?",
    "a": "Evidence it works in production: in-engine footage, performance and poly information, LOD and collision detail, a real file list, version history and responsive support. Renders earn the click; documentation earns the purchase."
  },
  {
    "q": "How much support should we budget?",
    "a": "More than most artists expect. Engine updates, platform questions and integration help are part of the product. We price support into the pack and build documentation that answers the recurring questions before they arrive."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-layer-group",
    "value": "Real-time",
    "label": "Unreal-first production"
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "value": "Reviewed",
    "label": "Epic controls the gate"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "Licensed",
    "label": "Tiers buyers can parse"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Disclosed",
    "label": "IP and AI content clear"
  }
];

const heroChecks = [
  "Seller onboarding and product review treated as a gate to prepare for, never an outcome to promise — Epic decides what is published",
  "Licensing tiers, intellectual-property provenance and AI-content disclosure documented before submission, not after a buyer asks",
  "Engine versions, performance budgets, dependencies and support expectations stated plainly, because production teams buy certainty as much as art"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Review treated as a formality",
    "body": "Packages submitted before structure, media and documentation are ready."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Licence chosen by habit",
    "body": "Rights granted without checking what productions may do with them."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "AI content left vague",
    "body": "Generated elements undisclosed until a buyer's legal team asks."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Provenance nobody recorded",
    "body": "Textures, scans and audio whose upstream rights cannot be shown."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Renders without evidence",
    "body": "Beauty shots with no in-engine footage, wireframes or budgets."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Compatibility by optimism",
    "body": "Engine versions claimed that nobody has opened the project in."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Performance unmeasured",
    "body": "Environments that look superb and run like a slideshow."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "A folder, not a product",
    "body": "Naming, folders and dependencies only the author understands."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Documentation as an afterthought",
    "body": "No setup guide, so every sale becomes a support ticket."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Pricing copied from rivals",
    "body": "No account of licence scope, updates or support labour."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Search terms nobody uses",
    "body": "Titles written as poetry while developers search by use case."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Abandoned after launch",
    "body": "Engine versions move on and reviews quietly say so."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Fab Seller & Review Management",
    "body": "Onboarding preparation, submission packages, rejection fixes and catalogue administration under Epic's current rules.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Asset Pack & Documentation Management",
    "body": "Project structure, naming, version notes, setup guides and file lists that production teams can trust."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Fab Search & Discovery",
    "body": "Titles, categories and tags built around engine, style, budget and production use case.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Licensing & Pricing Management",
    "body": "Licence tiers and prices modelled against rights granted, revenue share and support cost.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Release & Sale Timing",
    "body": "Launches and updates timed to engine releases, sales events and production cycles."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "In-Engine Media & Trailers",
    "body": "Footage, breakdowns, wireframes and scale references that prove the pack in use.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Product Page Conversion",
    "body": "Evidence in the order a technical artist checks it, from performance to dependencies.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Net per pack after support, and honest routing between Fab, Unity, 3D libraries and direct sales.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Demand and comparison sets for environments, characters, props, materials, VFX, audio and tools",
      "Current review, licence and programme terms, read in full",
      "What game, film, visualisation and interactive production teams complain about in rival reviews"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Catalogue Content",
    "items": [
      "Technical specs a buyer can verify: clean project structure, sensible naming, LODs, collisions, materials and performance that matches the description",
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
    "Epic's seller onboarding and product review prepared for, findings fixed at the root",
    "Engine-version updates, bug reports and integration questions handled to a response standard",
    "Files, versions and rights records kept in one place"
  ],
  [
    "Delivery checked: a package that opens in the stated engine versions without a treasure hunt",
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
    "Titles built around engine, category, style, poly budget, format and production use case",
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
    "Demand from engine releases, major sales events, game jams and production cycles met with ready catalogue"
  ],
  [
    "Sales and discounts joined with margin maths",
    "Flagships promoted, weak items fixed or retired",
    "Direct and community traffic where terms allow"
  ],
  [
    "In the model: the revenue share and payout terms in force at the time, plus the real cost of updates and support",
    "Budget split across channels by net, not habit",
    "Measured on net per item, never downloads alone"
  ]
];

const healthLists: string[][] = [
  [
    "Standing with Epic's seller onboarding and product review monitored",
    "Watched closely: unclear IP provenance, undisclosed AI-generated content and third-party material you cannot sublicense",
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
    "img": "/images/marketplace-management-marketing-expansion.webp",
    "alt": "A designer working with a drawing tablet and colour swatches",
    "title": "Environments in engine"
  },
  {
    "img": "/images/tiktok-tile-beforeafter.webp",
    "alt": "An artist working on a digital tablet in a studio",
    "title": "Characters & animation"
  },
  {
    "img": "/images/ebay-tile-infographic.webp",
    "alt": "Two designers working at monitors showing layout designs in an office",
    "title": "Materials & shaders"
  },
  {
    "img": "/images/aliexpress-tile-spec.webp",
    "alt": "Designer reviewing brand artwork on a desktop screen",
    "title": "VFX breakdowns"
  },
  {
    "img": "/images/jumia-tile-campaign.webp",
    "alt": "A woman drawing on a tablet at a desk in front of bookshelves",
    "title": "Wireframes & LODs"
  },
  {
    "img": "/images/ecommerce-development-hero.webp",
    "alt": "Developer editing code on a laptop screen",
    "title": "Tools & blueprints"
  },
  {
    "img": "/images/walmart-tile-main.webp",
    "alt": "A white game controller with colourful buttons photographed close up",
    "title": "Documentation"
  },
  {
    "img": "/images/mic-tile-drawings.webp",
    "alt": "Technical drawings and specifications",
    "title": "Version updates"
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
      "Priced against the real Fab comparison set",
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
      "Clean rights: no unclear IP provenance, undisclosed AI-generated content and third-party material you cannot sublicense",
      "Documentation that answers before tickets",
      "A changelog that proves the catalogue lives"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Support for engine-version updates, bug reports and integration questions",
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
      "Engine releases, major sales events, game jams and production cycles",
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
    "body": "Quality, rights, formats, search and net per item on Fab. You keep the document either way."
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
    "body": "Timing around engine releases, major sales events, game jams and production cycles, within platform rules."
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
    "fit": "Preparation for Epic's seller onboarding and product review — the decision remains the platform's."
  },
  {
    "goal": "Stop IP risk",
    "fit": "Provenance records and audits covering unclear IP provenance, undisclosed AI-generated content and third-party material you cannot sublicense."
  },
  {
    "goal": "Be found by buyers",
    "fit": "Search built around engine, category, style, poly budget, format and production use case."
  },
  {
    "goal": "Price with maths",
    "fit": "Models including the revenue share and payout terms in force at the time, plus the real cost of updates and support."
  },
  {
    "goal": "Cut support load",
    "fit": "Documentation and evidence that answer recurring questions first."
  },
  {
    "goal": "Licence without leaking value",
    "fit": "Fab licensing tiers and permitted-use terms, matched to what buyers actually do."
  },
  {
    "goal": "Survive updates",
    "fit": "Version and format discipline with an honest cadence."
  },
  {
    "goal": "Choose the right channel",
    "fit": "Fab for what it does best, other libraries and direct for the rest."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Catalogue-First Thinking",
    "body": "We run Fab as a production-supply business, not a file upload."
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
    "name": "Environment art studio",
    "sub": "Fab — environments & props",
    "img": "/images/ecommerce-web-design-design-system.webp",
    "alt": "Laptop and phone showing a design system with colour and component styles",
    "gallery": "Production-ready packs",
    "challenge": "Superb renders, vague versions, and support questions doing the selling badly.",
    "services": "Packaging, documentation, in-engine media and licence pricing.",
    "strategy": "Tested version matrix, performance notes, clean structure and a setup guide written from real tickets.",
    "result": "Fewer pre-sale questions and calmer reviews.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Support tickets"
      },
      {
        "value": "Clearer",
        "label": "Licences"
      },
      {
        "value": "Steadier",
        "label": "Reviews"
      }
    ]
  },
  {
    "name": "Tools and blueprint creator",
    "sub": "Fab — tools & systems",
    "img": "/images/cmpseo-headless.webp",
    "alt": "A developer workspace with code and design tools",
    "gallery": "Compatibility proven",
    "challenge": "A clever system buyers could not tell would survive an engine update.",
    "services": "Review preparation, version testing and update cadence.",
    "strategy": "Dependency list, changelog discipline and footage of the tool in a real project.",
    "result": "Better conversion from technical buyers.",
    "metrics": [
      {
        "value": "Better",
        "label": "Conversion"
      },
      {
        "value": "Faster",
        "label": "Updates"
      },
      {
        "value": "Cleaner",
        "label": "Changelog"
      }
    ]
  },
  {
    "name": "Character artist",
    "sub": "Fab — characters & animation",
    "img": "/images/tro-analytics.webp",
    "alt": "Desk with monitors showing analytics charts and dashboards",
    "gallery": "Rights documented",
    "challenge": "Strong characters with murky texture provenance and undisclosed generated elements.",
    "services": "IP audit, AI disclosure and re-sourcing where rights were thin.",
    "strategy": "Provenance record per element, honest disclosure and licence tiers priced for studio use.",
    "result": "A catalogue a studio could approve.",
    "metrics": [
      {
        "value": "Safer",
        "label": "Rights"
      },
      {
        "value": "Honest",
        "label": "Disclosure"
      },
      {
        "value": "Firmer",
        "label": "Prices"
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
    <div className="fbx-card-head">
      <span className="fbx-tile fbx-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="fbx-list-card">
      <div className="fbx-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function FabSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero fbx-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Fab Seller Management</Pill>
              <h1>Fab Seller Management for Real-Time 3D Creators</h1>
              <p className="lead">Fab is Epic's digital asset marketplace, bringing together the lineages of the Unreal Engine Marketplace, Quixel and other Epic content stores into one home for environments, characters, props, materials, VFX, audio and tools. Its buyers are not browsing for inspiration alone; they are production teams deciding whether an asset will drop into a project, perform, license cleanly and still be supported after the next engine version. A beautiful render with vague compatibility, murky rights or undisclosed AI content is a liability in that meeting. We manage Fab as a production-supply channel: review-ready packages, licences buyers can understand, honest disclosure, and discovery built around how developers actually search.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row fbx-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Fab audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="fbx-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/squarespace-hero.webp"
                  alt="Two monitors on a wooden desk in a design studio"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="fbx-hero-stats">
                {heroStats.map((s) => (
                  <div className="fbx-hero-stat" key={s.label}>
                    <span className="fbx-hero-stat-icon">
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
      <section className="section fbx-page">
        <div className="container">
          <div className="fbx-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Fab seller challenges we solve</h2>
            <p className="lead">Most Fab losses are trust losses. A technical artist who cannot verify versions, performance, rights or AI disclosure does not email you; they buy the pack that answered everything on the page.</p>
          </div>
          <div className="fbx-prob-grid">
            {problems.map((pr) => (
              <article className="fbx-prob-card" key={pr.title}>
                <span className="fbx-tile fbx-tile-orange fbx-tile-lg">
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
      <section className="section section-soft fbx-page">
        <div className="container">
          <div className="fbx-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Fab services</h2>
            <p className="lead">Eight services in the order this channel judges you: review readiness and rights first, then packaging, discovery, licences and support.</p>
          </div>
          <div className="fbx-services-grid">
            {services.map((sv) => (
              <article className="fbx-service-card" key={sv.num}>
                <p className="fbx-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="fbx-closing">Selling beyond Fab too — <Link href="/unity-asset-store-seller-management/">Unity Asset Store</Link>, <Link href="/epic-games-store-seller-management/">Epic Games Store</Link>, <Link href="/cgtrader-seller-management/">CGTrader</Link> and <Link href="/turbosquid-seller-management/">TurboSquid</Link>? See <Link href="/platforms/">all 484 platforms we support</Link> (76 storefronts / 371 consumer / 37 B2B) for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft fbx-page">
        <div className="container">
          <div className="fbx-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Real-time asset store management</h2>
            <p className="lead">Daily operations for a real-time asset catalogue — versions maintained, questions answered, reviews read, and updates shipped before complaints write the roadmap.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="fbx-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a quality and rights gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section fbx-page">
        <div className="container">
          <div className="fbx-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Catalogue, packaging &amp; documentation optimization</h2>
            <p className="lead">Structure, naming, LODs, collisions, materials and documentation are the product as much as the art. In production, a messy pack is an expensive pack.</p>
          </div>
          <div className="fbx-ops-grid">
            {catalogCards.map((c) => (
              <article className="fbx-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fbx-closing">On many catalogues we review, the real standard lives in one artist's head. Writing it down is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft fbx-page">
        <div className="container">
          <div className="fbx-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Fab search &amp; developer discovery</h2>
            <p className="lead">Developers search by engine, category, style and problem, then filter hard. Discovery is taxonomy and evidence, not adjectives.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="fbx-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  fbx-page">
        <div className="container">
          <div className="fbx-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Fab pricing, licences &amp; visibility</h2>
            <p className="lead">Price is inseparable from licence scope. The same environment sold for a hobby project and a studio production is two different offers.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="fbx-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, price and evidence are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft fbx-page">
        <div className="container">
          <div className="fbx-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>In-engine media &amp; creative</h2>
            <p className="lead">Media must prove the asset in engine, at scale and under load. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="fbx-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="fbx-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="fbx-bullets-card">
            <div className="fbx-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="fbx-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section fbx-page fbx-navy">
        <div className="container">
          <div className="fbx-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from render to production decision</h2>
            <p className="lead">Conversion is removing every reason a production lead says not yet: versions, performance, dependencies, rights and support, answered before the meeting.</p>
          </div>
          <div className="fbx-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="fbx-journey-item">
                <h4 className="fbx-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right fbx-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fbx-conv-grid">
            {conversionCards.map((c) => (
              <article className="fbx-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list fbx-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fbx-closing fbx-closing-navy">Verifiable quality shipped with clean rights is worth more than a cheap listing refunded tomorrow. Trust quietly out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  fbx-page">
        <div className="container">
          <div className="fbx-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Review, IP, AI disclosure &amp; seller standing</h2>
            <p className="lead">The monitoring layer. Review standing, IP complaints, disclosure accuracy and unanswered support affect a catalogue far more than page views.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section fbx-page">
        <div className="container">
          <div className="fbx-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Engine releases &amp; sales events</h2>
            <p className="lead">The calendar runs on engine releases, sales events, jams and production cycles — planned with updates tested before the event, not during it.</p>
          </div>
          <div className="fbx-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="fbx-timeline-item">
                <h4 className="fbx-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right fbx-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fbx-ops-grid">
            {campaignCards.map((c) => (
              <article className="fbx-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fbx-closing">Peak demand is won on catalogue tested weeks earlier, not on uploads done during the event.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft fbx-page">
        <div className="container">
          <div className="fbx-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Fab growth process</h2>
            <p className="lead">Six steps, with rights and review readiness deliberately first. Promoting a pack that cannot pass review is money spent in the wrong order.</p>
          </div>
          <div className="fbx-steps-grid">
            {steps.map((st) => (
              <article className="fbx-step-card" key={st.num}>
                <p className="fbx-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="fbx-closing">Promoting broken or risky work only gets it refunded faster. Quality and rights come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section fbx-page">
        <div className="container">
          <div className="fbx-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Fab services by business goal</h2>
            <p className="lead">Start from the outcome: a first pack through review, a catalogue updated for a new engine version, or licences that stop leaking value.</p>
          </div>
          <div className="fbx-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`fbx-compare-row${i % 2 === 1 ? " fbx-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft fbx-page">
        <div className="container">
          <div className="fbx-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Fab</h2>
            <p className="lead">Eight reasons you can check. Ask us which pack we would not submit yet, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="fbx-why-grid">
            {whyUs.map((w) => (
              <article className="fbx-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section fbx-page">
        <div className="container">
          <div className="fbx-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Fab results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for environments, characters, tools and materials — directional outcomes only, never guaranteed review outcomes, featuring or sales. Full write-ups on the case studies page.</p>
          </div>
          <div className="fbx-case-grid">
            {cases.map((c) => (
              <article className="fbx-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="fbx-case-sub">{c.sub}</p>
                <Image className="fbx-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="fbx-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="fbx-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="fbx-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="fbx-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="fbx-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="fbx-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="fbx-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row fbx-case-btns">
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
      <section className="section fbx-page">
        <div className="container">
          <div className="fbx-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Fab FAQs</h2>
            <p className="lead">Eight questions that come up in most Fab conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section fbx-page final-cta-blue fbx-cta">
        <div className="container">
          <h2>Sell assets production teams can say yes to</h2>
          <p className="lead">Book a Fab audit. we will check review-readiness, packaging, versions, licences, IP and AI disclosure, pricing and support load, and tell you which packs belong here, which belong on other channels, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row fbx-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Fab audit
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
