import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Steam Seller Management | PC Games & Steam Direct",
  description: "Steam seller management for PC game studios: Steam Direct onboarding, store pages, wishlists, festivals, regional pricing, refunds, reviews and launch planning under current Valve terms.",
  alternates: { canonical: "https://dazzlecommerce.com/steam-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/steam-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Steam Seller Management | PC Games & Steam Direct",
    description: "Steam seller management for PC game studios: Steam Direct onboarding, store pages, wishlists, festivals, regional pricing, refunds, reviews and launch planning under current Valve terms.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Steam Seller Management | PC Games & Steam Direct",
    description: "Steam seller management for PC game studios: Steam Direct onboarding, store pages, wishlists, festivals, regional pricing, refunds, reviews and launch planning under current Valve terms.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do we get a game onto Steam?",
    "a": "Through Steam Direct: developer onboarding, tax and banking details, a per-title submission fee under current terms, store page and build review by Valve. Approval is Valve's decision and timelines are theirs, so we prepare paperwork and builds early rather than promising dates."
  },
  {
    "q": "What does Valve take?",
    "a": "A substantial platform revenue share under current terms, before refunds, taxes, regional pricing effects and your own costs. Terms change and tiers and conditions apply, so we model your game on the agreement you actually sign, not on figures repeated in forums."
  },
  {
    "q": "What actually decides launch success?",
    "a": "The game, then wishlists accumulated before release, capsule art and trailer that communicate in seconds, price, genre fit and timing. Steam amplifies demand that exists; it rarely invents it for an unknown title."
  },
  {
    "q": "Are wishlists really that important?",
    "a": "Yes. They are the closest thing to a launch forecast and they feed launch visibility and notification. A store page live months ahead, festivals, demos and community work exist largely to build them."
  },
  {
    "q": "How do refunds affect us?",
    "a": "Steam's refund policy is generous to players by design, and refunded sales are not revenue. Short games, misleading store pages and rough first hours refund hardest, which is a design and honesty problem before it is a policy complaint."
  },
  {
    "q": "What about regional pricing?",
    "a": "Prices in other currencies and regions need deliberate setting under current tools and guidance, not a single converted number. Too high excludes whole markets; careless lows invite abuse. We review pricing region by region."
  },
  {
    "q": "Can you guarantee featuring or festival placement?",
    "a": "No, and nobody outside Valve can. Festivals, sales events and algorithmic visibility have their own selection and eligibility. We make the game ready, eligible and well presented, and say plainly where the decision sits."
  },
  {
    "q": "What if reviews turn hostile?",
    "a": "Review bombing and genuine anger look similar at first and need different responses. We separate bugs and broken promises from campaigns, fix what is real quickly, communicate like adults and use Valve's tools where they apply."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-layer-group",
    "value": "Wishlists",
    "label": "The launch forecast"
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "value": "Reviewed",
    "label": "Page and build checked"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "Festivals",
    "label": "Demos earn demand"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Refunds",
    "label": "Honesty retains sales"
  }
];

