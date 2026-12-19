import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Epic Games Store Seller Management | Self-Publishing",
  description: "Epic Games Store seller management: self-publishing onboarding and review, store pages, ratings, pricing, sales events and honest discovery planning beside Steam.",
  alternates: { canonical: "https://dazzlecommerce.com/epic-games-store-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/epic-games-store-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Epic Games Store Seller Management | Self-Publishing",
    description: "Epic Games Store seller management: self-publishing onboarding and review, store pages, ratings, pricing, sales events and honest discovery planning beside Steam.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Epic Games Store Seller Management | Self-Publishing",
    description: "Epic Games Store seller management: self-publishing onboarding and review, store pages, ratings, pricing, sales events and honest discovery planning beside Steam.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can any studio self-publish on the Epic Games Store?",
    "a": "Self-publishing is open to developers who set up an organisation, pay the applicable submission fee under current terms and pass Epic's review of the game, page and content. It is a review, not a rubber stamp: ratings, functionality, store assets and policy compliance all get checked."
  },
  {
    "q": "Will Epic offer us an exclusivity deal or a free-game slot?",
    "a": "Possibly, but nobody outside Epic can promise it, and we never will. Exclusivity, free-game placement and major featuring are Epic's commercial decisions. We make your title presentable and your numbers legible; the decision stays theirs."
  },
  {
    "q": "How does the revenue share generally work?",
    "a": "Epic's standard share is generally more developer-favourable than the traditional PC storefront split, and creator and referral programmes can change the effective take under current terms. We model net per unit with refunds, taxes, regional pricing and discount depth included."
  },
  {
    "q": "We built in Unreal Engine — how do royalties interact?",
    "a": "Unreal royalty terms and store revenue share are separate agreements, and selling through Epic's own store can affect how royalty is treated on that revenue under current licences. We flag the interplay for your counsel and finance team rather than giving legal advice ourselves."
  },
  {
    "q": "Is discovery really smaller than Steam?",
    "a": "For most third-party titles, yes — fewer browsing players, less algorithmic surfacing, no equivalent of Steam's review and tag ecosystem. Epic works best as part of a multi-store plan with traffic you generate, not as a discovery engine you wait on."
  },
  {
    "q": "What about age ratings and content rules?",
    "a": "Expect rating requirements, content declarations and policies on things like adult content, gambling mechanics and crypto under current rules. Declaring honestly at submission is far cheaper than a delisting conversation later."
  },
  {
    "q": "How do refunds work?",
    "a": "Players can generally refund within Epic's published window and playtime conditions, with exceptions. Refund rate is a diagnostic: performance problems, misleading pages and broken builds show up there first."
  },
  {
    "q": "Should we launch on Epic and Steam together?",
    "a": "Often yes, if support and build pipelines can carry both without one store getting stale patches. A neglected second storefront with old builds damages reviews everywhere."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gamepad",
    "value": "Self-published",
    "label": "Review, not rubber stamp"
  },
  {
    "icon": "fa-solid fa-percent",
    "value": "Dev-favourable",
    "label": "Share, general terms"
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "value": "Bring traffic",
    "label": "Discovery is thinner"
  },
  {
    "icon": "fa-solid fa-tags",
    "value": "Sale-led",
    "label": "Events move units"
  }
];

