import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Superhive Seller Management | Blender Addons & Assets",
  description: "Superhive seller management for Blender addons, assets and shaders: version updates, GPL-honest licensing, documentation, support, community traffic and creator revenue share.",
  alternates: { canonical: "https://dazzlecommerce.com/superhive-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/superhive-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Superhive Seller Management | Blender Addons & Assets",
    description: "Superhive seller management for Blender addons, assets and shaders: version updates, GPL-honest licensing, documentation, support, community traffic and creator revenue share.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Superhive Seller Management | Blender Addons & Assets",
    description: "Superhive seller management for Blender addons, assets and shaders: version updates, GPL-honest licensing, documentation, support, community traffic and creator revenue share.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Superhive, exactly?",
    "a": "Superhive is the marketplace formerly known as Blender Market: a specialist store where Blender users buy addons, assets, shaders, Geometry Nodes setups, courses and tools from independent creators. It is a niche audience by design — people arrive already knowing what Blender is and usually what problem they are trying to solve."
  },
  {
    "q": "How does the money generally work?",
    "a": "Expect a creator revenue share under the platform's current terms rather than a flat listing fee, with payment processing and tax handling bundled into how payouts are calculated. Terms and tiers change, so we model your net from the current agreement, not from a percentage quoted in an old forum post."
  },
  {
    "q": "Do I have to worry about the GPL?",
    "a": "Yes, and honestly. Blender is GPL software, and much addon code that hooks into it carries GPL obligations, which limits how far you can restrict redistribution of that code. What you can legitimately sell is the work, updates, documentation, support, convenience and trust. Assets, textures and other non-code content often sit under different licences. We get the licensing wording right per product and never build a business plan on secrecy you do not legally have."
  },
  {
    "q": "How much does Blender version churn matter?",
    "a": "Enormously. A new Blender release can break APIs, node setups and UI assumptions overnight, and buyers judge you on how fast a compatible update appears. Version testing before and after each release is the core operating cost of selling here, not an optional extra."
  },
  {
    "q": "Will Superhive traffic alone sell my addon?",
    "a": "Rarely. The marketplace brings qualified Blender users and handles trust and payment, but the creators who do well also bring their own traffic from YouTube tutorials, Blender Artists, social clips and documentation people find through search. Plan for both, and do not blame the shelf for a product nobody has seen demonstrated."
  },
  {
    "q": "What makes a product page convert here?",
    "a": "A short video showing the result in the first seconds, honest compatibility information, clear installation steps, real renders rather than promises, and documentation that answers the questions buyers ask before paying. Blender users are technical; vague marketing copy reads as a warning."
  },
  {
    "q": "How should support be handled?",
    "a": "Fast, public where possible, and fed back into the docs. Support questions are your cheapest product research — every repeated question is a missing paragraph, a confusing default or a feature worth building. Unanswered comments on a product page quietly kill sales."
  },
  {
    "q": "Should I also sell direct or elsewhere?",
    "a": "Often, in a deliberate mix. Superhive for the Blender audience and trust, your own store or a creator platform for margin and email ownership, and broader 3D marketplaces where assets travel. Pricing and update promises must stay consistent, or buyers will find the inconsistency for you."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-cube",
    "value": "Blender",
    "label": "Addons, assets, nodes"
  },
  {
    "icon": "fa-solid fa-code-branch",
    "value": "Versioned",
    "label": "Updates every release"
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "value": "GPL-honest",
    "label": "Licensing stated plainly"
  },
  {
    "icon": "fa-solid fa-users",
    "value": "Community",
    "label": "Your traffic counts"
  }
];

