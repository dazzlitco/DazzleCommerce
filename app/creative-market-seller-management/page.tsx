import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Creative Market Seller Management Agency | Fonts, Graphics & Templates",
  description: "Creative Market seller management for independent creators: shop approval readiness, product presentation, licensing clarity, search discovery and launch planning.",
  alternates: { canonical: "https://dazzlecommerce.com/creative-market-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/creative-market-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Creative Market Seller Management Agency | Fonts, Graphics & Templates",
    description: "Creative Market seller management for independent creators: shop approval readiness, product presentation, licensing clarity, search discovery and launch planning.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Creative Market Seller Management Agency | Fonts, Graphics & Templates",
    description: "Creative Market seller management for independent creators: shop approval readiness, product presentation, licensing clarity, search discovery and launch planning.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone open a Creative Market shop?",
    "a": "No — shops are reviewed and approved, and product quality and presentation standards apply. We prepare a cohesive launch catalogue and application so you present credibly, but acceptance and timing sit with Creative Market and cannot be guaranteed."
  },
  {
    "q": "How do earnings and fees work?",
    "a": "Creators earn a share of each licensed sale after the platform's cut, and the exact split and any terms depend on current Creative Market policy. We model net earnings per product and licence type before pricing, rather than quoting generic percentages that may have changed."
  },
  {
    "q": "How does licensing work for buyers?",
    "a": "Buyers purchase a licence to use the asset — typically personal, commercial or extended tiers with different permitted uses — rather than owning the work. Clear, plain-language licence explanation on the product page is one of the strongest conversion levers we see."
  },
  {
    "q": "What categories fit Creative Market best?",
    "a": "Production-ready assets designers buy repeatedly: fonts, graphics, templates, themes and add-ons with a clear niche and audience. Saturated generic bundles struggle; a defined style or use case wins."
  },
  {
    "q": "Why are my products visible but not selling?",
    "a": "Usually proof: previews that do not show the asset in finished work, missing file inventories, or licence confusion. Designers buy tools they can trust in a client project tomorrow."
  },
  {
    "q": "Who handles support and updates?",
    "a": "You do, as the creator — pre-sale questions, file issues and version updates. We coordinate support standards and documentation so questions get answered quickly and listings stay current."
  },
  {
    "q": "Who owns the shop and catalogue?",
    "a": "You do, always. The shop, products, followers and sales history sit with you. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Creative Market alongside my own store?",
    "a": "Yes. One catalogue can serve both, with pricing, bundles and exclusivity planned so channels complement rather than undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-badge-check",
    "value": "Approved",
    "label": "Creator shops"
  },
  {
    "icon": "fa-solid fa-file-arrow-down",
    "value": "Digital",
    "label": "Licensed downloads"
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "value": "Higher",
    "label": "Product discovery"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Steadier",
    "label": "Catalogue sales"
  }
];

