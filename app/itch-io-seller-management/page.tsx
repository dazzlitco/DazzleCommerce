import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "itch.io Seller Management | Indie Games & Assets",
  description: "itch.io seller management for indie games and assets: open publishing, creator-set revenue share, jams, bundles, devlogs, payouts, taxes and traffic you bring yourself.",
  alternates: { canonical: "https://dazzlecommerce.com/itch-io-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/itch-io-seller-management/",
    siteName: "Dazzle Commerce",
    title: "itch.io Seller Management | Indie Games & Assets",
    description: "itch.io seller management for indie games and assets: open publishing, creator-set revenue share, jams, bundles, devlogs, payouts, taxes and traffic you bring yourself.",
  },
  twitter: {
    card: "summary_large_image",
    title: "itch.io Seller Management | Indie Games & Assets",
    description: "itch.io seller management for indie games and assets: open publishing, creator-set revenue share, jams, bundles, devlogs, payouts, taxes and traffic you bring yourself.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is publishing on itch.io really open?",
    "a": "Largely yes: creators can publish games, assets, tools, comics and more without a curated approval process, subject to the platform's content rules and payment requirements. Open does not mean unmoderated, and indexing and payment eligibility have their own conditions."
  },
  {
    "q": "How does the revenue share generally work?",
    "a": "Unusually, creators generally choose the percentage itch.io takes, with payment processing costs on top under current terms. Generous share, small traffic: we model net per sale with processor fees, taxes and refunds rather than celebrating the headline."
  },
  {
    "q": "Where does traffic actually come from?",
    "a": "Mostly from you — social posts, devlogs, jams, bundles, streamers, newsletters — plus tags, collections and browsing at the margins. Anyone promising passive itch.io discovery for an unknown game is selling something."
  },
  {
    "q": "Are jams and bundles worth it?",
    "a": "Often, as audience building rather than income. Jams test ideas and earn followers; bundles can pay modestly and put a game in many libraries. Places in notable bundles are organisers' decisions, never guaranteed."
  },
  {
    "q": "What about adult or sensitive content?",
    "a": "Handle it with eyes open. Payment processors have repeatedly tightened rules around adult and sensitive content across platforms, itch.io included, affecting indexing and payments. Declare content honestly, keep backups and alternative channels, and never build a livelihood on one processor's tolerance."
  },
  {
    "q": "How do taxes and payouts work?",
    "a": "Expect a tax interview, payout method setup and withholding rules that depend on where you live, under current terms. Sorting forms before a bundle pays out is far calmer than after."
  },
  {
    "q": "Free, pay-what-you-want, or paid?",
    "a": "Depends on the job: free for jam reach and followers, pay-what-you-want for small finished work, a real price for games and assets with real scope. We price by purpose, not by guilt."
  },
  {
    "q": "itch.io or Steam first?",
    "a": "itch.io to test, build community and sell direct; Steam when the game and audience can use its discovery. Many healthy indies run both, with itch.io as the loyal direct channel."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-door-open",
    "value": "Open",
    "label": "No curated gate"
  },
  {
    "icon": "fa-solid fa-percent",
    "value": "Creator-set",
    "label": "Share, general terms"
  },
  {
    "icon": "fa-solid fa-people-group",
    "value": "Community",
    "label": "Jams and devlogs"
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "value": "Your traffic",
    "label": "Mostly, honestly"
  }
];