const heroChecks = [
  "Self-publishing onboarding done properly: organisation, tax and payout details, ratings, content declarations and a build that passes review first time where possible",
  "Exclusivity, free games and featuring treated as Epic's decisions, never promised — your plan works without them and benefits if they ever arrive",
  "Discovery planned honestly beside Steam, with outside traffic, wishlists and sale events doing the work browsing will not"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Review rejection at launch week",
    "body": "Ratings, assets or declarations left until the date was public."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Waiting for discovery",
    "body": "A page published into thin browsing traffic with no traffic plan."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Steam page photocopied",
    "body": "Features, links and promises that do not exist on Epic."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Capsule art that says nothing",
    "body": "Key art unreadable at the size players actually see it."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Exclusivity assumed",
    "body": "Budgets built on a deal Epic never offered."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Regional prices unexamined",
    "body": "Default conversions pricing whole markets out, or in too cheap."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Stale builds",
    "body": "Steam patched weekly, Epic patched when someone remembers."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Refund spikes unread",
    "body": "Performance problems announced by refunds, not telemetry."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Sale deadlines missed",
    "body": "Discounts and assets submitted after event cut-offs."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Editions and DLC muddled",
    "body": "Offers players cannot compare, upgrades they cannot find."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Achievements and cloud saves skipped",
    "body": "Small absences PC players notice and mention."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Unreal royalty confusion",
    "body": "Store share and engine licence modelled as if one agreement."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Epic Onboarding & Review Management",
    "body": "Organisation setup, submission, ratings, declarations and review responses until the title is live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Product Page & Catalogue Management",
    "body": "Editions, DLC, bundles, requirements and localisation kept accurate as the game changes."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Discovery & Wishlist Growth",
    "body": "Categories, search terms and outside traffic routed to wishlists Epic can activate.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing & Sales Management",
    "body": "Base and regional pricing, discount cadence and sale participation under current rules.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Launch & Update Timing",
    "body": "Releases, major patches and seasonal events sequenced around store deadlines."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Capsule Art & Trailer Creative",
    "body": "Key art, screenshots and trailers that explain the game in seconds.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Store Page Conversion",
    "body": "First screenshot, first paragraph and price anchoring tested like a landing page.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Net per unit by store, and honest routing between Epic, Steam, itch.io and direct.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Comparable titles, prices and sale patterns",
      "Review, rating and content requirements, current terms",
      "Where your players will actually come from"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Store Content",
    "items": [
      "First paragraph that says what the game is",
      "Screenshots of real gameplay, in order",
      "Requirements honest for modest PCs",
      "No features promised that Epic builds lack"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Editions, DLC and bundles that compare cleanly",
      "Achievements, cloud saves and languages declared",
      "Age ratings and content declarations correct",
      "Back catalogue cross-linked sensibly"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Wishlist-to-purchase watched by event",
      "Page revised as updates change the game",
      "Refund causes traced to build or copy",
      "Dead DLC repriced or bundled"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Builds, offers and page kept in sync",
    "Review and policy changes tracked",
    "Payout, tax and organisation details maintained"
  ],
  [
    "Support routes players can actually find",
    "Known issues published before forums find them",
    "Patch parity with your other PC stores"
  ],
  [
    "Revenue reconciled after share, refunds and taxes",
    "Reporting on net per unit and wishlists",
    "Exceptions — rejections, broken builds — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Accurate genres, features and categories",
    "Searchable title and description terms",
    "Localised pages where players are"
  ],
  [
    "Wishlist calls to action in every channel",
    "Sale and event pages entered on time",
    "Updates announced where the store allows"
  ],
  [
    "Comparable launches tracked honestly",
    "Creator and press traffic routed in",
    "No featuring promised or implied"
  ]
];

const paidLists: string[][] = [
  [
    "Spend only behind a converting page",
    "Creator codes and referral terms modelled",
    "Discounts planned, not panicked"
  ],
  [
    "Campaigns around launch, updates and sales",
    "Regional prices checked before promotion",
    "Slow titles bundled, not advertised"
  ],
  [
    "Store share, refunds and taxes in the model",
    "Budget split across Epic, Steam and direct",
    "Measured on net units, never impressions"
  ]
];

const healthLists: string[][] = [
  [
    "Review status and policy notices monitored",
    "Ratings and declarations kept current",
    "Broken builds pulled or patched fast"
  ],
  [
    "Refund patterns analysed by cause",
    "Support complaints logged against versions",
    "IP and licence paperwork in order"
  ],
  [
    "Tax and payout reporting under current rules",
    "Programme and share changes reviewed as they land",
    "Operational reporting with an exception list"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/tlm-studio.webp",
    "alt": "A video studio with a green screen, studio lights and a camera track",
    "title": "Trailer production"
  },
  {
    "img": "/images/ecommerce-web-design-design-system.webp",
    "alt": "A laptop and phone showing a design system with colour swatches",
    "title": "Capsule art system"
  },
  {
    "img": "/images/ecommerce-web-design-wireframes.webp",
    "alt": "A desktop monitor showing a website wireframe on a desk with a keyboard and notes",
    "title": "Product page layout"
  },
  {
    "img": "/images/ecommerce-web-design-clickable-prototype.webp",
    "alt": "Two monitors showing website layouts on a studio desk",
    "title": "Screenshot sequencing"
  },
  {
    "img": "/images/tlm-dashboard.webp",
    "alt": "A laptop on a desk showing a dark analytics dashboard with a world map and charts",
    "title": "Wishlist analytics"
  },
  {
    "img": "/images/ecommerce-web-design-accessibility-annotations.webp",
    "alt": "Hands typing on a laptop showing an accessibility checklist",
    "title": "Accessibility notes"
  },
  {
    "img": "/images/ecommerce-creative-content-short-form-videos.webp",
    "alt": "A phone on a small tripod filming a beach and the sea",
    "title": "Short-form clips"
  },
  {
    "img": "/images/ecommerce-web-design-landing-page-kit.webp",
    "alt": "A desktop monitor showing a product landing page on a wooden desk",
    "title": "Sale landing assets"
  }
];

