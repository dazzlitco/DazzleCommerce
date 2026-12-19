import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Roblox Seller Management | Experiences & UGC",
  description: "Roblox seller management for experiences and UGC: Robux economics, DevEx eligibility, safety and moderation, IP, discovery, updates and honest earnings planning.",
  alternates: { canonical: "https://dazzlecommerce.com/roblox-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/roblox-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Roblox Seller Management | Experiences & UGC",
    description: "Roblox seller management for experiences and UGC: Robux economics, DevEx eligibility, safety and moderation, IP, discovery, updates and honest earnings planning.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Roblox Seller Management | Experiences & UGC",
    description: "Roblox seller management for experiences and UGC: Robux economics, DevEx eligibility, safety and moderation, IP, discovery, updates and honest earnings planning.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do Robux economics generally work?",
    "a": "Players buy Robux, spend them on passes, products and UGC, and Roblox keeps a large share of most transactions under current terms — often the majority of the original spend once every layer is counted. We model creator net in Robux and in money, never from gross player spend."
  },
  {
    "q": "What is DevEx, and can we use it?",
    "a": "The Developer Exchange lets eligible creators convert earned Robux to real currency at Roblox's rate, subject to age, account, membership, tax and minimum requirements under current rules. Eligibility is Roblox's decision; we prepare accounts and records, never promise approval."
  },
  {
    "q": "Can you guarantee earnings or a hit experience?",
    "a": "No, and neither can anyone honest. The feed is competitive, tastes move weekly, and most experiences earn little. We improve thumbnail, first minute, retention, updates and monetisation — the inputs — and report what actually happens."
  },
  {
    "q": "How strict are safety and moderation?",
    "a": "Strict, and rightly: much of the audience is young. Chat, content, age guidance, advertising and monetisation all sit under community standards and child-safety rules. We build to the rules first and the meta second."
  },
  {
    "q": "Can we use famous characters, brands or music?",
    "a": "Only with rights. Roblox is full of IP complaints waiting to happen, and a takedown at peak is a business-ending event. Original worlds and licensed assets, documented, every time."
  },
  {
    "q": "What decides discovery?",
    "a": "Largely the algorithm reading click-through, play time, retention and return visits, plus search, friends and outside video. Thumbnail honesty and a strong first minute beat every trick, and tricks that mislead children are off the table."
  },
  {
    "q": "UGC items or a full experience?",
    "a": "UGC is a smaller, catalogue-like business with its own fees, review and IP risks; experiences are live services with staff costs. Many creators start with UGC or a small experience and grow on evidence."
  },
  {
    "q": "How often must we update?",
    "a": "Successful experiences update on a rhythm players can feel — often weekly or fortnightly around events. A Roblox game launched and left is a Roblox game forgotten."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-coins",
    "value": "Robux",
    "label": "Platform keeps much"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Young audience",
    "label": "Safety first"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Algorithmic",
    "label": "Retention ranks"
  },
  {
    "icon": "fa-solid fa-rotate",
    "value": "Live service",
    "label": "Updates weekly"
  }
];

