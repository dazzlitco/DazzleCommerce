import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Fanatics Live Seller Management | Live Collectibles & Cards",
  description: "Fanatics Live seller management for live collectibles and cards: approved sellers and breakers, live show operations, breaks and auctions, fulfilment and trust. Approval never promised.",
  alternates: { canonical: "https://dazzlecommerce.com/fanatics-live-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/fanatics-live-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Fanatics Live Seller Management | Live Collectibles & Cards",
    description: "Fanatics Live seller management for live collectibles and cards: approved sellers and breakers, live show operations, breaks and auctions, fulfilment and trust. Approval never promised.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fanatics Live Seller Management | Live Collectibles & Cards",
    description: "Fanatics Live seller management for live collectibles and cards: approved sellers and breakers, live show operations, breaks and auctions, fulfilment and trust. Approval never promised.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell on Fanatics Live?",
    "a": "No. It is an approved-seller live commerce platform for collectibles, cards and memorabilia, and admission is entirely the platform's decision. We can prepare a credible application and operation; we never promise approval, placement or audience."
  },
  {
    "q": "What do breakers actually do?",
    "a": "Breakers sell spots, teams or packs in a live show, open sealed product on camera and ship what each buyer hit. The entertainment is visible; the sorting, sleeving, labelling and shipping afterwards is where businesses succeed or drown."
  },
  {
    "q": "Is live selling just streaming?",
    "a": "Streaming is the shop window. Product sourcing, show planning, pricing spots, moderating chat, running auctions, fulfilment and chargeback evidence are the business behind it."
  },
  {
    "q": "How do fees generally work?",
    "a": "Expect platform and payment economics under current seller terms, on top of product cost, shipping, supplies and labour. We model a show to net, including unsold spots and the hours after the camera stops."
  },
  {
    "q": "What gets live sellers in trouble?",
    "a": "Misdescribed product, shill or manipulated bidding, slow or wrong fulfilment, damaged cards, giveaway promises not kept and shows that start late or not at all. Live trust is lost in public."
  },
  {
    "q": "Do we need an existing audience?",
    "a": "It helps greatly. Platform discovery exists, but collectors follow hosts they trust, and a new seller should expect to earn an audience show by show rather than be handed one."
  },
  {
    "q": "What about authenticity?",
    "a": "Sealed product sourcing, memorabilia provenance and autograph authentication must be documented. Live excitement does not lower the standard of proof; it raises it, because everything was on camera."
  },
  {
    "q": "Can a card shop add live shows?",
    "a": "Often that is the strongest case: real inventory, sourcing and a local community. The constraint is usually fulfilment labour and a host who can carry two hours, not equipment."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-video",
    "value": "Live shows",
    "label": "On camera, in public"
  },
  {
    "icon": "fa-solid fa-user-check",
    "value": "Approved sellers",
    "label": "Admission not promised"
  },
  {
    "icon": "fa-solid fa-box-open",
    "value": "Breaks",
    "label": "Spots, packs, auctions"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Fulfilment",
    "label": "The hours after"
  }
];