const heroChecks = [
  "Project pages built to convert the traffic you bring: cover, GIFs, tags, tidy downloads and a first paragraph that says what the game is",
  "Jams, bundles and devlogs run as an audience system, with bundle places and featuring never promised",
  "Content policy, payment processor risk, taxes and payouts handled plainly — especially for adult or sensitive work, where backups and second channels are not optional"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Published and unannounced",
    "body": "A finished game told to nobody, in a store of millions."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Grey cover, good game",
    "body": "Cover art unreadable at the size browsers see it."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Tags as afterthought",
    "body": "Genre and mechanic tags missing where discovery lives."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Downloads named like folders",
    "body": "Builds players cannot identify by platform or version."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "No devlog, no pulse",
    "body": "A page that looks abandoned three weeks after launch."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing by guilt",
    "body": "Real scope given away, jam experiments priced like products."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Jam games left orphaned",
    "body": "Followers earned in a jam never told about the real game."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Tax forms at payout time",
    "body": "Bundle money waiting on an interview nobody completed."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Processor risk ignored",
    "body": "Adult work dependent on one payment rail's tolerance."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Assets without licences",
    "body": "Asset packs silent on what buyers may actually do."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Broken web builds",
    "body": "The playable demo that does not play."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No second channel",
    "body": "Everything riding on one page, one processor, one policy."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "itch.io Store & Payout Management",
    "body": "Account, tax interview, payout methods, revenue share and page settings kept clean.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Project Page & Catalogue Management",
    "body": "Games, assets, tools and bundles organised with tidy files and licences."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Tags, Jams & Community Growth",
    "body": "Discovery basics plus jam and devlog rhythm that earns followers.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing & Bundle Management",
    "body": "Free, pay-what-you-want, paid, sales and bundles priced by purpose.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Release & Jam Timing",
    "body": "Launches sequenced around jams, bundles and your own devlog calendar."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Cover Art & GIF Creative",
    "body": "Covers, animated GIFs and screenshots that explain a small game fast.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Page Conversion",
    "body": "First screenshot, download clarity and follow prompts tested like a landing page.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Net per sale, and honest routing between itch.io, Steam, Epic and direct.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Comparable games, prices and jam results",
      "Content, indexing and payment rules, current terms",
      "Where your players will actually come from"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Store Content",
    "items": [
      "First paragraph that says what it is",
      "GIFs and screenshots of real play",
      "Controls, length and platforms stated",
      "Licences clear on assets and tools"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Games, assets and experiments separated",
      "Files named by platform and version",
      "Web builds tested where offered",
      "Collections and bundles cross-linked"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Follows and downloads watched by post",
      "Pages revised as games grow up",
      "Dead experiments archived kindly",
      "Learnings carried to the next jam"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Builds, files and pages kept in sync",
    "Comments and support answered",
    "Payout and tax details maintained"
  ],
  [
    "Devlogs published on a rhythm",
    "Known issues stated on the page",
    "Backups of builds and page assets"
  ],
  [
    "Revenue reconciled after share, processing and taxes",
    "Reporting on net per sale and followers",
    "Exceptions — holds, policy notices — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Accurate genre, mechanic and mood tags",
    "Covers that survive thumbnail size",
    "Devlogs search engines can read"
  ],
  [
    "Jams entered with a follow-up plan",
    "Collections and bundles joined sensibly",
    "Streamers and press given clean keys"
  ],
  [
    "Comparable indies tracked honestly",
    "Newsletter and social routed in",
    "No featuring promised or implied"
  ]
];

const paidLists: string[][] = [
  [
    "Adverts only where the maths can work",
    "Bundles and sales before spend",
    "Pay-what-you-want floors thought through"
  ],
  [
    "Campaigns around launches and bundles",
    "Asset packs promoted to developers, not players",
    "Slow experiments left free, not advertised"
  ],
  [
    "Processing, taxes and refunds in the model",
    "Budget split across itch.io, Steam and direct",
    "Measured on net sales and followers"
  ]
];

const healthLists: string[][] = [
  [
    "Content declarations honest and current",
    "Indexing and policy notices monitored",
    "Broken builds fixed or flagged fast"
  ],
  [
    "Processor and payout holds understood early",
    "Backups and alternative channels ready",
    "IP and asset licences in order"
  ],
  [
    "Tax interviews and forms kept current",
    "Policy and processor changes reviewed as they land",
    "Operational reporting with an exception list"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ecommerce-web-design-design-system.webp",
    "alt": "A laptop and phone showing a design system with colour swatches",
    "title": "Cover art system"
  },
  {
    "img": "/images/ecommerce-creative-content-short-form-videos.webp",
    "alt": "A phone on a small tripod filming a beach and the sea",
    "title": "Animated GIFs"
  },
  {
    "img": "/images/ecommerce-web-design-wireframes.webp",
    "alt": "A desktop monitor showing a website wireframe on a desk with a keyboard and notes",
    "title": "Project page layout"
  },
  {
    "img": "/images/tlm-studio.webp",
    "alt": "A video studio with a green screen, studio lights and a camera track",
    "title": "Trailer and clips"
  },
  {
    "img": "/images/tlm-dashboard.webp",
    "alt": "A laptop on a desk showing a dark analytics dashboard with a world map and charts",
    "title": "Download analytics"
  },
  {
    "img": "/images/tba-checklist.webp",
    "alt": "A laptop with charts on a desk covered in printed reports and plants",
    "title": "Jam post-mortems"
  },
  {
    "img": "/images/ecommerce-web-design-landing-page-kit.webp",
    "alt": "A desktop monitor showing a product landing page on a wooden desk",
    "title": "Bundle assets"
  },
  {
    "img": "/images/ecommerce-web-design-accessibility-annotations.webp",
    "alt": "Hands typing on a laptop showing an accessibility checklist",
    "title": "Accessibility notes"
  }
];

