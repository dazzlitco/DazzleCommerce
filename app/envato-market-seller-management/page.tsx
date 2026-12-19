import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Envato Market Seller Management Agency | ThemeForest & CodeCanyon Authors",
  description: "Envato Market author management for ThemeForest, CodeCanyon and more: item approval readiness, exclusivity and author-tier economics, presentation, support and updates.",
  alternates: { canonical: "https://dazzlecommerce.com/envato-market-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/envato-market-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Envato Market Seller Management Agency | ThemeForest & CodeCanyon Authors",
    description: "Envato Market author management for ThemeForest, CodeCanyon and more: item approval readiness, exclusivity and author-tier economics, presentation, support and updates.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Envato Market Seller Management Agency | ThemeForest & CodeCanyon Authors",
    description: "Envato Market author management for ThemeForest, CodeCanyon and more: item approval readiness, exclusivity and author-tier economics, presentation, support and updates.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell on Envato Market?",
    "a": "Authors can join, but items are reviewed against quality and presentation standards before listing, and rejection is common for thin or derivative work. We prepare submissions properly, but acceptance and timing sit with Envato reviewers and cannot be guaranteed."
  },
  {
    "q": "How do author earnings, tiers and exclusivity work?",
    "a": "Authors earn a share of each licence sale; the rate generally depends on whether you sell exclusively on Envato and on your author tier, which rises with sales volume, and buyer fees also apply. Exact rates and thresholds change, so we model net earnings from current published terms before any exclusivity decision."
  },
  {
    "q": "Should I sell exclusively on Envato?",
    "a": "Only if the higher exclusive earnings rate outweighs what the same items could earn elsewhere. That is a maths question about your catalogue and channels, not a default — we model both routes with your actual numbers."
  },
  {
    "q": "What do buyers expect after purchase?",
    "a": "Working files, clear documentation, compatibility updates and responsive support within the support terms offered. Ratings reflect that experience, and ratings drive future visibility, so post-sale care is marketing."
  },
  {
    "q": "Why are my items visible but not selling?",
    "a": "Usually proof: demos that load slowly or show placeholder content, unclear compatibility, or ratings that make buyers hesitate. Buyers compare against authors who demonstrate the finished result."
  },
  {
    "q": "Who handles support and updates?",
    "a": "You do, as the author. We coordinate support standards, documentation and update planning so questions get answered quickly and compatibility fixes ship before complaints."
  },
  {
    "q": "Who owns the author account and catalogue?",
    "a": "You do, always. The account, items, ratings and sales history sit with you. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Envato alongside my own store?",
    "a": "Yes, subject to exclusivity: non-exclusive items can generally sell elsewhere, exclusive items cannot be sold on other marketplaces or your own store under current terms. We plan the catalogue split so channels complement each other legally. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-leaf",
    "value": "Reviewed",
    "label": "Item approval"
  },
  {
    "icon": "fa-solid fa-crown",
    "value": "Tiered",
    "label": "Author earnings"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Protected",
    "label": "Ratings & support"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Steadier",
    "label": "Catalogue sales"
  }
];