const heroChecks = [
  "Approved sellers only, and approval is Fanatics Live's decision alone — we prepare the operation and application, and never promise admission or audience",
  "Show economics modelled to net: product, fees, unsold spots, shipping, supplies and the fulfilment labour after the stream ends",
  "Trust routines for live trade — sealed sourcing, authentication, honest odds and descriptions, no manipulated bidding, every hit labelled and shipped right"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Approval assumed in the plan",
    "body": "A studio built before anyone asked whether the platform wants the seller."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Spots priced on hope",
    "body": "Break maths that needs a sell-out to break even, every night."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Fulfilment as an afterthought",
    "body": "Hundreds of hits to sort, sleeve and label with no system or staff."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Wrong cards to wrong buyers",
    "body": "Labelling improvised live, disputes arriving all week."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Product sourced loosely",
    "body": "Sealed stock and memorabilia with no provenance worth showing."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Odds and hits oversold",
    "body": "Excitement that shades into promises nobody can keep."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "A host with no show plan",
    "body": "Two hours of dead air, slow breaks and a chat drifting away."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Auctions run casually",
    "body": "Unclear rules, disputed wins and bidding nobody trusts."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Shipping damage",
    "body": "Valuable hits packed like commons, insurance an afterthought."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Chargebacks without evidence",
    "body": "No recordings, labels or records tied to the order."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Giveaways forgotten",
    "body": "Promises made live and never fulfilled, remembered by everyone."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Burnout scheduling",
    "body": "Shows every night until quality, packing and the host collapse."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Fanatics Live Seller Readiness Management",
    "body": "Application preparation, category fit and the operating standards an approved seller is expected to meet — without promising admission.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Show & Break Planning",
    "body": "Product, format, spot pricing, auction lots and run-of-show for cards, sealed product and memorabilia."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Discovery & Audience Building",
    "body": "Show titles, scheduling, community and repeat-viewer habits built show by show.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing & Promotion",
    "body": "Spot and lot economics, giveaways with rules, and promotion only where permitted and profitable.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Release & Season Timing",
    "body": "Shows timed to product releases, sports seasons, playoffs, drafts and hobby events."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Live Studio & Creative",
    "body": "Camera, lighting, audio and table setup that shows cards honestly and keeps chat watching.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Live Conversion",
    "body": "Pacing, clear rules and trustworthy hosting that turn viewers into bidders without pressure tactics.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Net per show after product, fees and labour, and honest routing between live, marketplace and store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Product demand by sport, set and season",
      "Comparable break and auction economics",
      "Seller requirements and policies, current terms"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Show Content",
    "items": [
      "Format, rules and shipping terms stated before selling",
      "Product and provenance shown on camera",
      "Spot, team and lot structures buyers understand",
      "Giveaway rules written, kept and recorded"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Inventory Structure",
    "items": [
      "Sealed, singles, memorabilia and supplies separated",
      "Show stock reserved from store stock",
      "Hits labelled to buyer and order live",
      "Unsold product routed deliberately"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Viewers, bidders, sell-through and net per show",
      "Formats kept, changed or dropped on evidence",
      "Fulfilment errors traced to process",
      "Chat feedback fed into the next show"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Show calendar, product and host preparation",
    "Sourcing, authentication and provenance records",
    "Spot and lot pricing in US dollars, modelled to net"
  ],
  [
    "Live moderation, rules and auction discipline",
    "Sorting, sleeving, labelling and packing routines",
    "Tracked shipping and insurance by hit value"
  ],
  [
    "Fees, product and labour reconciled per show",
    "Reporting on net per hour and repeat buyers",
    "Exceptions — disputes, damage, chargebacks — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Show titles with sport, set and format clear",
    "Consistent scheduling collectors can plan around",
    "Product shown honestly in previews"
  ],
  [
    "A host and table that look trustworthy in seconds",
    "Rules and shipping easy to find",
    "Community presence between shows"
  ],
  [
    "Competing shows and release dates watched",
    "Season and playoff demand anticipated",
    "No clickbait hits or invented scarcity"
  ]
];

const paidLists: string[][] = [
  [
    "Promotion only where permitted and measured",
    "Giveaways budgeted as marketing, with rules",
    "Good shows amplified, weak formats fixed first"
  ],
  [
    "Campaigns around releases, drafts and playoffs",
    "Audience built between shows, not only during",
    "Unsold formats dropped, not subsidised"
  ],
  [
    "Product, fees, shipping and labour in the model",
    "Budget split between live, marketplace and store",
    "Measured on net per show, never on viewers"
  ]
];

const healthLists: string[][] = [
  [
    "Policy warnings, complaints and disputes monitored",
    "Fulfilment errors and late shipping logged",
    "Chargebacks answered with recordings and records"
  ],
  [
    "Authenticity and sourcing files kept per product",
    "Bidding integrity protected, manipulation refused",
    "Giveaway and promotion promises audited"
  ],
  [
    "Sales tax, gaming-adjacent and consumer rules taken seriously",
    "Platform policy changes reviewed as they land",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/lazada-tile-live.webp",
    "alt": "A camera capturing a live scene",
    "title": "Live studio"
  },
  {
    "img": "/images/shopee-tile-live.webp",
    "alt": "A group presenting in front of a camera",
    "title": "Hosting a show"
  },
  {
    "img": "/images/tiktok-tile-ugc.webp",
    "alt": "A camera mounted on a tripod",
    "title": "Camera setup"
  },
  {
    "img": "/images/noon-tile-video.webp",
    "alt": "A camera set for a product shoot",
    "title": "Card close-ups"
  },
  {
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a cardboard delivery box lined with tissue paper",
    "title": "Opening sealed"
  },
  {
    "img": "/images/trk-packing.webp",
    "alt": "Seller packing a parcel beside a laptop and checklist",
    "title": "Sorting hits"
  },
  {
    "img": "/images/b2b-capabilities.webp",
    "alt": "Stacked cardboard boxes and packaging rolls on wooden pallets",
    "title": "Shipping supplies"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Tracked delivery"
  }
];

const creativeLists: string[][] = [
  [
    "Cards readable on camera, front and back",
    "Sealed product shown before it is opened",
    "Hits labelled visibly to buyer and break",
    "Lighting that shows surface, not glare"
  ],
  [
    "Audio a chat can listen to for two hours",
    "Table, sleeves and supplies organised on screen",
    "Previews that match the show actually run",
    "No filters or angles that hide condition"
  ]
];

const journeyLabels = [
  "Show discovery",
  "Spot or bid",
  "Live break",
  "Hits shipped"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Spot prices that survive unsold inventory",
      "Formats matched to product and audience",
      "Shipping terms clear before bidding"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Product and provenance on camera",
      "Rules repeated calmly and often",
      "Hits shown and labelled live"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Honest odds, no promised hits",
      "Clean bidding, moderated chat",
      "Authentication documented"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Fast, accurate fulfilment after the show",
      "Valuable hits protected and insured",
      "Regulars recognised, newcomers welcomed"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Readiness check",
  "Show ready",
  "Release week",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Hobby Calendar",
    "items": [
      "Product releases, drafts, seasons, playoffs, hobby events",
      "Product secured and shows planned in advance",
      "Fulfilment capacity planned for peak nights"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Spot and lot maths with unsold risk included",
      "Auction floors and formats by product",
      "Giveaways budgeted, not improvised"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Audience Traffic",
    "items": [
      "Scheduling around games and releases",
      "Community built between shows",
      "No clickbait or fake scarcity"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net after product, fees, shipping and labour",
      "Repeat buyers and error rates by format",
      "Learnings fed into the next release"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Seller readiness, product access, host and fulfilment capacity. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Break economics and audience reality, plus a net-per-show model with labour in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A release and season calendar, with live, marketplace and store decided per product."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Studio, rules, labelling and shipping fixed before the first big show."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Consistent shows and community, inside platform policy."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Net, errors and repeat buyers monitored weekly, then more shows only where fulfilment holds."
  }
];

const fitRows = [
  {
    "goal": "Prepare a credible application",
    "fit": "Operation, sourcing and standards ready for review — approval remains Fanatics Live's decision, never promised."
  },
  {
    "goal": "Run breaks that make money",
    "fit": "Spot maths including unsold risk, fees and the hours after the stream."
  },
  {
    "goal": "Fix fulfilment",
    "fit": "Labelling, sorting and packing systems that get every hit to the right buyer."
  },
  {
    "goal": "Build a repeat audience",
    "fit": "Consistent scheduling, trustworthy hosting and community between shows."
  },
  {
    "goal": "Sell memorabilia live",
    "fit": "Provenance and authentication documented and shown on camera."
  },
  {
    "goal": "Add live to a card shop",
    "fit": "Real inventory and community, with labour planned honestly."
  },
  {
    "goal": "Survive release week",
    "fit": "Product, hosts and packing capacity ready before demand peaks."
  },
  {
    "goal": "Choose the right channel",
    "fit": "Live for experience and sealed, marketplaces for singles depth."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Live-First Thinking",
    "body": "We run Fanatics Live as a show with a warehouse behind it, not as a stream with hope attached."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Approval",
    "body": "No promised admission, placement, audience or hits; we prepare and say so plainly."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Fulfilment Discipline",
    "body": "Labelling and shipping treated as the product, because buyers judge the box."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Disputes, chargebacks and policy warnings monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Releases and seasons planned while product can still be secured."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net per show and repeat buyers drive decisions, not viewer counts."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after product, fees and labour — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Live, marketplaces, events and your store, each used for what it is good at."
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
    "name": "Card shop going live",
    "sub": "Fanatics Live — breaks & sealed",
    "img": "/images/tiktok-case-aurelia.webp",
    "alt": "A studio set prepared for filming",
    "gallery": "Studio and system",
    "challenge": "A good shop, a borrowed camera and no fulfilment plan.",
    "services": "Readiness, show formats and labelling process.",
    "strategy": "Spot maths with unsold risk, hits labelled live, packing staffed for release nights.",
    "result": "Shows that could be repeated without chaos.",
    "metrics": [
      {
        "value": "Cleaner",
        "label": "Fulfilment"
      },
      {
        "value": "Better",
        "label": "Net per show"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      }
    ]
  },
  {
    "name": "Breaker at volume",
    "sub": "Fanatics Live — team breaks",
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "gallery": "The hours after",
    "challenge": "Sold-out breaks and a week of shipping complaints.",
    "services": "Fulfilment redesign, insurance logic and scheduling.",
    "strategy": "Fewer, better shows; sorting by buyer as cards were hit; evidence kept per order.",
    "result": "Repeat buyers instead of chargebacks.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Chargebacks"
      },
      {
        "value": "Faster",
        "label": "Shipping"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Memorabilia seller",
    "sub": "Fanatics Live — memorabilia auctions",
    "img": "/images/etsy-case-harvest.webp",
    "alt": "Hands opening a black presentation box on woven fabric",
    "gallery": "Provenance on camera",
    "challenge": "Great pieces, paperwork nobody could find live.",
    "services": "Authentication files, auction rules and show planning.",
    "strategy": "Provenance shown per lot, floors set calmly, valuable pieces shipped insured.",
    "result": "Bidders who trusted what they were buying.",
    "metrics": [
      {
        "value": "Firmer",
        "label": "Bidding"
      },
      {
        "value": "Clearer",
        "label": "Provenance"
      },
      {
        "value": "Safer",
        "label": "Shipping"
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
    <div className="fan-card-head">
      <span className="fan-tile fan-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="fan-list-card">
      <div className="fan-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function FanaticsLiveSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero fan-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Fanatics Live Seller Management</Pill>
              <h1>Fanatics Live Seller Management for Live Collectibles</h1>
              <p className="lead">Fanatics Live turns opening cards into a public event: approved breakers and sellers, spots and auctions, chat moving fast and hits celebrated on camera. The stream is the easy part to see and the smallest part of the business. Sourcing sealed product, pricing spots that survive an unsold night, keeping bidding clean and then sorting, labelling and shipping hundreds of cards correctly is where live sellers are made. We manage the whole operation — and we are blunt that approval, audience and hits are never ours to promise.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row fan-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Fanatics Live audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="fan-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/tiktok-tile-live.webp"
                  alt="A camera recording a live studio session"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="fan-hero-stats">
                {heroStats.map((s) => (
                  <div className="fan-hero-stat" key={s.label}>
                    <span className="fan-hero-stat-icon">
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
      <section className="section fan-page">
        <div className="container">
          <div className="fan-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Fanatics Live seller challenges we solve</h2>
            <p className="lead">Most live losses are fulfilment and maths problems dressed up as audience problems. Collectors will return for a trustworthy host; they will not forgive the wrong cards, slow shipping or odds that were oversold.</p>
          </div>
          <div className="fan-prob-grid">
            {problems.map((pr) => (
              <article className="fan-prob-card" key={pr.title}>
                <span className="fan-tile fan-tile-orange fan-tile-lg">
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
      <section className="section section-soft fan-page">
        <div className="container">
          <div className="fan-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Fanatics Live services</h2>
            <p className="lead">Eight services in the order this channel judges you: seller readiness, show and break planning, then audience, pricing and fulfilment that holds up.</p>
          </div>
          <div className="fan-services-grid">
            {services.map((sv) => (
              <article className="fan-service-card" key={sv.num}>
                <p className="fan-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="fan-closing">Selling through card marketplaces, events and your own store too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft fan-page">
        <div className="container">
          <div className="fan-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Live collectibles account management</h2>
            <p className="lead">Daily operations for live collectibles — product and provenance ready, rules clear, chat moderated, and every hit labelled to the right buyer before the next show.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="fan-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with an approval and fulfilment gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section fan-page">
        <div className="container">
          <div className="fan-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Shows, breaks &amp; inventory optimization</h2>
            <p className="lead">Format, rules, product and shipping terms are the listing, spoken live. In breaks, ambiguity is not a conversion leak; it is a dispute with an audience.</p>
          </div>
          <div className="fan-ops-grid">
            {catalogCards.map((c) => (
              <article className="fan-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fan-closing">On many shows we review, the rules and shipping terms live only in the host's head. Stating them clearly is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft fan-page">
        <div className="container">
          <div className="fan-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Fanatics Live discovery &amp; audience</h2>
            <p className="lead">Discovery is show titles, scheduling, sport and set, and a community that comes back. Consistency beats clickbait with collectors.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="fan-closing">Live discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  fan-page">
        <div className="container">
          <div className="fan-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Fanatics Live pricing &amp; promotion</h2>
            <p className="lead">Promotion and giveaways only work on a show that already nets money. Fixing spot maths and fulfilment usually beats spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="fan-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, a show that nets money is the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft fan-page">
        <div className="container">
          <div className="fan-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Live studio &amp; creative</h2>
            <p className="lead">The camera must show cards honestly and keep people watching. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="fan-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="fan-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="fan-bullets-card">
            <div className="fan-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="fan-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section fan-page fan-navy">
        <div className="container">
          <div className="fan-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from viewer to repeat buyer</h2>
            <p className="lead">Conversion is trust at speed: clear rules, fair spot prices, clean bidding and a host who labels hits visibly and ships them right.</p>
          </div>
          <div className="fan-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="fan-journey-item">
                <h4 className="fan-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right fan-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fan-conv-grid">
            {conversionCards.map((c) => (
              <article className="fan-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list fan-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fan-closing fan-closing-navy">A smaller show shipped perfectly is worth more than a sell-out followed by a week of disputes. Trust quietly out-earns hype.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  fan-page">
        <div className="container">
          <div className="fan-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, trust &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Chargebacks, fulfilment errors, policy warnings and broken promises affect proceeds far more than viewer counts.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section fan-page">
        <div className="container">
          <div className="fan-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Releases, seasons &amp; hobby peaks</h2>
            <p className="lead">The calendar runs on product releases, drafts, seasons and playoffs — planned with product secured and packing capacity ready for peak nights.</p>
          </div>
          <div className="fan-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="fan-timeline-item">
                <h4 className="fan-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right fan-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fan-ops-grid">
            {campaignCards.map((c) => (
              <article className="fan-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fan-closing">Release week is won on product and packing capacity secured earlier, not on improvising live.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft fan-page">
        <div className="container">
          <div className="fan-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Fanatics Live growth process</h2>
            <p className="lead">Six steps, with readiness and fulfilment deliberately first. Building a studio before approval or a shipping system is money spent in the wrong order.</p>
          </div>
          <div className="fan-steps-grid">
            {steps.map((st) => (
              <article className="fan-step-card" key={st.num}>
                <p className="fan-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="fan-closing">Promoting a format that loses money only loses it faster. Maths and fulfilment come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section fan-page">
        <div className="container">
          <div className="fan-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Fanatics Live services by business goal</h2>
            <p className="lead">Start from the outcome: a credible application, breaks that net money, or fulfilment that survives release week.</p>
          </div>
          <div className="fan-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`fan-compare-row${i % 2 === 1 ? " fan-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft fan-page">
        <div className="container">
          <div className="fan-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Fanatics Live</h2>
            <p className="lead">Eight reasons you can check. Ask us which formats we would refuse to run, and why — that answer tells you more than a highlight reel.</p>
          </div>
          <div className="fan-why-grid">
            {whyUs.map((w) => (
              <article className="fan-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section fan-page">
        <div className="container">
          <div className="fan-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Fanatics Live results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for breaks, sealed product, singles and memorabilia — directional outcomes only, never guaranteed approval, audience, hits or sales. Full write-ups on the case studies page.</p>
          </div>
          <div className="fan-case-grid">
            {cases.map((c) => (
              <article className="fan-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="fan-case-sub">{c.sub}</p>
                <Image className="fan-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="fan-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="fan-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="fan-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="fan-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="fan-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="fan-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="fan-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row fan-case-btns">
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
      <section className="section fan-page">
        <div className="container">
          <div className="fan-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Fanatics Live FAQs</h2>
            <p className="lead">Eight questions that come up in most Fanatics Live conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section fan-page final-cta-blue fan-cta">
        <div className="container">
          <h2>Sell collectibles live, and ship like a business</h2>
          <p className="lead">Book a Fanatics Live audit. We will review seller readiness, product access, spot economics, show format, fulfilment and chargeback exposure, and tell you what belongs live, what belongs on a marketplace, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row fan-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Fanatics Live audit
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