const creativeLists: string[][] = [
  [
    "Cover legible at thumbnail size",
    "Gameplay GIFs before menus",
    "Screenshots in the order players care",
    "Asset packs shown in real use"
  ],
  [
    "Controls and length stated plainly",
    "Content warnings where they belong",
    "Devlog images that match the build",
    "No art from a version players cannot download"
  ]
];

const journeyLabels = [
  "Jam or post",
  "Project page",
  "Download or pay",
  "Follow"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price matched to scope",
      "Free where reach is the job",
      "Genre promise made immediately"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "GIFs of real play first",
      "Tidy, named downloads",
      "Length and platforms honest"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Devlogs that show a pulse",
      "Comments answered like a neighbour",
      "Licences and warnings clear"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Followers told about the next game",
      "Jam audiences carried forward",
      "Backups if a processor moves"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Jam or demo",
  "Page ready",
  "Release",
  "Bundle peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Indie Calendar",
    "items": [
      "Jams, bundles, sales, devlog milestones",
      "Pages and builds ready before events",
      "Support capacity for bundle weeks"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Free, pay-what-you-want and paid by purpose",
      "Sale depth with a floor",
      "Bundles for catalogue that needs libraries"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Player Traffic",
    "items": [
      "Community, streamers and press routed in",
      "Devlogs before, not after, launches",
      "No implied platform endorsement"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net after processing and taxes",
      "Followers gained per event",
      "Learnings fed into the next game"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Pages, covers, pricing, payout setup and realistic traffic. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Comparable indies and share economics, with processing and taxes in the model."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A jam, release and bundle calendar, with itch.io, Steam and direct decided per project."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Pages, files, tags and tax forms fixed before announcements."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Jams, devlogs, bundles and community, in that order."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Followers, net per sale and policy notices monitored weekly, then more projects where it works."
  }
];

const fitRows = [
  {
    "goal": "Grow a jam game up",
    "fit": "Page, pricing and devlog rhythm for the finished version."
  },
  {
    "goal": "Sell asset packs steadily",
    "fit": "Licences, previews and developer-facing pages."
  },
  {
    "goal": "Build an audience first",
    "fit": "Jams and free work with a follow-up plan."
  },
  {
    "goal": "Keep a direct channel",
    "fit": "itch.io beside Steam, loyal and high-share."
  },
  {
    "goal": "Survive processor shifts",
    "fit": "Declarations, backups and second channels for sensitive work."
  },
  {
    "goal": "Get paid without drama",
    "fit": "Tax interviews and payout methods sorted early."
  },
  {
    "goal": "Use bundles well",
    "fit": "Pages ready when invitations come, never promised."
  },
  {
    "goal": "Choose the right channel",
    "fit": "itch.io for community, Steam for discovery, Patreon for patrons."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-gamepad",
    "title": "Indie-First Thinking",
    "body": "We run itch.io as a community storefront, not as a failed Steam."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Traffic",
    "body": "No promised discovery, featuring or bundle places; we build audience instead."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Policy Discipline",
    "body": "Content and processor risk named plainly, with backups."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Holds, notices and broken builds monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Jams and bundles planned while pages can still be readied."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Followers and net per sale drive decisions, not page views."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after processing and taxes — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "itch.io, Steam, Epic and direct, each used for what it is good at."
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
    "name": "Jam team grown up",
    "sub": "itch.io — jam game to paid release",
    "img": "/images/ecommerce-web-design-hero.webp",
    "alt": "Developers working at monitors in a bright studio office",
    "gallery": "Audience carried forward",
    "challenge": "A loved jam game relaunched to silence.",
    "services": "Page rebuild, devlogs and follower follow-up.",
    "strategy": "Cover and GIFs remade, jam audience told properly, price matched to scope.",
    "result": "A modest, real launch instead of a quiet upload.",
    "metrics": [
      {
        "value": "More",
        "label": "Followers"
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
    "name": "Asset pack creator",
    "sub": "itch.io — assets & tools",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "A laptop showing an online store category grid",
    "gallery": "Licences made clear",
    "challenge": "Good packs with vague licences and grey covers.",
    "services": "Catalogue, previews and licence clarity.",
    "strategy": "Packs shown in use, bundles priced, developer channels worked.",
    "result": "Steadier asset income between game projects.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Asset sales"
      },
      {
        "value": "Clearer",
        "label": "Licences"
      },
      {
        "value": "Fewer",
        "label": "Questions"
      }
    ]
  },
  {
    "name": "Sensitive-content studio",
    "sub": "itch.io — policy & payouts",
    "img": "/images/ecommerce-web-design-developer-handover.webp",
    "alt": "A woman coding on a laptop in a bright office",
    "gallery": "Backups in place",
    "challenge": "Income riding on one processor and incomplete forms.",
    "services": "Declarations, tax setup and second channels.",
    "strategy": "Content declared honestly, backups kept, direct channel opened.",
    "result": "Less fragile income and no payout panic.",
    "metrics": [
      {
        "value": "Safer",
        "label": "Payouts"
      },
      {
        "value": "Clearer",
        "label": "Policy"
      },
      {
        "value": "Wider",
        "label": "Channels"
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
    <div className="itc-card-head">
      <span className="itc-tile itc-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="itc-list-card">
      <div className="itc-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ItchIoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero itc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">itch.io Seller Management</Pill>
              <h1>itch.io Seller Management for Indie Games and Assets</h1>
              <p className="lead">itch.io is the open door of game publishing: no gatekeeper review for ordinary projects, a revenue share the creator largely sets, and a community built on game jams, devlogs, bundles and strange small games no curated store would stock. The trade is equally clear. Discovery is modest, most traffic is traffic you bring, and payment processors and content policy can move under creators — adult and sensitive work especially — with little warning. We manage itch.io as a community storefront and testing ground, honestly, not as a smaller Steam.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row itc-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an itch.io audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="itc-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-web-design-clickable-prototype.webp"
                  alt="Two monitors showing website layouts on a studio desk"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="itc-hero-stats">
                {heroStats.map((s) => (
                  <div className="itc-hero-stat" key={s.label}>
                    <span className="itc-hero-stat-icon">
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
      <section className="section itc-page">
        <div className="container">
          <div className="itc-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>itch.io challenges we solve</h2>
            <p className="lead">Most itch.io pages fail quietly: a good game, a grey cover, no devlog, no jam, no audience told it exists. Open publishing removes the gate; it does not remove the marketing.</p>
          </div>
          <div className="itc-prob-grid">
            {problems.map((pr) => (
              <article className="itc-prob-card" key={pr.title}>
                <span className="itc-tile itc-tile-orange itc-tile-lg">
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
      <section className="section section-soft itc-page">
        <div className="container">
          <div className="itc-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our itch.io services</h2>
            <p className="lead">Eight services in the order this platform rewards: the project page, community and jams, then pricing, bundles and the payout plumbing underneath.</p>
          </div>
          <div className="itc-services-grid">
            {services.map((sv) => (
              <article className="itc-service-card" key={sv.num}>
                <p className="itc-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="itc-closing">Publishing wider? Compare our <Link href="/steam-seller-management/">Steam</Link>, <Link href="/epic-games-store-seller-management/">Epic Games Store</Link>, <Link href="/payhip-agency/">Payhip</Link> and <Link href="/patreon-agency/">Patreon</Link> services, or see <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft itc-page">
        <div className="container">
          <div className="itc-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Indie store and release management</h2>
            <p className="lead">Daily operations for an indie catalogue — builds and files tidy, devlogs kept, comments answered, payouts and tax forms never left to panic season.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="itc-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, scaled to an indie catalogue and a community.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section itc-page">
        <div className="container">
          <div className="itc-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Project page, files &amp; catalogue optimization</h2>
            <p className="lead">Cover, tags, screenshots, file names and platform builds are the listing. In a store of a million small projects, clarity is the whole shopfront.</p>
          </div>
          <div className="itc-ops-grid">
            {catalogCards.map((c) => (
              <article className="itc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="itc-closing">On many pages we review, the best screenshot is fourth and the download is named like a build folder. Small tidiness converts here.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft itc-page">
        <div className="container">
          <div className="itc-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>itch.io discovery, jams &amp; community</h2>
            <p className="lead">Discovery runs on tags, jams, bundles, collections and the audience you arrive with. Browsing helps at the margins; community does the work.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="itc-closing">Tags and web search are different disciplines, and devlogs feed both. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  itc-page">
        <div className="container">
          <div className="itc-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Pricing, bundles &amp; paid traffic</h2>
            <p className="lead">Pay-what-you-want, bundles and sales are native here. Paid traffic rarely pencils for small games, and we will say so before spending it.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="itc-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, bundles and jams usually beat adverts.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft itc-page">
        <div className="container">
          <div className="itc-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Cover art, GIFs &amp; creative</h2>
            <p className="lead">Cover art and animated GIFs carry an itch.io page. Eight asset types below — illustrative studio and desk photography from our pool, not game screenshots or platform captures — in the order they usually matter.</p>
          </div>
          <div className="itc-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="itc-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="itc-bullets-card">
            <div className="itc-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="itc-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section itc-page itc-navy">
        <div className="container">
          <div className="itc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from devlog to download</h2>
            <p className="lead">Conversion is a curious visitor trusting the page enough to download, pay, or follow you for the next jam game that becomes a real one.</p>
          </div>
          <div className="itc-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="itc-journey-item">
                <h4 className="itc-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right itc-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="itc-conv-grid">
            {conversionCards.map((c) => (
              <article className="itc-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list itc-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="itc-closing itc-closing-navy">A follower earned in a jam is worth more than a discount nobody saw. Community quietly out-earns visibility here.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  itc-page">
        <div className="container">
          <div className="itc-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Content policy, payments &amp; account health</h2>
            <p className="lead">The monitoring layer. Content policy, payment processor rules, tax interviews and payout holds affect indie income more than page views do.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section itc-page">
        <div className="container">
          <div className="itc-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Jams, bundles &amp; release peaks</h2>
            <p className="lead">The calendar runs on jams, bundle invitations, sales and your own release rhythm — planned so each small launch feeds the next.</p>
          </div>
          <div className="itc-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="itc-timeline-item">
                <h4 className="itc-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right itc-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="itc-ops-grid">
            {campaignCards.map((c) => (
              <article className="itc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="itc-closing">Bundle weeks are won on pages tidied weeks earlier, not on covers redrawn during the sale.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft itc-page">
        <div className="container">
          <div className="itc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our itch.io growth process</h2>
            <p className="lead">Six steps, with the page and audience deliberately first. Discounting a game nobody has heard of is arithmetic, not marketing.</p>
          </div>
          <div className="itc-steps-grid">
            {steps.map((st) => (
              <article className="itc-step-card" key={st.num}>
                <p className="itc-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="itc-closing">Promoting a page with a broken download only teaches players to leave. Files and cover come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section itc-page">
        <div className="container">
          <div className="itc-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>itch.io services by business goal</h2>
            <p className="lead">Start from the outcome: a jam game grown up, an asset pack that sells while you sleep, or a direct channel beside Steam.</p>
          </div>
          <div className="itc-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`itc-compare-row${i % 2 === 1 ? " itc-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft itc-page">
        <div className="container">
          <div className="itc-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for itch.io</h2>
            <p className="lead">Eight reasons you can check. Ask us which games should stay free on itch.io and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="itc-why-grid">
            {whyUs.map((w) => (
              <article className="itc-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section itc-page">
        <div className="container">
          <div className="itc-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>itch.io results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for jam teams, asset creators and indie studios — directional outcomes only, never guaranteed featuring, bundle places or sales. Full write-ups on the case studies page.</p>
          </div>
          <div className="itc-case-grid">
            {cases.map((c) => (
              <article className="itc-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="itc-case-sub">{c.sub}</p>
                <Image className="itc-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="itc-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="itc-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="itc-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="itc-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="itc-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="itc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="itc-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row itc-case-btns">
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
      <section className="section itc-page">
        <div className="container">
          <div className="itc-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>itch.io FAQs</h2>
            <p className="lead">Eight questions that come up in most itch.io conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section itc-page final-cta-blue itc-cta">
        <div className="container">
          <h2>Publish openly, promote deliberately</h2>
          <p className="lead">Book an itch.io audit. We will review your project pages, covers, tags, pricing, jam and bundle history, payout and tax setup, and tell you what belongs here, what belongs on Steam, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row itc-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an itch.io audit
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