const heroChecks = [
  "Steam Direct onboarding, store page and build review prepared early — approval and timelines remain Valve's, and we never promise either",
  "Wishlists treated as the launch plan: page live months ahead, capsule and trailer tested, festivals and demos used deliberately",
  "Revenue modelled after a substantial platform share under current terms, refunds, taxes and regional pricing — no guaranteed visibility"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Store page live too late",
    "body": "Wishlists expected in the fortnight before launch."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Capsule art that says nothing",
    "body": "A logo on fog, judged beside a hundred clearer games."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Trailer that starts with logos",
    "body": "Gameplay arriving after the viewer has left."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Onboarding left to launch month",
    "body": "Tax, banking and build review discovered under pressure."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Price copied from a bigger game",
    "body": "Scope, genre and reviews ignored in the number."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Regional pricing converted blindly",
    "body": "Whole markets priced out by arithmetic."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Refunds blamed on players",
    "body": "A rough first hour and a store page that oversold it."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Festivals missed entirely",
    "body": "Demo deadlines learned about from other studios."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Launch date against a giant",
    "body": "Releasing into the biggest game of the season."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Tags chosen by vanity",
    "body": "Genre tags that put the game before the wrong players."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Reviews answered in anger",
    "body": "A developer reply that becomes the story."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No post-launch plan",
    "body": "Updates, discounts and community improvised after week one."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Steam Direct & Studio Account Management",
    "body": "Onboarding, tax and banking readiness, title setup and build review preparation under current Valve terms.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Store Page & Build Management",
    "body": "Capsule art, screenshots, trailer order, descriptions, tags, system requirements and localisation choices."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Steam Search & Discovery",
    "body": "Tags, genre positioning and page clarity so the right players and algorithms can place the game.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Wishlist & Paid Campaign Management",
    "body": "Community, creator and paid wishlist campaigns measured on cost per wishlist, not impressions.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Festivals, Demos & Sale Timing",
    "body": "Next Fest style demos, themed festivals, seasonal sales and discount cadence planned a year out."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Capsule, Trailer & Screenshot Creative",
    "body": "Key art that reads at capsule size, gameplay-first trailers and honest screenshots.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Page Conversion & Launch Readiness",
    "body": "First-hour experience, demo quality, price and page honesty that turn wishlists into kept sales.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Platform Choice",
    "body": "Net revenue after share, refunds and regions, and honest routing between Steam, other stores and direct sales.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Genre comparables, prices and review patterns",
      "Festival, sale and competitor release calendars",
      "Direct fee, revenue share and policy terms, current version"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Store Page Content",
    "items": [
      "Capsule art legible at small sizes",
      "Gameplay in the trailer's first seconds",
      "Screenshots that show the real game",
      "Features stated without roadmap fiction"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Base game, editions, DLC and bundles planned",
      "Tags chosen for the players who will love it",
      "Localisation by market evidence",
      "Demo and full game kept in step"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Wishlist velocity by source reviewed",
      "Page conversion tested element by element",
      "Refunds and reviews traced to causes",
      "Discount cadence adjusted on evidence"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Builds, branches and review submissions managed",
    "Store page and capsule updates kept current",
    "Pricing and regional prices reviewed deliberately"
  ],
  [
    "Community hub, news and patch notes maintained",
    "Support questions answered without defensiveness",
    "Refund and review patterns reported honestly"
  ],
  [
    "Revenue reconciled after share, taxes and refunds",
    "Reporting on wishlists, conversion and net",
    "Exceptions — build issues, bombing, abuse — escalated fast"
  ]
];

const organicLists: string[][] = [
  [
    "Accurate genre tags and categories",
    "Capsule and trailer that communicate instantly",
    "Page live long before launch"
  ],
  [
    "Festivals and demos where eligible",
    "Community and creator coverage earned",
    "Updates that give the algorithm news"
  ],
  [
    "Comparable launches and prices watched",
    "Wishlist sources measured, not guessed",
    "No review manipulation or tag baiting"
  ]
];

const paidLists: string[][] = [
  [
    "Paid wishlists only at a cost the price can carry",
    "Genre communities and creators before broad ads",
    "Creative tested at capsule size first"
  ],
  [
    "Campaigns around demos, festivals and launch",
    "Retargeting trailer viewers and demo players",
    "Discounts planned, not panicked into"
  ],
  [
    "Platform share, refunds and regions in the model",
    "Budget split between launch and the long tail",
    "Measured on net revenue, never on clicks"
  ]
];

const healthLists: string[][] = [
  [
    "Build stability and crash reports monitored",
    "Review trends separated into bugs and campaigns",
    "Key reselling and abuse watched and limited"
  ],
  [
    "Refunds analysed by playtime and cause",
    "Patch communication kept prompt and plain",
    "Promises tracked against what shipped"
  ],
  [
    "Tax, payout and regional rules under current terms",
    "Policy and fee changes reviewed as they land",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ecommerce-web-design-clickable-prototype.webp",
    "alt": "Two monitors showing web page designs in a bright studio",
    "title": "Store page on screens"
  },
  {
    "img": "/images/ecommerce-web-design-wireframes.webp",
    "alt": "Monitor showing a page wireframe on a desk with a notebook",
    "title": "Page layout planning"
  },
  {
    "img": "/images/ecommerce-web-design-funnel-analysis.webp",
    "alt": "Laptop showing a bar chart on a desk with a keyboard and coffee",
    "title": "Wishlist funnel"
  },
  {
    "img": "/images/ecommerce-web-design-design-system.webp",
    "alt": "Laptop and phone showing a design interface with colour swatches",
    "title": "Capsule and UI design"
  },
  {
    "img": "/images/tlm-charts.webp",
    "alt": "Hand holding a tablet showing a candlestick chart in front of a laptop",
    "title": "Sales charts"
  },
  {
    "img": "/images/ecommerce-creative-content-hero.webp",
    "alt": "Silhouette of a person adjusting studio lighting against a white backdrop",
    "title": "Trailer studio work"
  },
  {
    "img": "/images/ind-ind-electronics.webp",
    "alt": "Store shelf of headphones, speakers and audio equipment",
    "title": "Headphones and audio"
  },
  {
    "img": "/images/tsb-laptop.webp",
    "alt": "Woman working on a laptop in an office lounge",
    "title": "Community management"
  }
];