const heroChecks = [
  "Honest author economics first: earnings depend on exclusivity, author tier and licence type, so we model net income per sale before pricing or exclusivity decisions",
  "Item presentation built for review and for buyers — live previews, documentation and feature proof, not just screenshots",
  "Support and update discipline that protects ratings, because on Envato yesterday's buyers decide tomorrow's visibility"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Items rejected at review",
    "body": "Submissions that miss quality, originality or presentation standards, with no plan for the resubmission."
  },
  {
    "icon": "fa-solid fa-crown",
    "title": "Exclusivity chosen blind",
    "body": "Exclusive versus non-exclusive decided without modelling earnings rates, tiers and other channels."
  },
  {
    "icon": "fa-solid fa-book-open",
    "title": "Documentation too thin",
    "body": "Buyers cannot install, configure or troubleshoot, so support tickets and refunds replace sales."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Ratings slipping",
    "body": "Slow or defensive support answers turning fixable issues into one-star reviews."
  },
  {
    "icon": "fa-solid fa-images",
    "title": "Previews that undersell",
    "body": "Static screenshots beside competitors with live demos, video walkthroughs and feature tours."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Tags nobody searches",
    "body": "Author vocabulary instead of the platform, framework and use-case terms buyers type."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Updates left too long",
    "body": "Compatibility and security updates delayed until buyers complain publicly."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Me-too items",
    "body": "Another generic theme or script in a saturated category with no niche or differentiator."
  },
  {
    "icon": "fa-solid fa-percent",
    "title": "Discount dependence",
    "body": "Sales only during marketplace promotions because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Pre-sale questions ignored",
    "body": "Buyers asking about features and compatibility, answered late or not at all."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Piracy and licence misuse",
    "body": "No monitoring or response process when items appear on warez sites."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No catalogue ladder",
    "body": "Single items with no bundles, add-ons or follow-up products for happy buyers."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Envato Author Management",
    "body": "Item approval readiness, author profile and the weekly catalogue rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Item Listing Management",
    "body": "Previews, feature lists, compatibility and documentation completed to professional standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Envato SEO & Discovery",
    "body": "Keyword research for how buyers search by platform, framework and use case.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Launches & Off-Site Traffic",
    "body": "Item launches plus community, social and email traffic beyond marketplace search.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Release & Update Planning",
    "body": "New items and compatibility updates planned around platform and seasonal demand."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Preview & Creative Direction",
    "body": "Live demos, walkthrough video and presentation systems that prove the item works.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Bundle Optimization",
    "body": "Add-ons, bundles and catalogue ladders that turn one licence into a toolkit.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Earnings by item, licence and tier, plus exclusivity and channel strategy.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from buyer search behaviour",
      "Competitor author and category saturation analysis",
      "Niche and framework gap mapping before building"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with platform, item type and use case up front",
      "Feature lists mapped to buyer jobs, not code structure",
      "Compatibility, requirements and changelog stated plainly",
      "Licence options explained in plain language"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Portfolio grouped the way buyers browse use cases",
      "Add-ons and bundles linked as a product ladder",
      "Flagship items separated from experiments",
      "Seasonal items separated from evergreen tools"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Earnings tracking by item and licence type",
      "Support-question analysis feeding documentation fixes",
      "Underperformers re-previewed, re-priced or retired",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Author management — profile, portfolio and featured items",
    "Release and update cadence planned, not reactive",
    "Tag and title maintenance as search trends shift"
  ],
  [
    "Support coordination within marketplace response standards",
    "Compatibility and version maintenance after platform updates",
    "Documentation kept current with every release"
  ],
  [
    "Promotion and sale-event maintenance",
    "Earnings reporting by item, licence and author tier",
    "Optimization queue prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from buyer search behaviour",
    "Title optimization with platform and use-case terms up front",
    "Tag completeness across framework, feature and niche"
  ],
  [
    "Category placement done properly",
    "Preview and demo quality as a click-through factor",
    "Ratings and sales history as standing visibility inputs"
  ],
  [
    "Price position against comparable authors",
    "Seasonal items refreshed ahead of peak",
    "Competitor tracking across digital marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Sale-event readiness with flagship items merchandised first",
    "Launch campaigns built around new items and major updates",
    "Community and email drops timed to releases"
  ],
  [
    "Campaign creative showing items in finished projects",
    "Bundle offers that raise basket value honestly",
    "Launch support separated from evergreen catalogue activity"
  ],
  [
    "Discount depth modelled against net author earnings",
    "Exclusivity impact factored into every channel decision",
    "Promotion measured on net income, not gross sales"
  ]
];