const creativeLists: string[][] = [
  [
    "Capsule art legible at thumbnail size",
    "Gameplay in the first screenshots, not menus",
    "Trailer hook inside the first seconds",
    "Editions shown without visual trickery"
  ],
  [
    "Localised art where text is baked in",
    "Requirements and accessibility stated plainly",
    "Update art that matches the current build",
    "No screenshot from a build players cannot buy"
  ]
];

const journeyLabels = [
  "Outside traffic",
  "Product page",
  "Wishlist or buy",
  "Sale reminder"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price fair in every region",
      "Editions that compare at a glance",
      "Genre promise made immediately"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Real gameplay first, cinematics later",
      "Trailer that shows the loop",
      "Requirements players can trust"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and declarations honest",
      "Patch parity with other stores",
      "Support that answers"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Wishlists reminded at sale time",
      "Updates shipped like relaunches",
      "Refunds learned from, not resented"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Review ready",
  "Page live",
  "Launch",
  "Sale peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Store Calendar",
    "items": [
      "Launches, major updates, seasonal sales, store events",
      "Builds and discounts approved before deadlines",
      "Support capacity planned for peaks"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Discount depth with a floor and a reason",
      "Regional prices reviewed, not defaulted",
      "Bundles for back catalogue that stops moving"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Player Traffic",
    "items": [
      "Creators, press and community routed to the page",
      "Wishlist pushes before events",
      "No implied Epic endorsement"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net after share, refunds and taxes",
      "Wishlist conversion by event",
      "Learnings fed into the next update"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, page, pricing and realistic traffic. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Comparable titles and share economics, with refunds and regional pricing in the model."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A launch and sale calendar, with Epic, Steam and direct decided per title."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Review, ratings, page and builds fixed before announcements."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Outside traffic, wishlists and sale events, in that order."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Refunds, wishlists and net per unit monitored weekly, then more titles where the model works."
  }
];

const fitRows = [
  {
    "goal": "Pass review first time",
    "fit": "Ratings, declarations, assets and a stable build prepared before submission."
  },
  {
    "goal": "Add a second PC storefront",
    "fit": "Epic beside Steam without stale builds or copied pages."
  },
  {
    "goal": "Stop waiting for discovery",
    "fit": "A traffic plan you control: creators, community, sales."
  },
  {
    "goal": "Price regions properly",
    "fit": "Regional prices reviewed against purchasing power and refunds."
  },
  {
    "goal": "Earn from back catalogue",
    "fit": "Bundles and sale cadence for titles browsing will not find."
  },
  {
    "goal": "Understand Unreal interplay",
    "fit": "Store share and engine licence modelled separately, counsel looped in."
  },
  {
    "goal": "Win sale weeks",
    "fit": "Discounts, assets and builds approved before cut-offs."
  },
  {
    "goal": "Choose the right channel",
    "fit": "Epic for share and events, Steam for discovery, itch.io for community."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-gamepad",
    "title": "Store-First Thinking",
    "body": "We run Epic as a sale-and-events storefront, not as a smaller Steam."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Featuring",
    "body": "No promised exclusivity, free games or banners; we prepare and say so plainly."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Review Discipline",
    "body": "Ratings and declarations treated as launch-critical, because they are."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Refunds, broken builds and policy notices monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Sales and updates planned while approvals are still possible."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net per unit and wishlist conversion drive decisions, not page views."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after share, refunds and taxes — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Epic, Steam, itch.io and direct, each used for what it is good at."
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
    "name": "Indie PC launch",
    "sub": "Epic Games Store — self-published title",
    "img": "/images/ecommerce-web-design-developer-handover.webp",
    "alt": "A woman coding on a laptop in a bright office",
    "gallery": "Review passed cleanly",
    "challenge": "A launch date announced before ratings or review were ready.",
    "services": "Onboarding, declarations, page and build preparation.",
    "strategy": "Submission sequenced early, capsule and trailer rebuilt, wishlist traffic routed in.",
    "result": "A calmer launch and a page that converted the traffic it got.",
    "metrics": [
      {
        "value": "Cleaner",
        "label": "Review"
      },
      {
        "value": "Firmer",
        "label": "Conversion"
      },
      {
        "value": "Calmer",
        "label": "Launch"
      }
    ]
  },
  {
    "name": "Back catalogue studio",
    "sub": "Epic Games Store — catalogue & sales",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "A laptop showing an online store category grid",
    "gallery": "Sales did the work",
    "challenge": "Older titles published and then ignored between discounts.",
    "services": "Regional pricing, bundles and sale cadence.",
    "strategy": "Prices reviewed by region, editions simplified, events entered on time.",
    "result": "Steadier sale revenue without pretending browsing would find them.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Sale revenue"
      },
      {
        "value": "Clearer",
        "label": "Editions"
      },
      {
        "value": "Fewer",
        "label": "Refunds"
      }
    ]
  },
  {
    "name": "Live-service title",
    "sub": "Epic Games Store — updates & DLC",
    "img": "/images/trk-team.webp",
    "alt": "A team discussing diagrams on a whiteboard in an office",
    "gallery": "Patch parity kept",
    "challenge": "Epic builds lagging Steam until players noticed.",
    "services": "Build pipeline, DLC structure and update announcements.",
    "strategy": "One release checklist for every store, DLC repriced, known issues published.",
    "result": "Fewer complaints and updates that landed as events.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Patches"
      },
      {
        "value": "Fewer",
        "label": "Complaints"
      },
      {
        "value": "Clearer",
        "label": "DLC"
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
    <div className="egs-card-head">
      <span className="egs-tile egs-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="egs-list-card">
      <div className="egs-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function EpicGamesStoreSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero egs-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Epic Games Store Seller Management</Pill>
              <h1>Epic Games Store Seller Management for PC Game Studios</h1>
              <p className="lead">The Epic Games Store pairs a large PC audience, built around Fortnite and weekly free games, with self-publishing tools and a revenue share generally friendlier to developers than older storefront norms. What it does not offer most studios is Steam-scale organic discovery. Games here are found because players already know them, because a sale or event surfaces them, or because outside marketing sends people in. We manage onboarding, review, store pages, pricing and events on that honest basis — never on a promised exclusivity cheque or free-game slot, because those are Epic's decisions alone.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row egs-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Epic Games Store audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="egs-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-web-design-hero.webp"
                  alt="Developers working at monitors in a bright studio office"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="egs-hero-stats">
                {heroStats.map((s) => (
                  <div className="egs-hero-stat" key={s.label}>
                    <span className="egs-hero-stat-icon">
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
      <section className="section egs-page">
        <div className="container">
          <div className="egs-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Epic Games Store challenges we solve</h2>
            <p className="lead">Most disappointment on Epic is an expectations problem before it is a marketing one. A generous revenue share of very little traffic is still very little, and a store page copied from Steam without thought wastes the audience that does arrive.</p>
          </div>
          <div className="egs-prob-grid">
            {problems.map((pr) => (
              <article className="egs-prob-card" key={pr.title}>
                <span className="egs-tile egs-tile-orange egs-tile-lg">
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
      <section className="section section-soft egs-page">
        <div className="container">
          <div className="egs-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Epic Games Store services</h2>
            <p className="lead">Eight services in the order this store judges you: onboarding and review first, then the product page, discovery you largely bring yourself, pricing and sales events.</p>
          </div>
          <div className="egs-services-grid">
            {services.map((sv) => (
              <article className="egs-service-card" key={sv.num}>
                <p className="egs-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="egs-closing">Publishing across PC storefronts? Compare our <Link href="/steam-seller-management/">Steam</Link>, <Link href="/itch-io-seller-management/">itch.io</Link> and <Link href="/fab-seller-management/">Fab</Link> services, or see <Link href="/platforms/">all 484 platforms we support</Link> — four hundred and eighty-four in total.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft egs-page">
        <div className="container">
          <div className="egs-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Epic store and release management</h2>
            <p className="lead">Daily operations for an Epic title — builds and offers maintained, ratings watched, support and refunds understood, and every update shipped like a small relaunch.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="egs-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with store review and build discipline in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section egs-page">
        <div className="container">
          <div className="egs-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product page, builds &amp; catalogue optimization</h2>
            <p className="lead">Product page, editions, DLC, achievements and system requirements are the listing. A vague page does not merely convert badly here; with thin browsing traffic, it may never get a second chance.</p>
          </div>
          <div className="egs-ops-grid">
            {catalogCards.map((c) => (
              <article className="egs-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="egs-closing">On many titles we review, the Epic page is a photocopy of the Steam page, down to features Epic players cannot use. Rewriting it for this store is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft egs-page">
        <div className="container">
          <div className="egs-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Epic Games Store discovery &amp; wishlists</h2>
            <p className="lead">Discovery is smaller and more curated than Steam's. Search, categories, sales pages and wishlists matter, but the traffic plan has to start outside the store.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="egs-closing">Store discovery and web search are different disciplines, and here the web half carries real weight. Our methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  egs-page">
        <div className="container">
          <div className="egs-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Pricing, sales &amp; paid traffic</h2>
            <p className="lead">Paid and promotional effort works when the page already converts and the price makes sense in every region. Discounting into a weak page is just a cheaper no.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="egs-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, page conversion before spend is the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft egs-page">
        <div className="container">
          <div className="egs-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Capsule art, trailers &amp; creative</h2>
            <p className="lead">Capsule art and the first seconds of trailer do the selling in a sparse storefront. Eight asset types below — illustrative studio and desk photography from our pool, not game screenshots or platform captures — in the order they usually matter.</p>
          </div>
          <div className="egs-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="egs-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="egs-bullets-card">
            <div className="egs-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="egs-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section egs-page egs-navy">
        <div className="container">
          <div className="egs-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from store visit to library</h2>
            <p className="lead">Conversion is a player who arrived with mild curiosity leaving with the game, or at least a wishlist Epic can remind them about at sale time.</p>
          </div>
          <div className="egs-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="egs-journey-item">
                <h4 className="egs-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right egs-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="egs-conv-grid">
            {conversionCards.map((c) => (
              <article className="egs-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list egs-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="egs-closing egs-closing-navy">A wishlist earned honestly is worth more than a discount nobody saw. Traffic you bring, converted well, quietly out-earns hope.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  egs-page">
        <div className="container">
          <div className="egs-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Review, ratings, refunds &amp; account health</h2>
            <p className="lead">The monitoring layer. Review rejections, rating problems, refund patterns and broken builds cost more than any banner placement earns.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section egs-page">
        <div className="container">
          <div className="egs-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Launches, sales &amp; update peaks</h2>
            <p className="lead">The calendar runs on launch, major updates, seasonal sales and store events — planned with builds tested and discounts approved well before deadlines.</p>
          </div>
          <div className="egs-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="egs-timeline-item">
                <h4 className="egs-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right egs-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="egs-ops-grid">
            {campaignCards.map((c) => (
              <article className="egs-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="egs-closing">Sale weeks are won on builds and approvals settled weeks earlier, not on a discount submitted during the event.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft egs-page">
        <div className="container">
          <div className="egs-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Epic Games Store growth process</h2>
            <p className="lead">Six steps, with eligibility and review readiness deliberately first. Marketing a game that has not cleared review is money spent in the wrong order.</p>
          </div>
          <div className="egs-steps-grid">
            {steps.map((st) => (
              <article className="egs-step-card" key={st.num}>
                <p className="egs-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="egs-closing">Promoting a title still stuck in review only frustrates players faster. Readiness and the page come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section egs-page">
        <div className="container">
          <div className="egs-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Epic Games Store services by business goal</h2>
            <p className="lead">Start from the outcome: a clean self-publishing launch, a second PC storefront beside Steam, or a back catalogue that finally earns in sales.</p>
          </div>
          <div className="egs-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`egs-compare-row${i % 2 === 1 ? " egs-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft egs-page">
        <div className="container">
          <div className="egs-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for the Epic Games Store</h2>
            <p className="lead">Eight reasons you can check. Ask us what we would not promise you about Epic featuring — that answer tells you more than a portfolio.</p>
          </div>
          <div className="egs-why-grid">
            {whyUs.map((w) => (
              <article className="egs-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section egs-page">
        <div className="container">
          <div className="egs-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Epic Games Store results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for indie launches, back catalogues and live-service titles — directional outcomes only, never guaranteed featuring, exclusivity, free-game placement or sales. Full write-ups on the case studies page.</p>
          </div>
          <div className="egs-case-grid">
            {cases.map((c) => (
              <article className="egs-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="egs-case-sub">{c.sub}</p>
                <Image className="egs-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="egs-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="egs-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="egs-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="egs-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="egs-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="egs-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="egs-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row egs-case-btns">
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
      <section className="section egs-page">
        <div className="container">
          <div className="egs-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Epic Games Store FAQs</h2>
            <p className="lead">Eight questions that come up in most Epic Games Store conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section egs-page final-cta-blue egs-cta">
        <div className="container">
          <h2>Launch on Epic with your eyes open</h2>
          <p className="lead">Book an Epic Games Store audit. We will review onboarding readiness, your product page, pricing and regional prices, ratings, refund patterns and where your traffic will realistically come from, and tell you whether Epic belongs in your launch plan now, later, or only as a second storefront — whether or not you hire us.</p>
          <div className="btn-row egs-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Epic Games Store audit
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