const heroChecks = [
  "Honest approval model first: Creative Market reviews shops and products, so we prepare a credible application and launch catalogue — acceptance sits with the platform",
  "Licensing explained plainly on every product, so buyers know what personal, commercial and extended use actually allows",
  "Previews, file inventories and compatibility detail treated as the product page's real job: proving the download is production-ready"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Shop approval rejected",
    "body": "A thin application with no cohesive catalogue or presentation standard, declined without a clear path back."
  },
  {
    "icon": "fa-solid fa-images",
    "title": "Previews that undersell",
    "body": "A few flat screenshots beside competitors showing the asset in real projects, specimens and use cases."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Licensing confusion",
    "body": "Buyers unsure what commercial use allows, so they buy from a creator who explains it clearly."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "File lists incomplete",
    "body": "No clear inventory of formats, sizes, layers or software versions, so buyers assume the worst."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Tags nobody searches",
    "body": "Creator vocabulary instead of the project, style and software terms designers type."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Me-too products",
    "body": "Another generic bundle in a saturated category, with no niche, audience or point of view."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Launch-and-vanish rhythm",
    "body": "One product drop, then silence for months while the catalogue goes stale."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Support questions unanswered",
    "body": "Pre-sale and post-sale questions answered slowly, denting trust in a tools marketplace."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No bundle strategy",
    "body": "Products sold only singly while competitors package suites and raise basket value."
  },
  {
    "icon": "fa-solid fa-percent",
    "title": "Discount dependence",
    "body": "Sales only during site-wide promotions because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Piracy and misuse worries",
    "body": "No plan for monitoring misuse or responding when assets appear where they should not."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No product ladder",
    "body": "Freebies, entry products and premium suites unplanned, so new buyers have no path in."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Creative Market Shop Management",
    "body": "Approval readiness, shop presentation and the weekly catalogue rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Product Listing Management",
    "body": "Previews, file inventories, compatibility and licence detail completed to professional standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Creative Market SEO & Discovery",
    "body": "Keyword research for how designers search by project, style and software.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Launches & Off-Site Traffic",
    "body": "Product launches plus social, email and community traffic that does not depend on site search.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Release Calendar Planning",
    "body": "Fonts, graphics and template drops planned around design and seasonal demand."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Preview & Creative Direction",
    "body": "Specimens, in-use mockups and presentation systems that prove production quality.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Bundle Optimization",
    "body": "Suites, bundles and product ladders that turn one download into a toolkit.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sales by product and licence type, plus a route across digital-goods channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from designer search behaviour",
      "Competitor creator and category saturation analysis",
      "Niche and audience gap mapping before building"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with asset type, style and use case up front",
      "Full file inventory — formats, layers, sizes, versions",
      "Licence options explained in plain language",
      "Compatibility and requirements stated before purchase"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Collections grouped the way designers browse projects",
      "Suites and bundles linked as a product ladder",
      "Free and entry products feeding premium offers",
      "Seasonal releases separated from evergreen tools"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sales tracking by product and licence type",
      "Support-question analysis feeding listing fixes",
      "Underperformers re-previewed, re-priced or retired",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Shop management — banner, bio, featured products and collections",
    "Release cadence planned around demand, not spare time",
    "Tag and title maintenance as search trends shift"
  ],
  [
    "Support coordination within marketplace response standards",
    "Product file and version maintenance after updates",
    "Licence question handling with documented answers"
  ],
  [
    "Promotion and sale-event maintenance",
    "Sales reporting by product, category and licence type",
    "Optimization queue prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from designer search behaviour",
    "Title optimization with asset and style terms up front",
    "Tag completeness across project, style and software"
  ],
  [
    "Category and collection placement done properly",
    "Preview quality as a click-through factor in grids",
    "Follower and favourite signals kept healthy"
  ],
  [
    "Price position against comparable creator shops",
    "Seasonal releases refreshed ahead of peak",
    "Competitor tracking across digital-asset marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Sale-event readiness with hero products merchandised first",
    "Launch campaigns built around new releases",
    "Email and social drops timed to the release calendar"
  ],
  [
    "Campaign creative showing assets in finished projects",
    "Bundle offers that raise basket value honestly",
    "Launch support separated from evergreen catalogue activity"
  ],
  [
    "Discount depth modelled against net creator earnings",
    "Channel split across Creative Market and your own store",
    "Promotion measured on net income, not gross sales"
  ]
];

const healthLists: string[][] = [
  [
    "Product status — rejected, flagged or removed listings",
    "Support response time and question themes",
    "Sales and earnings reconciliation by product"
  ],
  [
    "File version and compatibility maintenance",
    "Tag performance and search visibility tracking",
    "Pricing monitoring across comparable shops"
  ],
  [
    "Misuse and piracy monitoring with a response process",
    "Sale-event and release calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ecommerce-web-design-hero.webp",
    "alt": "A web designer presenting a website layout on a large screen",
    "title": "Template & theme previews"
  },
  {
    "img": "/images/can-acq-creative.webp",
    "alt": "A creative professional sketching ideas beside a laptop",
    "title": "Graphics in real projects"
  },
  {
    "img": "/images/careers-life-creative-work.webp",
    "alt": "Designers collaborating around a table with sketches and laptops",
    "title": "Studio process content"
  },
  {
    "img": "/images/blog-ai.webp",
    "alt": "A digital illustration representing artificial intelligence tools",
    "title": "Add-ons & AI-era assets"
  },
  {
    "img": "/images/artcat-hero.webp",
    "alt": "Colourful abstract artwork filling the frame",
    "title": "Illustration & graphics"
  },
  {
    "img": "/images/chkpdp-template.webp",
    "alt": "A product page template layout on a screen",
    "title": "Layout template systems"
  },
  {
    "img": "/images/cmpseo-headless.webp",
    "alt": "A developer workspace with code and design tools",
    "title": "Web & UI assets"
  },
  {
    "img": "/images/portfolio-hero.webp",
    "alt": "A portfolio of design work spread across a desk",
    "title": "Portfolio-grade presentation"
  }
];