const creativeLists: string[][] = [
  [
    "Capsule art readable at the smallest size",
    "Gameplay before logos in every trailer",
    "Screenshots from the real build",
    "Genre and fantasy clear in one glance"
  ],
  [
    "Localised capsules where markets justify it",
    "Demo that represents the full game",
    "Patch and festival art kept on model",
    "No renders passed off as gameplay"
  ]
];

const journeyLabels = [
  "Capsule seen",
  "Page & trailer",
  "Wishlist",
  "Launch & kept"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "A genre promise players understand",
      "Price matched to scope and comparables",
      "Release timed away from giants"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Capsule that survives small sizes",
      "Trailer that shows the game at once",
      "Screenshots without cosmetic fiction"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Honest features and requirements",
      "Demo that tells the truth",
      "Developers who communicate like adults"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Stable build at launch",
      "First hour that earns the second",
      "Updates and discounts on a cadence"
    ]
  }
];

const campaignTimeline = [
  "Page live",
  "Demo",
  "Festival",
  "Launch",
  "First sale",
  "Long tail"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Steam Calendar",
    "items": [
      "Festivals, seasonal sales, themed events",
      "Competitor releases mapped before dates are set",
      "Build review time built into every plan"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Regional prices set deliberately",
      "Launch discount decided on evidence",
      "Sale cadence that trains patience carefully"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Player Traffic",
    "items": [
      "Wishlists from demos and community",
      "Creators who actually play the genre",
      "No bought reviews or wishlist theatre"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Launch",
    "items": [
      "Net after share, refunds and taxes",
      "Review and refund causes fixed in patches",
      "Long-tail sales planned, not hoped for"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Page, build, wishlists and comparables reviewed honestly. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Genre demand, pricing and a revenue model on current Valve terms."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A wishlist, festival and launch calendar with review time included."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Capsule, trailer, tags and demo fixed before traffic is bought."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Festivals, creators and community built toward launch — featuring remains Valve's call."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Reviews, refunds and net revenue monitored, then updates and sales on cadence."
  }
];

const fitRows = [
  {
    "goal": "Get through Steam Direct cleanly",
    "fit": "Onboarding, page and build review prepared without last-minute panic."
  },
  {
    "goal": "Build wishlists before launch",
    "fit": "Page, demo, festivals and community working months ahead."
  },
  {
    "goal": "Make capsule art convert",
    "fit": "Key art and trailers tested at the sizes players see."
  },
  {
    "goal": "Price every region deliberately",
    "fit": "Regional pricing reviewed market by market."
  },
  {
    "goal": "Reduce refunds honestly",
    "fit": "First hour and store page brought into agreement."
  },
  {
    "goal": "Survive hostile reviews",
    "fit": "Real bugs fixed fast, campaigns handled calmly."
  },
  {
    "goal": "Plan the long tail",
    "fit": "Updates, DLC and discount cadence beyond launch week."
  },
  {
    "goal": "Choose the right stores",
    "fit": "Steam first where it fits, other stores and direct where they help."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Game-First Thinking",
    "body": "We run Steam as a demand amplifier, not a vending machine for unknown titles."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Valve",
    "body": "No promised approval, featuring or festival slots; we prepare and say so plainly."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Wishlist Discipline",
    "body": "Demand built months ahead, measured by source."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Reviews, refunds and build health monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Festivals and sales planned while deadlines can still be met."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Conversion and net revenue drive decisions, not impressions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Income after share, refunds and taxes — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Store Capability",
    "body": "Steam, other PC stores and direct sales in one release plan."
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
    "name": "Indie strategy studio",
    "sub": "Steam — launch preparation",
    "img": "/images/artcat-hero.webp",
    "alt": "Laptop showing an online store page on a wooden desk",
    "gallery": "Wishlists with a plan",
    "challenge": "A finished game and a store page nobody had seen.",
    "services": "Capsule rework, tags, demo and festival calendar.",
    "strategy": "Page live early, gameplay-first trailer, genre creators briefed.",
    "result": "A launch with demand already waiting.",
    "metrics": [
      {
        "value": "Earlier",
        "label": "Page"
      },
      {
        "value": "Clearer",
        "label": "Capsule"
      },
      {
        "value": "Steadier",
        "label": "Wishlists"
      }
    ]
  },
  {
    "name": "Small RPG team",
    "sub": "Steam — refunds and reviews",
    "img": "/images/tba-read.webp",
    "alt": "Hands packing a small parcel beside a laptop showing charts",
    "gallery": "First hour fixed",
    "challenge": "Refunds and reviews blaming a confusing opening.",
    "services": "Refund analysis, page honesty and patch communication.",
    "strategy": "Tutorial and store copy brought into agreement, updates on cadence.",
    "result": "Calmer reviews and better-kept sales.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Refunds"
      },
      {
        "value": "Calmer",
        "label": "Reviews"
      },
      {
        "value": "Clearer",
        "label": "Page"
      }
    ]
  },
  {
    "name": "Back-catalogue publisher",
    "sub": "Steam — long tail and pricing",
    "img": "/images/trk-desk.webp",
    "alt": "Calculator, glasses and notebooks on a white desk",
    "gallery": "Regions and sales",
    "challenge": "Old titles at converted prices, discounted at random.",
    "services": "Regional pricing review, bundles and sale cadence.",
    "strategy": "Markets priced deliberately, festivals and updates planned yearly.",
    "result": "A long tail that behaves like income.",
    "metrics": [
      {
        "value": "Fairer",
        "label": "Regions"
      },
      {
        "value": "Planned",
        "label": "Sales"
      },
      {
        "value": "Steadier",
        "label": "Tail"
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
    <div className="stm-card-head">
      <span className="stm-tile stm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="stm-list-card">
      <div className="stm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SteamSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero stm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Steam Seller Management</Pill>
              <h1>Steam Seller Management for PC Game Studios</h1>
              <p className="lead">Steam is where PC games are bought, and also where most of them are quietly ignored. Valve reviews your page and build, takes a substantial revenue share under current terms, refunds players generously and lets algorithms and festivals amplify demand that already exists. Wishlists, capsule art, an honest first hour and release timing decide far more than launch-day hope. We manage Steam Direct onboarding, store pages, festivals, regional pricing and the long tail — without promising approval, featuring or visibility that only Valve controls.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row stm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Steam audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="stm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-web-design-hero.webp"
                  alt="Developers working at desks with monitors and a whiteboard"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="stm-hero-stats">
                {heroStats.map((s) => (
                  <div className="stm-hero-stat" key={s.label}>
                    <span className="stm-hero-stat-icon">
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
      <section className="section stm-page">
        <div className="container">
          <div className="stm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Steam seller challenges we solve</h2>
            <p className="lead">Most launch disappointment is scheduled months earlier: a late page, unreadable capsule, no demo, blind regional pricing and a date chosen against a giant. Steam rarely rescues a game nobody wishlisted.</p>
          </div>
          <div className="stm-prob-grid">
            {problems.map((pr) => (
              <article className="stm-prob-card" key={pr.title}>
                <span className="stm-tile stm-tile-orange stm-tile-lg">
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
      <section className="section section-soft stm-page">
        <div className="container">
          <div className="stm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Steam services</h2>
            <p className="lead">Eight services in the order this platform judges you: onboarding and page, wishlists and festivals, then launch, reviews and the long tail.</p>
          </div>
          <div className="stm-services-grid">
            {services.map((sv) => (
              <article className="stm-service-card" key={sv.num}>
                <p className="stm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="stm-closing">Planning beyond Steam? See <Link href="/platforms/">all 484 platforms we support</Link>, including <Link href="/epic-games-store-seller-management/">Epic Games Store</Link> and <Link href="/itch-io-seller-management/">itch.io management</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft stm-page">
        <div className="container">
          <div className="stm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Steam studio and title management</h2>
            <p className="lead">Daily operations for a live title — builds and branches managed, community answered, pricing reviewed and refund patterns reported honestly.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="stm-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with Valve review and build stability in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section stm-page">
        <div className="container">
          <div className="stm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Store page, tags &amp; catalogue optimization</h2>
            <p className="lead">The page is the pitch, the tags are the shelving and the demo is the evidence. Small inaccuracies here do not leak conversion; they manufacture refunds.</p>
          </div>
          <div className="stm-ops-grid">
            {catalogCards.map((c) => (
              <article className="stm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="stm-closing">On many pages we review, the trailer spends its best seconds on studio logos. Gameplay first is unglamorous and effective.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft stm-page">
        <div className="container">
          <div className="stm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Steam discovery, tags &amp; wishlists</h2>
            <p className="lead">Discovery follows demand signals: accurate tags, wishlist velocity, festival demos and a page players understand in seconds.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="stm-closing">Store discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  stm-page">
        <div className="container">
          <div className="stm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Steam wishlist campaigns &amp; paid support</h2>
            <p className="lead">Paid traffic can buy wishlists at a price; whether your game's price can carry that cost is the whole question. Community and genre creators usually come first.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="stm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, cost per wishlist is the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft stm-page">
        <div className="container">
          <div className="stm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Capsule art, trailers &amp; creative</h2>
            <p className="lead">Players judge a capsule smaller than a postage stamp and a trailer in its first seconds. Eight asset types below — illustrative pool photography of screens and studios, not gameplay or Steam screenshots — in the order they usually matter.</p>
          </div>
          <div className="stm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="stm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="stm-bullets-card">
            <div className="stm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="stm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section stm-page stm-navy">
        <div className="container">
          <div className="stm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from capsule to kept sale</h2>
            <p className="lead">Conversion is a clear genre promise, a fair price, a stable build and a first hour that matches the page. Refunds are conversion running backwards.</p>
          </div>
          <div className="stm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="stm-journey-item">
                <h4 className="stm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right stm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="stm-conv-grid">
            {conversionCards.map((c) => (
              <article className="stm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list stm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="stm-closing stm-closing-navy">A wishlist earned by an honest demo is worth more than three earned by a cinematic. Accuracy retains revenue.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  stm-page">
        <div className="container">
          <div className="stm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, reviews &amp; refund health</h2>
            <p className="lead">The monitoring layer. Crashes, review trends, refund causes and key abuse affect net revenue far more than page views.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section stm-page">
        <div className="container">
          <div className="stm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Festivals, sales &amp; launch peaks</h2>
            <p className="lead">The calendar runs on demos, themed festivals, seasonal sales and competitor releases — planned a year out, with build review time included.</p>
          </div>
          <div className="stm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="stm-timeline-item">
                <h4 className="stm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right stm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="stm-ops-grid">
            {campaignCards.map((c) => (
              <article className="stm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="stm-closing">Launch week is won by wishlists banked months earlier, not by posts written during it.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft stm-page">
        <div className="container">
          <div className="stm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Steam growth process</h2>
            <p className="lead">Six steps, with page and demand deliberately first. Buying traffic to an unreadable capsule is money spent in the wrong order.</p>
          </div>
          <div className="stm-steps-grid">
            {steps.map((st) => (
              <article className="stm-step-card" key={st.num}>
                <p className="stm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="stm-closing">Steam amplifies demand; it does not manufacture it. Wishlists and honesty come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section stm-page">
        <div className="container">
          <div className="stm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Steam services by business goal</h2>
            <p className="lead">Start from the outcome: a clean Steam Direct launch, fewer refunds, or a back catalogue that earns between releases.</p>
          </div>
          <div className="stm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`stm-compare-row${i % 2 === 1 ? " stm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft stm-page">
        <div className="container">
          <div className="stm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Steam</h2>
            <p className="lead">Eight reasons you can check. Ask us what wishlist count your price actually needs, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="stm-why-grid">
            {whyUs.map((w) => (
              <article className="stm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section stm-page">
        <div className="container">
          <div className="stm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Steam results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for indie studios, small teams and back-catalogue publishers — directional outcomes only, never guaranteed approval, featuring, wishlists or sales. Full write-ups on the case studies page.</p>
          </div>
          <div className="stm-case-grid">
            {cases.map((c) => (
              <article className="stm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="stm-case-sub">{c.sub}</p>
                <Image className="stm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="stm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="stm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="stm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="stm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="stm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="stm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="stm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row stm-case-btns">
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
      <section className="section stm-page">
        <div className="container">
          <div className="stm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Steam FAQs</h2>
            <p className="lead">Eight questions that come up in most Steam conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section stm-page final-cta-blue stm-cta">
        <div className="container">
          <h2>Launch to players who were already waiting</h2>
          <p className="lead">Book a Steam audit. We will review onboarding, page and capsule, tags, wishlists, regional pricing, refunds and net revenue under current terms, and tell you what to fix before launch, what to delay, and which two things matter most — whether or not you hire us.</p>
          <div className="btn-row stm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Steam audit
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