const heroChecks = [
  "Robux and DevEx arithmetic modelled in creator net, with the platform's large share, fees and eligibility rules stated plainly and no earnings guaranteed",
  "Safety, moderation, age guidance and IP treated as launch-critical, because much of the audience is children and takedowns are final",
  "Thumbnail, first minute and update rhythm run like a live service, so the algorithm has retention worth surfacing"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Gross Robux mistaken for income",
    "body": "Budgets built on player spend the platform mostly keeps."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "DevEx assumed",
    "body": "Eligibility, tax and minimums discovered after the work."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Thumbnail lies",
    "body": "Clicks the first minute cannot keep, taught to the feed."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "No update rhythm",
    "body": "A launch, then silence, in a weekly platform."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "IP borrowed freely",
    "body": "Characters and music one complaint from takedown."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Monetisation that annoys parents",
    "body": "Pressure mechanics aimed at children, refunded and reported."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Exploits unpatched",
    "body": "Economies ruined while the team builds cosmetics."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Age guidance guessed",
    "body": "Content declarations nobody checked against the game."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "UGC catalogue chaos",
    "body": "Items unpriced, untagged and one logo from removal."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Ads before retention",
    "body": "Bought clicks leaving in under a minute."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Moderation surprises",
    "body": "Chat and content rules learned from enforcement."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No analytics habit",
    "body": "Retention and funnel numbers nobody opens."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Roblox Account & DevEx Readiness",
    "body": "Creator setup, tax and payout records, eligibility preparation under current rules.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Experience & UGC Catalogue Management",
    "body": "Pages, passes, products and UGC items organised, priced and documented."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Discovery & Retention Growth",
    "body": "Thumbnail, first minute and return loops the algorithm can reward.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Monetisation & Ads Management",
    "body": "Passes, products, UGC and platform ads that respect young players.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Update & Event Timing",
    "body": "Weekly rhythm, holidays and seasonal events planned like releases."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Thumbnail & Icon Creative",
    "body": "Icons and thumbnails tested at feed size, honest to the game.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Session Conversion",
    "body": "Onboarding, goals and first purchase designed without pressure tricks.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Creator net per player, and honest comparison with Minecraft, Steam and direct.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Comparable experiences and update rhythms",
      "Safety, IP and monetisation rules, current terms",
      "Robux arithmetic in creator net"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Store Content",
    "items": [
      "Thumbnail that shows the real game",
      "Description and age guidance accurate",
      "First minute that keeps the promise",
      "Passes and products explained plainly"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Experiences, UGC and groups organised",
      "Items tagged and priced coherently",
      "Licences and asset rights documented",
      "Old events archived cleanly"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Retention watched by update",
      "Thumbnails tested, not guessed",
      "Economy tuned against exploits",
      "Dead items repriced or retired"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Updates, pages and items kept in sync",
    "Moderation and safety notices tracked",
    "Tax, payout and DevEx records maintained"
  ],
  [
    "Exploits and bugs triaged as emergencies",
    "Community spaces moderated properly",
    "Known issues communicated in-game"
  ],
  [
    "Robux reconciled after platform share and fees",
    "Reporting on retention and creator net",
    "Exceptions — takedowns, exploits — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Honest thumbnails with strong click-through",
    "Titles and descriptions players search",
    "First minute built for retention"
  ],
  [
    "Update rhythm the feed can notice",
    "Friends and group loops designed in",
    "Outside video routed to the experience"
  ],
  [
    "Comparable hits tracked without copying IP",
    "Seasonal moments entered early",
    "No algorithmic placement promised"
  ]
];

const paidLists: string[][] = [
  [
    "Ads only behind proven retention",
    "Sponsored placements under current rules",
    "Monetisation parents would accept"
  ],
  [
    "Campaigns around updates and holidays",
    "UGC promoted where catalogue allows",
    "Weak experiences fixed, not advertised"
  ],
  [
    "Platform share and fees in every model",
    "Budget split across experiences and UGC",
    "Measured on retained players, never clicks"
  ]
];

const healthLists: string[][] = [
  [
    "Community standards and age rules monitored",
    "Chat and content moderation active",
    "Safety reports answered fast"
  ],
  [
    "IP complaints prevented by documentation",
    "Exploit waves patched and learned from",
    "Child-safety rules reviewed every update"
  ],
  [
    "Tax and DevEx records kept current",
    "Policy and fee changes reviewed as they land",
    "Operational reporting with an exception list"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ecommerce-web-design-design-system.webp",
    "alt": "A laptop and phone showing a design system with colour swatches",
    "title": "Thumbnail system"
  },
  {
    "img": "/images/tlm-studio.webp",
    "alt": "A video studio with a green screen, studio lights and a camera track",
    "title": "Update trailers"
  },
  {
    "img": "/images/ecommerce-web-design-wireframes.webp",
    "alt": "A desktop monitor showing a website wireframe on a desk with a keyboard and notes",
    "title": "First-minute layout"
  },
  {
    "img": "/images/tlm-dashboard.webp",
    "alt": "A laptop on a desk showing a dark analytics dashboard with a world map and charts",
    "title": "Retention analytics"
  },
  {
    "img": "/images/ecommerce-creative-content-short-form-videos.webp",
    "alt": "A phone on a small tripod filming a beach and the sea",
    "title": "Short-form clips"
  },
  {
    "img": "/images/tba-checklist.webp",
    "alt": "A laptop with charts on a desk covered in printed reports and plants",
    "title": "Update checklists"
  },
  {
    "img": "/images/ecommerce-web-design-accessibility-annotations.webp",
    "alt": "Hands typing on a laptop showing an accessibility checklist",
    "title": "Safety & accessibility"
  },
  {
    "img": "/images/ecommerce-web-design-landing-page-kit.webp",
    "alt": "A desktop monitor showing a product landing page on a wooden desk",
    "title": "Event assets"
  }
];