const creativeLists: string[][] = [
  [
    "Specimens and character sets for type products",
    "In-use mockups showing finished client work",
    "File inventory and layer-structure graphics",
    "Licence comparison explained visually"
  ],
  [
    "Launch campaign creative for each release",
    "Social-first crops of assets in projects",
    "Creator story and process content for the shop page",
    "Short walkthrough clips for complex templates"
  ]
];

const journeyLabels = [
  "Search or browse",
  "Product page",
  "Licence choice",
  "Repeat buyer"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable creator shops",
      "Product ladder from free to premium suites",
      "Discounting planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Previews that survive grid comparison",
      "File and compatibility detail up front",
      "In-use examples proving production quality"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Responsive pre-sale support",
      "Licence terms in plain language",
      "Updates and version history maintained"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "New releases followers return for",
      "Suites that complete a designer's toolkit",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Create",
  "Preview & list",
  "Launch",
  "Sale event",
  "Post-launch"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Design Calendar",
    "items": [
      "Site sales, holidays and rebrand season planned ahead",
      "Releases built around seasonal asset demand",
      "Production deadlines set before demand, not during it"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Discount and bundle construction with modelled net earnings",
      "Markdown cadence by product, not blanket cuts",
      "Price monitoring across digital-asset rivals"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Social and email traffic scaled for launch windows",
      "Preview and title refresh ahead of peak",
      "New-release support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Launch",
    "items": [
      "Net earnings after platform share and discounts",
      "Repeat-buyer quality from launch cohorts",
      "Learnings fed into the next release plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Approval readiness, catalogue quality, previews, licensing, pricing and support. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Designer keyword research, category analysis, plus a net-earnings model after platform share."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month release plan with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix previews, file detail and licence copy before pushing launches."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Launches and sale events timed to demand, scaled into it."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Sales, support and visibility monitored weekly, then scaling — more categories, or adjacent digital channels."
  }
];

const fitRows = [
  {
    "goal": "Get shop approval and launch",
    "fit": "Application readiness — cohesive catalogue, presentation standard and launch set."
  },
  {
    "goal": "Fix products that do not convert",
    "fit": "Preview rebuild, file inventory and licence clarity."
  },
  {
    "goal": "Improve discovery",
    "fit": "Creative Market SEO plus category placement and tag completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Presentation plus product ladder plus bundles, in that order."
  },
  {
    "goal": "Win site-wide sales",
    "fit": "Hero products, bundles and traffic planned for event windows."
  },
  {
    "goal": "Reduce support burden",
    "fit": "Documented licence and compatibility answers on every listing."
  },
  {
    "goal": "Build a repeat audience",
    "fit": "Follower, email and social rhythm around releases."
  },
  {
    "goal": "Expand across digital channels",
    "fit": "Multi-channel strategy across Creative Market and your own store."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-pen-nib",
    "title": "Creator-Shop Focus",
    "body": "Designers buy production-ready files, and we present products as tools, not inspiration."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Approval",
    "body": "Shop acceptance sits with Creative Market; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Licensing Clarity",
    "body": "Licence options explained in plain language buyers can act on."
  },
  {
    "icon": "fa-solid fa-images",
    "title": "Preview Discipline",
    "body": "Specimens and in-use proof treated as conversion work, not decoration."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Release Calendar Discipline",
    "body": "Launches and sale events planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sales by product and licence type drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net earnings after platform share — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Creative Market alongside your own store, with catalogue and pricing kept in harmony."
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
    "name": "Hollis Type Co.",
    "sub": "Creative Market — display fonts",
    "img": "/images/how-we-work-hero.webp",
    "alt": "A team planning a project around a table with laptops",
    "gallery": "Hollis specimen system",
    "challenge": "Strong typefaces presented with two flat screenshots, no specimen, and licence options buyers could not decode.",
    "services": "Preview system, licensing copy and discovery.",
    "strategy": "Build specimen and in-use previews, rewrite licence explanations, and re-tag around project search terms.",
    "result": "Conversion and full-price sales up, with fewer pre-sale licence questions.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Licence questions"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Fieldnotes Graphics",
    "sub": "Creative Market — illustration packs",
    "img": "/images/ecommerce-seo-hero.webp",
    "alt": "An analyst reviewing search performance charts on screen",
    "gallery": "Fieldnotes bundle ladder",
    "challenge": "Products sold only during site-wide discounts, with no bundles and no release rhythm between sales.",
    "services": "Bundling, release calendar and off-site traffic.",
    "strategy": "Package suites as a product ladder, plan quarterly releases, and build email drops around launches.",
    "result": "Basket value and between-sale revenue improved on the same catalogue.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket value"
      },
      {
        "value": "Steadier",
        "label": "Between-sale sales"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Studio Templateworks",
    "sub": "Creative Market — presentation templates",
    "img": "/images/ecommerce-marketing-hero.webp",
    "alt": "A marketing team reviewing campaign results on a dashboard",
    "gallery": "Templateworks launch rebuild",
    "challenge": "A rejected first shop application and templates with no file inventory or compatibility detail.",
    "services": "Approval readiness, listing rebuild and launch planning.",
    "strategy": "Rebuild the launch catalogue to presentation standard, document files and versions, and plan the first release.",
    "result": "Shop approved and first releases selling with a support burden the studio can sustain.",
    "metrics": [
      {
        "value": "Approved",
        "label": "Shop launch"
      },
      {
        "value": "Higher",
        "label": "Launch sales"
      },
      {
        "value": "Lower",
        "label": "Support load"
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
    <div className="crm-card-head">
      <span className="crm-tile crm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="crm-list-card">
      <div className="crm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function CreativeMarketSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero crm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-pen-nib">Creative Market Seller Management</Pill>
              <h1>Creative Market Seller Management for Independent Creators</h1>
              <p className="lead">Creative Market is a marketplace for ready-to-use design assets — fonts, graphics, templates, themes and add-ons from independent creators, bought by designers who need production-ready files, not inspiration. Shops are approved rather than simply opened, products are licensed rather than shipped, and buyers judge quality from previews, file lists and licence clarity. We help creators get approved, present products like professional tools, and build a catalogue that sells between launches.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row crm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Creative Market audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="crm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-creative-content-hero.webp"
                  alt="A creative team reviewing design work and brand materials together"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="crm-hero-stats">
                {heroStats.map((s) => (
                  <div className="crm-hero-stat" key={s.label}>
                    <span className="crm-hero-stat-icon">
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
      <section className="section crm-page">
        <div className="container">
          <div className="crm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Creative Market seller challenges we solve</h2>
            <p className="lead">Most Creative Market shops stall before marketing even matters: a weak approval application, previews that hide the product's value, unclear licensing, and a catalogue with no launch rhythm.</p>
          </div>
          <div className="crm-prob-grid">
            {problems.map((pr) => (
              <article className="crm-prob-card" key={pr.title}>
                <span className="crm-tile crm-tile-orange crm-tile-lg">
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
      <section className="section section-soft crm-page">
        <div className="container">
          <div className="crm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Creative Market services</h2>
            <p className="lead">Eight services covering the whole creator-shop operation. On Creative Market, approval, presentation and licensing clarity gate everything else, so that is where the work starts.</p>
          </div>
          <div className="crm-services-grid">
            {services.map((sv) => (
              <article className="crm-service-card" key={sv.num}>
                <p className="crm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="crm-closing">Selling digital products elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft crm-page">
        <div className="container">
          <div className="crm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Release consistency, support responsiveness and catalogue upkeep separate earning shops from dormant ones.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="crm-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Creative Market.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section crm-page">
        <div className="container">
          <div className="crm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because shop approval and buyer trust both judge presentation before a single download sells.</p>
          </div>
          <div className="crm-ops-grid">
            {catalogCards.map((c) => (
              <article className="crm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="crm-closing">On the last few shops we took on, most products never listed their file formats. Adding an inventory is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft crm-page">
        <div className="container">
          <div className="crm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Creative Market search &amp; organic visibility</h2>
            <p className="lead">Creative Market discovery mixes site search, category browsing, curated features and off-site sharing. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="crm-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  crm-page">
        <div className="container">
          <div className="crm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Creative Market advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Creative Market centre on site sales, bundles and traffic you bring yourself — social, email and design communities. Spend is modelled against net earnings after the platform share, not headline price.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="crm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft crm-page">
        <div className="container">
          <div className="crm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Previews are the product demonstration. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="crm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="crm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="crm-bullets-card">
            <div className="crm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="crm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section crm-page crm-navy">
        <div className="container">
          <div className="crm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout or licensing checkout flow, so optimization means everything upstream — and on Creative Market, preview proof, file clarity and licence confidence do much of the selling.</p>
          </div>
          <div className="crm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="crm-journey-item">
                <h4 className="crm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right crm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="crm-conv-grid">
            {conversionCards.map((c) => (
              <article className="crm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list crm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="crm-closing crm-closing-navy">A shop that only sells during site-wide discounts has a presentation problem, not a pricing problem. Full-price visibility is worth more than deeper cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  crm-page">
        <div className="container">
          <div className="crm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Product status, support responsiveness and licence clarity affect buyer trust and shop standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section crm-page">
        <div className="container">
          <div className="crm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Creative Market calendar concentrates around site-wide sales, back-to-school design demand, holiday campaign assets and New Year rebranding. Releases ready ahead of those moments decide a large share of the year.</p>
          </div>
          <div className="crm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="crm-timeline-item">
                <h4 className="crm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right crm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="crm-ops-grid">
            {campaignCards.map((c) => (
              <article className="crm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="crm-closing">Launches are won on preview and catalogue preparation, not launch-day posting. Treating a release as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft crm-page">
        <div className="container">
          <div className="crm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Creative Market growth process</h2>
            <p className="lead">Six steps. Approval readiness, presentation and licensing clarity sit at the front, because nothing else can start until the shop is accepted and products are buyable with confidence.</p>
          </div>
          <div className="crm-steps-grid">
            {steps.map((st) => (
              <article className="crm-step-card" key={st.num}>
                <p className="crm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="crm-closing">Promoting thin product pages harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section crm-page">
        <div className="container">
          <div className="crm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Creative Market services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="crm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`crm-compare-row${i % 2 === 1 ? " crm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft crm-page">
        <div className="container">
          <div className="crm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Creative Market</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="crm-why-grid">
            {whyUs.map((w) => (
              <article className="crm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section crm-page">
        <div className="container">
          <div className="crm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Creative Market results &amp; case studies</h2>
            <p className="lead">Three creator shops with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="crm-case-grid">
            {cases.map((c) => (
              <article className="crm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="crm-case-sub">{c.sub}</p>
                <Image className="crm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="crm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="crm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="crm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="crm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="crm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="crm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="crm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row crm-case-btns">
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
      <section className="section crm-page">
        <div className="container">
          <div className="crm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Creative Market FAQs</h2>
            <p className="lead">Eight questions that come up in most Creative Market conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section crm-page final-cta-blue crm-cta">
        <div className="container">
          <h2>Find out what your catalogue could do on Creative Market</h2>
          <p className="lead">Book a Creative Market audit. We will review approval readiness, catalogue quality, previews, licensing clarity, pricing and support, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row crm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Creative Market audit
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