const healthLists: string[][] = [
  [
    "Item status — rejected, flagged or removed listings",
    "Ratings, reviews and support response monitoring",
    "Earnings reconciliation by item and licence"
  ],
  [
    "Compatibility and security update tracking",
    "Tag performance and search visibility monitoring",
    "Pricing monitoring across comparable authors"
  ],
  [
    "Piracy and licence-misuse monitoring with a response process",
    "Sale-event and release calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ecommerce-app-development-hero.webp",
    "alt": "A team designing a mobile app interface on screens and sketches",
    "title": "App & UI item previews"
  },
  {
    "img": "/images/our-technology-stack-hero.webp",
    "alt": "A technology workspace with code and system diagrams",
    "title": "Code & plugin presentation"
  },
  {
    "img": "/images/adobe-commerce-hero.webp",
    "alt": "An eCommerce dashboard shown on a laptop screen",
    "title": "Commerce theme demos"
  },
  {
    "img": "/images/bigcommerce-hero.webp",
    "alt": "An online store interface displayed on a desktop monitor",
    "title": "Storefront template previews"
  },
  {
    "img": "/images/shopify-hero.webp",
    "alt": "A merchant reviewing an online store on a laptop",
    "title": "Platform theme presentation"
  },
  {
    "img": "/images/woocommerce-hero.webp",
    "alt": "A WordPress store dashboard on a screen",
    "title": "WordPress item demos"
  },
  {
    "img": "/images/squarespace-hero.webp",
    "alt": "A clean website design presented on a tablet",
    "title": "Website template previews"
  },
  {
    "img": "/images/wix-hero.webp",
    "alt": "A website builder interface with design tools",
    "title": "Builder & template assets"
  }
];

const creativeLists: string[][] = [
  [
    "Live demos that load fast and show real content",
    "Walkthrough video for complex items",
    "Feature graphics mapped to buyer outcomes",
    "Compatibility and requirements shown visually"
  ],
  [
    "Launch campaign creative for each release",
    "Social-first crops of items in finished projects",
    "Author story and process content for the profile",
    "Changelog and update graphics that build trust"
  ]
];