const heroChecks = [
  "Compatibility treated as the product: tested against current Blender releases, with supported versions stated plainly and updates shipped before buyers have to ask",
  "GPL and asset licensing worded honestly per product — you sell the work, updates, documentation and support, not restrictions the licence does not give you",
  "Marketplace presence plus your own traffic: tutorials, documentation and community posts that send qualified Blender users to a page that converts"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Broken by a Blender release",
    "body": "A new version lands, the addon errors, and the product page fills with complaints."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Licensing copied from elsewhere",
    "body": "GPL code sold with restrictions the licence does not allow."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "No demonstration video",
    "body": "A tool nobody has seen working, described in adjectives."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Compatibility left vague",
    "body": "Buyers guessing which Blender versions are actually supported."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Documentation as an afterthought",
    "body": "Installation and first use explained only in support replies."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Waiting for marketplace traffic",
    "body": "No tutorials, no community presence, no traffic of your own."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Renders that oversell",
    "body": "Hero images the asset cannot reproduce without hours of work."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Support answered slowly",
    "body": "Questions sitting public and unanswered under the buy button."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Pricing without a model",
    "body": "Revenue share, taxes, refunds and update labour never counted."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "One product, no catalogue",
    "body": "A single addon with no bundles, lite version or follow-up."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Updates shipped silently",
    "body": "Real improvements nobody is told about, so nobody returns."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Channels contradicting each other",
    "body": "Different prices and promises on every store you sell through."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Superhive Store & Product Management",
    "href": "/ecommerce-management/",
    "body": "Creator setup, product pages, pricing and payout economics under current revenue-share terms."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Addon, Asset & Bundle Catalogue",
    "body": "Addons, shaders, Geometry Nodes setups, assets and courses structured with compatibility and licensing per product."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Superhive Search & Discovery",
    "href": "/ecommerce-seo/",
    "body": "Titles, categories and terms Blender users actually search when a workflow hurts."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Launch, Sale & Pricing Management",
    "href": "/ecommerce-ppc/",
    "body": "Launches, marketplace sales and price tests modelled after revenue share and refunds."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Blender Release & Update Timing",
    "body": "Testing and updates planned around Blender releases, not improvised after complaints."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Demo Video & Render Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Short demonstrations, honest renders and documentation imagery that show the result fast."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Product Page Conversion",
    "href": "/conversion-rate-optimization/",
    "body": "Compatibility, installation, licence and support answers placed before the buy decision."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "href": "/ecommerce-marketing/",
    "body": "Net per product after share and support time, and honest routing between Superhive, direct and other 3D stores."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Competing addons and assets by workflow, not by keyword alone",
      "Blender release calendar and API changes that affect you",
      "Revenue share, tax and payout terms, current version"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Content",
    "items": [
      "Result shown in video within the first seconds",
      "Supported Blender versions stated exactly",
      "Installation and first-use steps included",
      "Licence wording correct for code versus assets"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Flagship, lite and bundle offers that make sense",
      "Addons, assets and courses cross-referenced",
      "Changelogs buyers can actually follow",
      "Deprecated products retired honestly"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Support questions turned into documentation",
      "Conversion reviewed by traffic source",
      "Update announcements timed to releases",
      "Dead products repriced, bundled or closed"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Blender version testing before and after releases",
    "Update packaging, changelogs and release notes",
    "Compatibility information kept current on every page"
  ],
  [
    "Support answered fast and fed into the docs",
    "Refunds handled without argument where the product failed",
    "Bug reports reproduced before they are dismissed"
  ],
  [
    "Revenue share, taxes and refunds reconciled",
    "Reporting on net per product and support load",
    "Exceptions — breakages, licence disputes — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Titles in the language of the workflow problem",
    "Categories and tags matched to real Blender use",
    "Compatibility and version terms buyers filter by"
  ],
  [
    "Documentation that search engines can find",
    "Tutorials answering the problem your tool solves",
    "Community posts that help first and sell second"
  ],
  [
    "Competing creators tracked product by product",
    "New Blender features watched for new demand",
    "No keyword stuffing a technical audience will punish"
  ]
];

const paidLists: string[][] = [
  [
    "Marketplace sales and promotions where offered and economical",
    "Price and bundle moves before any spend",
    "Demo content boosted only once it converts organically"
  ],
  [
    "Launches timed to Blender releases and community events",
    "Tutorial and review outreach to Blender creators",
    "Slow products fixed or bundled, not advertised"
  ],
  [
    "Revenue share, refunds and support time in the margin model",
    "Budget split between marketplace, direct and content",
    "Measured on net per product, never on views"
  ]
];

const healthLists: string[][] = [
  [
    "Breakage reports and ratings monitored after each release",
    "Licence and redistribution questions answered correctly",
    "Pirated copies handled without alienating real buyers"
  ],
  [
    "Refunds analysed by cause, with product fixes",
    "Support load tracked per product and version",
    "Security and file integrity of downloads kept clean"
  ],
  [
    "Tax and payout reporting under current platform terms",
    "Policy and revenue-share changes reviewed as they land",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ecommerce-development-hero.webp",
    "alt": "Developer editing code on a laptop screen",
    "title": "Addon development"
  },
  {
    "img": "/images/tiktok-tile-beforeafter.webp",
    "alt": "An artist working on a digital tablet in a studio",
    "title": "Assets & sculpting"
  },
  {
    "img": "/images/ebay-tile-infographic.webp",
    "alt": "Two designers working at monitors showing layout designs in an office",
    "title": "Node setups"
  },
  {
    "img": "/images/blog-ai.webp",
    "alt": "A digital illustration representing artificial intelligence tools",
    "title": "Shaders & renders"
  },
  {
    "img": "/images/marketplace-management-marketing-expansion.webp",
    "alt": "A designer working with a drawing tablet and colour swatches",
    "title": "Demo creative"
  },
  {
    "img": "/images/ecommerce-web-design-hero.webp",
    "alt": "Two people reviewing a design on a desktop screen",
    "title": "Documentation review"
  },
  {
    "img": "/images/our-technology-stack-data-viz.webp",
    "alt": "Screen showing eCommerce performance data visualisation",
    "title": "Sales & support data"
  },
  {
    "img": "/images/how-we-work-rhythm.webp",
    "alt": "Weekly team call running on a laptop from a home workspace",
    "title": "Community & support"
  }
];