const creativeLists: string[][] = [
  [
    "Thumbnail legible at feed size",
    "Icon and thumbnails honest to the game",
    "Event art that matches the update",
    "UGC items shown as players wear them"
  ],
  [
    "No borrowed characters or logos",
    "Age-appropriate art and language",
    "Localisation where players are",
    "No pressure imagery aimed at children"
  ]
];

const journeyLabels = [
  "Feed click",
  "First minute",
  "Return visit",
  "Fair purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Genre promise made in the thumbnail",
      "Goals visible in the first minute",
      "Prices parents can understand"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Real gameplay, not bait",
      "Onboarding without walls of text",
      "Passes explained plainly"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Safety and moderation visible",
      "Original IP, documented",
      "No pressure mechanics for children"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Updates on a rhythm",
      "Events that reward returning",
      "Exploits patched fast"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Safety ready",
  "Soft launch",
  "Update rhythm",
  "Holiday peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Live Calendar",
    "items": [
      "Weekly updates, school holidays, seasonal events",
      "Builds tested before peaks",
      "Moderation capacity planned"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Economy Mechanics",
    "items": [
      "Passes and products with fair value",
      "UGC pricing reviewed by item",
      "No gambling-style pressure for young players"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Player Traffic",
    "items": [
      "Feed inputs improved honestly",
      "Video and community routed in",
      "No implied Roblox endorsement"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Creator net after platform share",
      "Retention by update and event",
      "Learnings fed into the next cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Safety, retention, monetisation and Robux arithmetic. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Comparable experiences and creator-net economics, with platform share in the model."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "An update and event calendar, with experiences and UGC decided per team."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Moderation, IP, thumbnail and first minute fixed before promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Retention, updates and only then ads, in that order."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Retention, safety notices and creator net monitored weekly, then scale what retains."
  }
];

const fitRows = [
  {
    "goal": "Understand the real arithmetic",
    "fit": "Creator net after the platform's share, in Robux and money."
  },
  {
    "goal": "Prepare for DevEx",
    "fit": "Eligibility, tax and records ready — approval remains Roblox's."
  },
  {
    "goal": "Retain beyond the click",
    "fit": "First minute, goals and update rhythm rebuilt."
  },
  {
    "goal": "Sell UGC without IP trouble",
    "fit": "Original items, documented rights, coherent pricing."
  },
  {
    "goal": "Run events like a studio",
    "fit": "Holidays and updates planned and tested early."
  },
  {
    "goal": "Monetise without angering parents",
    "fit": "Fair passes and products, no pressure tricks."
  },
  {
    "goal": "Survive moderation",
    "fit": "Safety and age rules built in, not bolted on."
  },
  {
    "goal": "Choose the right platform",
    "fit": "Roblox for audience, Minecraft for partners, Steam for ownership."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-gamepad",
    "title": "Platform-First Thinking",
    "body": "We run Roblox as a live, young, algorithmic country, not a store."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Earnings",
    "body": "No guaranteed Robux, DevEx or feed placement; we show the arithmetic."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Safety Discipline",
    "body": "Child safety and moderation treated as the product, because they are."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Takedowns, exploits and notices monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Updates and holidays planned while testing is still possible."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Retention and creator net drive decisions, not clicks."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after platform share and fees — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Roblox, Minecraft, Steam and direct, each used for what it is good at."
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
    "name": "Small experience studio",
    "sub": "Roblox — experience & updates",
    "img": "/images/ecommerce-web-design-hero.webp",
    "alt": "Developers working at monitors in a bright studio office",
    "gallery": "Retention before ads",
    "challenge": "Bought clicks leaving in under a minute.",
    "services": "Thumbnail, first minute and update rhythm.",
    "strategy": "Honest thumbnail, goals in the first minute, weekly updates, ads paused until retention held.",
    "result": "Players who returned, and an algorithm with something to surface.",
    "metrics": [
      {
        "value": "Better",
        "label": "Retention"
      },
      {
        "value": "Steadier",
        "label": "Updates"
      },
      {
        "value": "Cleaner",
        "label": "Economy"
      }
    ]
  },
  {
    "name": "UGC creator",
    "sub": "Roblox — UGC catalogue",
    "img": "/images/ecommerce-web-design-product-template.webp",
    "alt": "A laptop showing an online product page beside a notebook",
    "gallery": "Original items only",
    "challenge": "A catalogue one logo away from removal.",
    "services": "IP clean-up, pricing and catalogue structure.",
    "strategy": "Borrowed designs retired, originals documented, items tagged and priced coherently.",
    "result": "A catalogue that could keep selling without fear.",
    "metrics": [
      {
        "value": "Safer",
        "label": "Catalogue"
      },
      {
        "value": "Clearer",
        "label": "Pricing"
      },
      {
        "value": "Fewer",
        "label": "Removals"
      }
    ]
  },
  {
    "name": "Brand experience",
    "sub": "Roblox — branded world",
    "img": "/images/ecommerce-web-design-developer-handover.webp",
    "alt": "A woman coding on a laptop in a bright office",
    "gallery": "Safety built in",
    "challenge": "A brand world designed like an advert, moderated like an afterthought.",
    "services": "Safety, moderation and live operations.",
    "strategy": "Age-appropriate design, moderated community, events tested before holidays.",
    "result": "A world parents and the platform could both live with.",
    "metrics": [
      {
        "value": "Calmer",
        "label": "Moderation"
      },
      {
        "value": "Firmer",
        "label": "Retention"
      },
      {
        "value": "Clearer",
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
    <div className="rbx-card-head">
      <span className="rbx-tile rbx-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="rbx-list-card">
      <div className="rbx-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function RobloxSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero rbx-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Roblox Seller Management</Pill>
              <h1>Roblox Seller Management for Experiences and UGC Creators</h1>
              <p className="lead">Roblox is less a store than a country: a huge, young audience, experiences competing in an algorithmic home feed, UGC items in a marketplace of their own, and an economy that runs on Robux — of which the platform keeps a large share before a creator sees anything convertible. DevEx can turn earned Robux into real money for eligible creators, but eligibility, rates and rules are Roblox's, earnings are never guaranteed, and safety and moderation are not paperwork when much of the audience is children. We manage Roblox with that arithmetic and that responsibility in front.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row rbx-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Roblox audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="rbx-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/trk-team.webp"
                  alt="A team discussing diagrams on a whiteboard in an office"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="rbx-hero-stats">
                {heroStats.map((s) => (
                  <div className="rbx-hero-stat" key={s.label}>
                    <span className="rbx-hero-stat-icon">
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
      <section className="section rbx-page">
        <div className="container">
          <div className="rbx-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Roblox challenges we solve</h2>
            <p className="lead">Most Roblox disappointment is economics and retention, not building. A fun experience with a weak thumbnail, no update rhythm and monetisation that annoys children will be out-competed by a simpler game run like a live service.</p>
          </div>
          <div className="rbx-prob-grid">
            {problems.map((pr) => (
              <article className="rbx-prob-card" key={pr.title}>
                <span className="rbx-tile rbx-tile-orange rbx-tile-lg">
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
      <section className="section section-soft rbx-page">
        <div className="container">
          <div className="rbx-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Roblox services</h2>
            <p className="lead">Eight services in the order this platform rewards: safety and compliance first, then the experience page, discovery, monetisation and an update cadence players can feel.</p>
          </div>
          <div className="rbx-services-grid">
            {services.map((sv) => (
              <article className="rbx-service-card" key={sv.num}>
                <p className="rbx-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="rbx-closing">Building across game platforms? Compare our <Link href="/minecraft-marketplace-seller-management/">Minecraft Marketplace</Link>, <Link href="/steam-seller-management/">Steam</Link>, <Link href="/itch-io-seller-management/">itch.io</Link> and <Link href="/fourthwall-agency/">Fourthwall</Link> services, or see <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft rbx-page">
        <div className="container">
          <div className="rbx-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Experience and UGC operations management</h2>
            <p className="lead">Daily operations for a live experience — updates shipped, moderation watched, economy tuned, and exploits and bugs treated as emergencies, not backlog.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="rbx-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, rebuilt for a live, young, algorithmic platform.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section rbx-page">
        <div className="container">
          <div className="rbx-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Experience page, items &amp; catalogue optimization</h2>
            <p className="lead">Icon, thumbnails, description, age guidance and in-experience items are the listing. In a feed of thousands, the thumbnail is the whole pitch.</p>
          </div>
          <div className="rbx-ops-grid">
            {catalogCards.map((c) => (
              <article className="rbx-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="rbx-closing">On many experiences we review, the thumbnail promises a game the first minute does not deliver. Closing that gap is safer and better retaining.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft rbx-page">
        <div className="container">
          <div className="rbx-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Roblox discovery &amp; the algorithm</h2>
            <p className="lead">Discovery is algorithmic: click-through, session length, retention and return visits decide who gets shown. We optimise the inputs honestly; nobody controls the feed.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="rbx-closing">The home feed and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>; here, retention is the ranking factor.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  rbx-page">
        <div className="container">
          <div className="rbx-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Monetisation, ads &amp; paid traffic</h2>
            <p className="lead">Game passes, developer products, UGC and platform ads all exist — and all sit under rules about young players. Monetisation that respects parents lasts longer.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="rbx-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, ads only follow proven retention.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft rbx-page">
        <div className="container">
          <div className="rbx-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Thumbnails, icons &amp; creative</h2>
            <p className="lead">Thumbnails and icons carry Roblox. Eight asset types below — illustrative studio and desk photography from our pool, not game screenshots or platform captures — in the order they usually matter.</p>
          </div>
          <div className="rbx-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="rbx-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="rbx-bullets-card">
            <div className="rbx-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="rbx-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section rbx-page rbx-navy">
        <div className="container">
          <div className="rbx-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from click to returning player</h2>
            <p className="lead">Conversion is a click becoming a session, a session becoming a return, and only then a purchase a parent would not regret.</p>
          </div>
          <div className="rbx-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="rbx-journey-item">
                <h4 className="rbx-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right rbx-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="rbx-conv-grid">
            {conversionCards.map((c) => (
              <article className="rbx-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list rbx-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="rbx-closing rbx-closing-navy">A returning player is worth more than a bought click. Retention quietly out-earns advertising on Roblox.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  rbx-page">
        <div className="container">
          <div className="rbx-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Safety, moderation &amp; account health</h2>
            <p className="lead">The monitoring layer. Moderation actions, safety reports, IP complaints and exploit waves can end an experience faster than any competitor.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section rbx-page">
        <div className="container">
          <div className="rbx-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Updates, events &amp; seasonal peaks</h2>
            <p className="lead">The calendar runs on weekly updates, school holidays, seasonal events and platform moments — planned like a live service, because it is one.</p>
          </div>
          <div className="rbx-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="rbx-timeline-item">
                <h4 className="rbx-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right rbx-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="rbx-ops-grid">
            {campaignCards.map((c) => (
              <article className="rbx-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="rbx-closing">Holiday peaks are won on updates tested weeks earlier, not on events coded during them.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft rbx-page">
        <div className="container">
          <div className="rbx-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Roblox growth process</h2>
            <p className="lead">Six steps, with safety and retention deliberately first. Advertising an experience players leave in a minute is money burned politely.</p>
          </div>
          <div className="rbx-steps-grid">
            {steps.map((st) => (
              <article className="rbx-step-card" key={st.num}>
                <p className="rbx-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="rbx-closing">Promoting an experience with a broken first minute only teaches the algorithm to bury it. Retention comes first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section rbx-page">
        <div className="container">
          <div className="rbx-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Roblox services by business goal</h2>
            <p className="lead">Start from the outcome: a first experience that retains, UGC that sells without IP trouble, or a studio catalogue run professionally.</p>
          </div>
          <div className="rbx-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`rbx-compare-row${i % 2 === 1 ? " rbx-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft rbx-page">
        <div className="container">
          <div className="rbx-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Roblox</h2>
            <p className="lead">Eight reasons you can check. Ask us what share of a Robux a creator actually keeps, in general terms — that answer tells you more than a portfolio.</p>
          </div>
          <div className="rbx-why-grid">
            {whyUs.map((w) => (
              <article className="rbx-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section rbx-page">
        <div className="container">
          <div className="rbx-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Roblox results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for experience studios, UGC creators and brands — directional outcomes only, never guaranteed Robux, DevEx approval or algorithmic placement. Full write-ups on the case studies page.</p>
          </div>
          <div className="rbx-case-grid">
            {cases.map((c) => (
              <article className="rbx-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="rbx-case-sub">{c.sub}</p>
                <Image className="rbx-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="rbx-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="rbx-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="rbx-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="rbx-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="rbx-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="rbx-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="rbx-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row rbx-case-btns">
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
      <section className="section rbx-page">
        <div className="container">
          <div className="rbx-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Roblox FAQs</h2>
            <p className="lead">Eight questions that come up in most Roblox conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section rbx-page final-cta-blue rbx-cta">
        <div className="container">
          <h2>Build for players, plan for the platform</h2>
          <p className="lead">Book a Roblox audit. We will review your experience page, retention, monetisation, moderation and IP exposure, UGC catalogue and DevEx readiness, and tell you what the Robux arithmetic really says and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row rbx-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Roblox audit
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