const journeyLabels = [
  "Search or browse",
  "Item page",
  "Licence choice",
  "Support & updates"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable authors",
      "Exclusivity and tier economics modelled",
      "Discounting planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Demos that survive grid comparison",
      "Features and compatibility up front",
      "In-use examples proving production quality"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Responsive, helpful support",
      "Documentation buyers can actually follow",
      "Updates shipped before complaints arrive"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "New items followers return for",
      "Add-ons that complete the toolkit",
      "Quality that earns the second licence"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Build",
  "Review & list",
  "Launch",
  "Sale event",
  "Update cycle"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Marketplace Calendar",
    "items": [
      "Sales, rebuild season and platform updates planned ahead",
      "Releases built around seasonal item demand",
      "Submission deadlines set before demand, not during it"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Discount and bundle construction with modelled net earnings",
      "Markdown cadence by item, not blanket cuts",
      "Price monitoring across digital-marketplace rivals"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Community and email traffic scaled for launch windows",
      "Preview and title refresh ahead of peak",
      "New-item support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Launch",
    "items": [
      "Net earnings after platform share and discounts",
      "Ratings and support load from launch cohorts",
      "Learnings fed into the next release plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Item quality, presentation, documentation, ratings, pricing and exclusivity economics. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Buyer keyword research, category analysis, plus a net-earnings model by tier and licence."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month release and update plan with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix previews, documentation and support process before pushing launches."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Launches and sale events timed to demand, scaled into it."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, earnings and visibility monitored weekly, then scaling — more categories, or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Get items approved and launch",
    "fit": "Submission readiness — quality bar, presentation and documentation."
  },
  {
    "goal": "Fix items that do not convert",
    "fit": "Demo rebuild, feature clarity and compatibility detail."
  },
  {
    "goal": "Improve discovery",
    "fit": "Envato SEO plus category placement and tag completeness."
  },
  {
    "goal": "Decide exclusivity properly",
    "fit": "Earnings modelling across tiers, licences and other channels."
  },
  {
    "goal": "Protect or recover ratings",
    "fit": "Support standards, documentation and update discipline."
  },
  {
    "goal": "Win marketplace sales",
    "fit": "Flagship items, bundles and traffic planned for event windows."
  },
  {
    "goal": "Build a repeat audience",
    "fit": "Follower, email and community rhythm around releases."
  },
  {
    "goal": "Expand across channels",
    "fit": "Exclusivity-aware strategy across Envato and your own store."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-leaf",
    "title": "Author-Focused Operation",
    "body": "Buyers purchase working tools, and we present items as products, not code dumps."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Review",
    "body": "Item acceptance sits with Envato reviewers; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-crown",
    "title": "Tier & Exclusivity Maths",
    "body": "Earnings modelled by exclusivity, author tier and licence before decisions are made."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Support and updates monitored weekly, because ratings gate future visibility."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Release Calendar Discipline",
    "body": "Launches and compatibility updates planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Earnings by item and licence type drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net author earnings after platform share — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Envato alongside your own store, with exclusivity kept in harmony."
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
    "name": "Northbeam Themes",
    "sub": "Envato Market — WordPress themes",
    "img": "/images/elc-specification.webp",
    "alt": "A laptop, mouse and phone laid out on a desk for comparison",
    "gallery": "Northbeam demo rebuild",
    "challenge": "Capable themes with slow demos, thin documentation and ratings dragged down by support delays.",
    "services": "Demo rebuild, documentation and support standards.",
    "strategy": "Rebuild live previews, document setup properly, and set support response standards with templated answers.",
    "result": "Conversion and ratings recovered, with full-price sales steadier between promotions.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Recovered",
        "label": "Ratings"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "PluginForge Studio",
    "sub": "Envato Market — CodeCanyon plugins",
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "gallery": "PluginForge catalogue ladder",
    "challenge": "Single plugins with no add-ons, exclusivity chosen without the maths, and updates shipped only after complaints.",
    "services": "Exclusivity modelling, bundling and update planning.",
    "strategy": "Model tier earnings, package add-ons as a ladder, and plan compatibility updates ahead of platform releases.",
    "result": "Basket value and net earnings per buyer improved on the same core products.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket value"
      },
      {
        "value": "Higher",
        "label": "Net earnings"
      },
      {
        "value": "Fewer",
        "label": "Support escalations"
      }
    ]
  },
  {
    "name": "Motionfield Assets",
    "sub": "Envato Market — video & graphics",
    "img": "/images/home-hero.webp",
    "alt": "A team collaborating around laptops in a bright office",
    "gallery": "Motionfield launch system",
    "challenge": "Rejected first submissions and previews that never showed assets in finished client work.",
    "services": "Approval readiness, preview system and launch planning.",
    "strategy": "Rebuild items to review standard, create in-use preview systems, and plan releases around sale events.",
    "result": "Items approved and launches selling with ratings the studio can sustain.",
    "metrics": [
      {
        "value": "Approved",
        "label": "Item launches"
      },
      {
        "value": "Higher",
        "label": "Launch sales"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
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
    <div className="env-card-head">
      <span className="env-tile env-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="env-list-card">
      <div className="env-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function EnvatoMarketSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero env-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-leaf">Envato Market Seller Management</Pill>
              <h1>Envato Market Seller Management for Authors &amp; Studios</h1>
              <p className="lead">Envato Market — ThemeForest, CodeCanyon, VideoHive, AudioJungle, GraphicRiver and sister marketplaces — is where buyers purchase licensed digital items: website themes, plugins, scripts, video, audio and graphics. Items are reviewed before listing, authors choose exclusive or non-exclusive selling with different earnings rates, and ratings, support and updates decide long-term sales. We help authors get items approved, present them like professional products, and protect the ratings that keep a catalogue earning.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row env-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Envato Market audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="env-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-development-hero.webp"
                  alt="Developers building and reviewing a website on multiple screens"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="env-hero-stats">
                {heroStats.map((s) => (
                  <div className="env-hero-stat" key={s.label}>
                    <span className="env-hero-stat-icon">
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
      <section className="section env-page">
        <div className="container">
          <div className="env-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Envato Market seller challenges we solve</h2>
            <p className="lead">Most Envato authors stall on fundamentals: items rejected at review, exclusivity chosen without the maths, thin documentation, and support that quietly drags ratings — and future sales — down.</p>
          </div>
          <div className="env-prob-grid">
            {problems.map((pr) => (
              <article className="env-prob-card" key={pr.title}>
                <span className="env-tile env-tile-orange env-tile-lg">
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
      <section className="section section-soft env-page">
        <div className="container">
          <div className="env-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Envato Market services</h2>
            <p className="lead">Eight services covering the whole author operation. On Envato Market, approval, presentation and support ratings gate everything else, so that is where the work starts.</p>
          </div>
          <div className="env-services-grid">
            {services.map((sv) => (
              <article className="env-service-card" key={sv.num}>
                <p className="env-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="env-closing">Selling digital products elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft env-page">
        <div className="container">
          <div className="env-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Support responsiveness, update discipline and catalogue upkeep separate earning authors from fading ones.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="env-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Envato Market.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section env-page">
        <div className="container">
          <div className="env-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because item review and buyer trust both judge presentation and documentation before a single licence sells.</p>
          </div>
          <div className="env-ops-grid">
            {catalogCards.map((c) => (
              <article className="env-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="env-closing">On the last few portfolios we took on, most items never stated their compatibility clearly. Adding it is usually free conversion and fewer refunds.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft env-page">
        <div className="container">
          <div className="env-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Envato Market search &amp; organic visibility</h2>
            <p className="lead">Envato discovery mixes marketplace search, category browsing, curated features and off-site sharing. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="env-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  env-page">
        <div className="container">
          <div className="env-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Envato Market advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Envato centre on marketplace sales, bundles and traffic you bring yourself — communities, social and email. Spend is modelled against net author earnings after the platform share and tier rate, not headline price.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="env-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft env-page">
        <div className="container">
          <div className="env-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Previews are the product demonstration. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="env-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="env-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="env-bullets-card">
            <div className="env-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="env-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section env-page env-navy">
        <div className="container">
          <div className="env-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout or licensing flow, so optimization means everything upstream — and on Envato, demo proof, documentation confidence and ratings do much of the selling.</p>
          </div>
          <div className="env-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="env-journey-item">
                <h4 className="env-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right env-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="env-conv-grid">
            {conversionCards.map((c) => (
              <article className="env-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list env-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="env-closing env-closing-navy">An author who only sells during marketplace discounts has a presentation and ratings problem, not a pricing problem. Full-price visibility is worth more than deeper cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  env-page">
        <div className="container">
          <div className="env-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, support responsiveness and item status affect buyer trust and marketplace standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section env-page">
        <div className="container">
          <div className="env-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Envato calendar concentrates around marketplace sales, Black Friday, New Year website rebuilds and platform update cycles. Releases and updates ready ahead of those moments decide a large share of the year.</p>
          </div>
          <div className="env-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="env-timeline-item">
                <h4 className="env-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right env-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="env-ops-grid">
            {campaignCards.map((c) => (
              <article className="env-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="env-closing">Launches are won on demo, documentation and review preparation, not launch-day posting. Treating a release as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft env-page">
        <div className="container">
          <div className="env-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Envato Market growth process</h2>
            <p className="lead">Six steps. Approval readiness, presentation and support systems sit at the front, because nothing else can start until items are accepted and buyable with confidence.</p>
          </div>
          <div className="env-steps-grid">
            {steps.map((st) => (
              <article className="env-step-card" key={st.num}>
                <p className="env-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="env-closing">Promoting poorly documented items harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section env-page">
        <div className="container">
          <div className="env-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Envato Market services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="env-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`env-compare-row${i % 2 === 1 ? " env-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft env-page">
        <div className="container">
          <div className="env-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Envato Market</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="env-why-grid">
            {whyUs.map((w) => (
              <article className="env-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section env-page">
        <div className="container">
          <div className="env-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Envato Market results &amp; case studies</h2>
            <p className="lead">Three authors with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="env-case-grid">
            {cases.map((c) => (
              <article className="env-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="env-case-sub">{c.sub}</p>
                <Image className="env-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="env-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="env-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="env-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="env-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="env-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="env-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="env-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row env-case-btns">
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
      <section className="section env-page">
        <div className="container">
          <div className="env-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Envato Market FAQs</h2>
            <p className="lead">Eight questions that come up in most Envato Market conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section env-page final-cta-blue env-cta">
        <div className="container">
          <h2>Find out what your catalogue could do on Envato Market</h2>
          <p className="lead">Book an Envato Market audit. We will review item quality, presentation, documentation, ratings, pricing and exclusivity economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row env-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Envato Market audit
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