const creativeLists: string[][] = [
  [
    "Result demonstrated in the opening seconds of video",
    "Real renders from the asset as sold",
    "Interface and settings shown, not hidden",
    "Before and after where the tool earns it"
  ],
  [
    "Compatibility and version information in the creative",
    "Installation shown once, clearly",
    "Thumbnails readable at marketplace size",
    "No render the buyer cannot reproduce"
  ]
];

const journeyLabels = [
  "Workflow problem",
  "Demo video",
  "Compatibility check",
  "Download & updates"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "The workflow pain named in the first line",
      "Price against comparable tools, with bundles",
      "Lite or trial route where it genuinely helps"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Demo video before feature lists",
      "Honest renders and interface shots",
      "Documentation linked, not promised"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Supported versions and licence stated plainly",
      "Changelog showing the product is alive",
      "Support visibly answered in public"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Installation that works first time",
      "Updates shipped with each Blender release",
      "Buyers told what changed and why it matters"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Build & test",
  "Demo & docs",
  "Launch",
  "Blender release",
  "Update cycle"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Blender Calendar",
    "items": [
      "Releases, conferences, community events and marketplace sales",
      "Compatibility tested before each version lands",
      "Launch content ready while attention is high"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Launch, bundle and sale pricing with floors",
      "Upgrade and cross-grade offers that respect early buyers",
      "Lite versions that lead somewhere real"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Creator Traffic",
    "items": [
      "Tutorials, breakdowns and workflow videos",
      "Blender Artists and community presence",
      "Review copies to creators who will actually use it"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net after revenue share, refunds and support time",
      "Conversion by traffic source and product",
      "Learnings fed into the next update"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Products, compatibility, licensing, documentation and net per product. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Competing tools, workflow demand and a model with update labour in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A release and content calendar, with Superhive, direct and other 3D stores decided per product."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Pages, demos, docs and licence wording fixed before promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Launches, tutorials and community traffic timed to Blender's calendar."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Breakages, support and net monitored weekly, then more products where the model works."
  }
];

const fitRows = [
  {
    "goal": "Survive Blender releases",
    "fit": "Version testing and updates planned around the release calendar."
  },
  {
    "goal": "Get licensing right",
    "fit": "GPL code and asset licences worded honestly, per product."
  },
  {
    "goal": "Convert technical buyers",
    "fit": "Demo first, compatibility plain, documentation linked."
  },
  {
    "goal": "Bring your own traffic",
    "fit": "Tutorials and community content that send qualified users."
  },
  {
    "goal": "Price after the share",
    "fit": "Revenue share, taxes, refunds and support time in the model."
  },
  {
    "goal": "Build a catalogue",
    "fit": "Flagship, lite, bundles and follow-ups instead of one lonely addon."
  },
  {
    "goal": "Cut support load",
    "fit": "Repeated questions turned into docs and better defaults."
  },
  {
    "goal": "Choose the right channel",
    "fit": "Superhive for Blender trust, direct for margin, broader stores where assets travel."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Creator-First Thinking",
    "body": "We run Superhive as a specialist creator marketplace, not as a general web shop."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the GPL",
    "body": "No pretend restrictions or secrecy plans; we sell what the licence lets you sell."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Version Discipline",
    "body": "Compatibility treated as the product, because to buyers it is."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Breakages, support and refunds monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Blender releases planned while testing can still happen."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net per product and support load drive decisions, not views."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after share, taxes and support time — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Marketplace, direct, community and other 3D stores, each used for what it is good at."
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
    "name": "Addon developer",
    "sub": "Superhive — workflow addon",
    "img": "/images/portfolio-hero.webp",
    "alt": "Desk at night with a laptop and lamp overlooking city lights",
    "gallery": "Updates on schedule",
    "challenge": "Every Blender release brought breakage complaints and refunds.",
    "services": "Version testing routine, changelogs and documentation rebuild.",
    "strategy": "Pre-release testing, compatibility stated exactly, update announcements to buyers.",
    "result": "Calmer releases and steadier sales between launches.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Updates"
      },
      {
        "value": "Fewer",
        "label": "Refunds"
      },
      {
        "value": "Cleaner",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Asset creator",
    "sub": "Superhive — assets & shaders",
    "img": "/images/aliexpress-tile-spec.webp",
    "alt": "Designer reviewing brand artwork on a desktop screen",
    "gallery": "Honest renders",
    "challenge": "Beautiful hero images buyers could not reproduce.",
    "services": "Render creative, licensing wording and bundle structure.",
    "strategy": "As-sold renders, licence per product, bundles built around real scenes.",
    "result": "Better conversion and fewer disappointed buyers.",
    "metrics": [
      {
        "value": "Better",
        "label": "Conversion"
      },
      {
        "value": "Clearer",
        "label": "Licences"
      },
      {
        "value": "Stronger",
        "label": "Bundles"
      }
    ]
  },
  {
    "name": "Nodes and tools studio",
    "sub": "Superhive — Geometry Nodes tools",
    "img": "/images/wix-hero.webp",
    "alt": "Wooden desk with a monitor and keyboard in a design workspace",
    "gallery": "Traffic of their own",
    "challenge": "Good tools waiting quietly for marketplace traffic.",
    "services": "Tutorial content, demo videos and channel routing.",
    "strategy": "Workflow videos, community posts, direct store aligned on price and updates.",
    "result": "Qualified traffic arriving already convinced.",
    "metrics": [
      {
        "value": "More",
        "label": "Qualified traffic"
      },
      {
        "value": "Better",
        "label": "Net per product"
      },
      {
        "value": "Clearer",
        "label": "Routing"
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
    <div className="sph-card-head">
      <span className="sph-tile sph-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="sph-list-card">
      <div className="sph-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SuperhiveSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero sph-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Superhive Seller Management</Pill>
              <h1>Superhive Seller Management for Blender Creators</h1>
              <p className="lead">Superhive — the marketplace formerly known as Blender Market — is where Blender users buy addons, assets, shaders, Geometry Nodes setups and courses from independent creators. It is a small, technical, deeply qualified audience: nobody browses here by accident, and nobody is fooled by adjectives. Creators win on compatibility kept current through every Blender release, demos that show the result in seconds, documentation that respects the buyer's intelligence, licensing worded honestly under the GPL, and traffic they bring themselves from tutorials and the community. We manage Superhive like a software product with a storefront, because that is what it is.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sph-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Superhive audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sph-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/squarespace-hero.webp"
                  alt="Two monitors on a wooden desk in a design studio"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="sph-hero-stats">
                {heroStats.map((s) => (
                  <div className="sph-hero-stat" key={s.label}>
                    <span className="sph-hero-stat-icon">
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
      <section className="section sph-page">
        <div className="container">
          <div className="sph-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Superhive seller challenges we solve</h2>
            <p className="lead">Most losses here are version, documentation and traffic problems dressed up as marketing ones. A Blender user will pay fairly for a tool that works in their version and saves an hour; they will not forgive a broken addon, vague compatibility or a licence claim that does not survive reading.</p>
          </div>
          <div className="sph-prob-grid">
            {problems.map((pr) => (
              <article className="sph-prob-card" key={pr.title}>
                <span className="sph-tile sph-tile-orange sph-tile-lg">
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
      <section className="section section-soft sph-page">
        <div className="container">
          <div className="sph-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Superhive services</h2>
            <p className="lead">Eight services in the order this channel judges you: compatibility and licensing, product pages and demos, then launches, community traffic and channel mix.</p>
          </div>
          <div className="sph-services-grid">
            {services.map((sv) => (
              <article className="sph-service-card" key={sv.num}>
                <p className="sph-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="sph-closing">Selling assets more widely too? Compare <Link href="/fab-seller-management/">Fab</Link>, <Link href="/unity-asset-store-seller-management/">Unity Asset Store</Link> and <Link href="/cgtrader-seller-management/">CGTrader</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link> (76 storefronts, 371 consumer marketplaces, 37 B2B).</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft sph-page">
        <div className="container">
          <div className="sph-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Blender creator store management</h2>
            <p className="lead">Daily operations for a creator catalogue — versions tested, updates shipped with changelogs, support answered in public, and payouts reconciled after the revenue share.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="sph-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a Blender-release gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section sph-page">
        <div className="container">
          <div className="sph-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Catalogue, compatibility &amp; licensing optimization</h2>
            <p className="lead">Supported versions, licence and installation are part of the product. In creator software, a small compatibility error is not a conversion leak; it is a refund with a comment attached.</p>
          </div>
          <div className="sph-ops-grid">
            {catalogCards.map((c) => (
              <article className="sph-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sph-closing">On many creator stores we review, the real compatibility knowledge lives in support replies. Putting it on the page is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft sph-page">
        <div className="container">
          <div className="sph-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Superhive search &amp; creator discovery</h2>
            <p className="lead">Discovery starts with a workflow problem. Buyers search the pain, the node, the effect — so titles, categories and documentation matter more than brand copy.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="sph-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>; creator platforms like <Link href="/gumroad-agency/">Gumroad</Link> and <Link href="/payhip-agency/">Payhip</Link> cover the direct side.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  sph-page">
        <div className="container">
          <div className="sph-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Superhive pricing, sales &amp; visibility</h2>
            <p className="lead">Visibility matters less than a demo that convinces and a price modelled after the revenue share. Correct positioning usually beats spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="sph-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, demonstration is the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft sph-page">
        <div className="container">
          <div className="sph-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Demo video, renders &amp; creative</h2>
            <p className="lead">Creative matters most where the result is the product. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="sph-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="sph-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="sph-bullets-card">
            <div className="sph-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="sph-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section sph-page sph-navy">
        <div className="container">
          <div className="sph-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from workflow problem to working tool</h2>
            <p className="lead">Conversion is being the creator whose tool demonstrably works, in the buyer's Blender version, with docs and support that will still be there next release.</p>
          </div>
          <div className="sph-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="sph-journey-item">
                <h4 className="sph-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sph-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sph-conv-grid">
            {conversionCards.map((c) => (
              <article className="sph-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list sph-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="sph-closing sph-closing-navy">A working update shipped on release day is worth more than a discount offered a month later. Reliability quietly out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  sph-page">
        <div className="container">
          <div className="sph-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, licensing &amp; creator performance</h2>
            <p className="lead">The monitoring layer. Breakages, licence disputes, refunds and slow support affect proceeds far more than page views.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section sph-page">
        <div className="container">
          <div className="sph-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Blender releases &amp; launch peaks</h2>
            <p className="lead">The calendar runs on Blender releases, community events and marketplace sales — planned with testing done and demo content ready.</p>
          </div>
          <div className="sph-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="sph-timeline-item">
                <h4 className="sph-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sph-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sph-ops-grid">
            {campaignCards.map((c) => (
              <article className="sph-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sph-closing">Release week is won on compatibility tested weeks earlier, not on patches written during the complaints.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft sph-page">
        <div className="container">
          <div className="sph-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Superhive growth process</h2>
            <p className="lead">Six steps, with compatibility and licensing deliberately first. Promoting a tool that breaks on the current Blender is money spent in the wrong order.</p>
          </div>
          <div className="sph-steps-grid">
            {steps.map((st) => (
              <article className="sph-step-card" key={st.num}>
                <p className="sph-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="sph-closing">Promoting a broken addon only gets it refunded faster. Version truth and documentation come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section sph-page">
        <div className="container">
          <div className="sph-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Superhive services by business goal</h2>
            <p className="lead">Start from the outcome: calmer Blender releases, a catalogue instead of one addon, or traffic of your own.</p>
          </div>
          <div className="sph-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`sph-compare-row${i % 2 === 1 ? " sph-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft sph-page">
        <div className="container">
          <div className="sph-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Superhive</h2>
            <p className="lead">Eight reasons you can check. Ask us which product we would bundle or retire rather than promote, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="sph-why-grid">
            {whyUs.map((w) => (
              <article className="sph-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section sph-page">
        <div className="container">
          <div className="sph-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Superhive results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for addons, assets, shaders and node tools — directional outcomes only, never guaranteed sales, ratings or marketplace placement. Full write-ups on the case studies page.</p>
          </div>
          <div className="sph-case-grid">
            {cases.map((c) => (
              <article className="sph-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="sph-case-sub">{c.sub}</p>
                <Image className="sph-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="sph-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="sph-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="sph-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="sph-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="sph-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="sph-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="sph-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row sph-case-btns">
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
      <section className="section sph-page">
        <div className="container">
          <div className="sph-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Superhive FAQs</h2>
            <p className="lead">Eight questions that come up in most Superhive conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section sph-page final-cta-blue sph-cta">
        <div className="container">
          <h2>Sell Blender tools to people who can read the changelog</h2>
          <p className="lead">Book a Superhive audit. We will review compatibility, GPL and asset licensing, demos, documentation, revenue-share economics and support load, and tell you which products belong here, which belong direct or on broader 3D stores, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row sph-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Superhive audit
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
