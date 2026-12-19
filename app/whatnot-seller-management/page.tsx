import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Whatnot Seller Management Agency | Live Selling Growth",
  description: "Whatnot seller management for live-selling brands and collectibles sellers: seller approval readiness, show formats, auction and Buy It Now listings, audience growth, fulfilment and live commerce operations.",
  alternates: { canonical: "https://dazzlecommerce.com/whatnot-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/whatnot-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Whatnot Seller Management Agency | Live Selling Growth",
    description: "Whatnot seller management for live-selling brands and collectibles sellers: seller approval readiness, show formats, auction and Buy It Now listings, audience growth, fulfilment and live commerce operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Whatnot Seller Management Agency | Live Selling Growth",
    description: "Whatnot seller management for live-selling brands and collectibles sellers: seller approval readiness, show formats, auction and Buy It Now listings, audience growth, fulfilment and live commerce operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Whatnot?",
    "a": "No. Whatnot is a live-selling marketplace where sellers generally apply and are approved before they can run shows, and approval, category access and show scheduling sit with Whatnot. We prepare the application, inventory story and show format so you present as a credible live seller, but we cannot guarantee approval or a start date."
  },
  {
    "q": "How do Whatnot fees work?",
    "a": "Whatnot generally charges a commission on completed sales plus payment processing, and shipping arrangements vary by category and show format. Rates and terms change, so we model net payout per item — hammer price, fees, shipping subsidy and giveaway cost included — before any show is planned."
  },
  {
    "q": "Is Whatnot just auctions?",
    "a": "No. Live auctions are the headline format, but sellers also use Buy It Now listings, fixed-price drops, giveaways and scheduled shows. The right mix depends on whether your stock is scarce and collectible or replenishable."
  },
  {
    "q": "Why did our show get viewers but few sales?",
    "a": "Usually pacing and preparation: lots shown too slowly, starting prices with no room to bid, no pinned listings, or a catalogue buyers could not preview. Live selling is a performance with a stock plan behind it, not a camera pointed at shelves."
  },
  {
    "q": "What categories work on Whatnot?",
    "a": "Collectibles, trading cards, sneakers, fashion, beauty, toys and similar categories with passionate communities tend to suit live formats. Commodity products with no story or scarcity usually struggle against the show format."
  },
  {
    "q": "Who handles shipping and buyer issues?",
    "a": "You do. Sellers pack and ship sold items within Whatnot's timelines and handle buyer questions, with Whatnot's policies covering disputes. Fast, accurate fulfilment after a show protects your seller standing."
  },
  {
    "q": "Who owns the Whatnot account and audience?",
    "a": "You do, always. The account, followers, show history and ratings sit with your business. We operate as your partner with the access you grant, and show formats, scripts and documentation stay with you if the relationship ends."
  },
  {
    "q": "Can you run Whatnot alongside eBay and TikTok Shop?",
    "a": "Yes. Live inventory needs channel harmony: one stock pool, clear rules for what is reserved for shows, and pricing planned so channels do not undercut each other. See our eBay and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-video",
    "value": "+46%",
    "label": "Show viewers"
  },
  {
    "icon": "fa-solid fa-gavel",
    "value": "2.4x",
    "label": "Bids per lot"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "+31%",
    "label": "Sell-through per show"
  },
  {
    "icon": "fa-solid fa-box",
    "value": "<48h",
    "label": "Avg. ship time"
  }
];

const heroChecks = [
  "Honest model first: Whatnot sellers are approved before running live shows — we build the application, format and stock plan, and Whatnot decides approval",
  "Shows run as scheduled entertainment with a lot plan, starting prices and pacing, not as an unscripted camera feed",
  "Pricing modelled on net payout after commission, processing, shipping and giveaways, so a busy show is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-camera",
    "title": "No approval strategy",
    "body": "Applying with no category story, sample inventory or show concept, then waiting with no plan B."
  },
  {
    "icon": "fa-solid fa-share-nodes",
    "title": "Shows with no lot plan",
    "body": "Stock pulled at random on camera while viewers drift away between items."
  },
  {
    "icon": "fa-solid fa-shirt",
    "title": "Starting prices too high",
    "body": "Auctions opened at the walk-away number, so nobody bids and momentum never builds."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Catalogue invisible",
    "body": "No preview listings or pinned items, so buyers arrive cold and cannot plan purchases."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Audience never warmed",
    "body": "Shows announced at the last minute to followers who never knew they were happening."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Slow post-show shipping",
    "body": "Orders from a big show shipped late, ratings slipping just as the audience grows."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Giveaways eating margin",
    "body": "Free items used to buy viewers with no conversion tracking behind them."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Lot titles with no brand, set, size or condition keywords that Whatnot search matches."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak moments missed",
    "body": "Product releases, conventions and seasonal peaks skipped because the show calendar was empty."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Chat ignored",
    "body": "Questions about condition and shipping unanswered while the lot timer runs down."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Unsold lots never repriced or re-sequenced, so the same stock stalls show after show."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Host burnout",
    "body": "One person sourcing, hosting, packing and answering messages until the schedule collapses."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Whatnot Show Management",
    "body": "Show calendar, lot sequencing, host briefing and the weekly rhythm that builds a returning audience.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Auction lots, Buy It Now listings, titles, condition notes and attributes completed before show day."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Whatnot SEO & Discovery",
    "body": "Keyword research for how collectors and shoppers search category, brand and set on Whatnot.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Offers & Promotion Management",
    "body": "Giveaways, shipping offers and promoted placements where eligible, modelled against net payout.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Show & Event Management",
    "body": "Release-day shows, themed events and seasonal moments planned with stock ready to run."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Lot photography, show thumbnails, backgrounds and short clips that earn the tap into your show.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Sell-Through Optimization",
    "body": "Starting prices, pacing and lot order that turn viewers into bidders and buyers.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Live Strategy",
    "body": "Sell-through by category, viewer-to-buyer conversion and multi-channel live planning.",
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
      "Comparable sold-price analysis by category and condition",
      "Category and approval requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, item and condition clear",
      "Grading, authenticity and flaw notes in full",
      "Starting prices set with bidding room",
      "Copy written for buyers deciding in seconds"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Show Structure",
    "items": [
      "Lot sequencing from warm-up to headline items",
      "Buy It Now listings pinned alongside auctions",
      "Cover-photo and thumbnail standards",
      "Show preview catalogue published ahead"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by category and price band",
      "Unsold lot repricing and re-sequencing",
      "Viewer-to-bidder conversion reviewed weekly",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Show management — calendar, formats and host rota",
    "Catalogue preparation and lot sequencing for each show",
    "Pricing and comparable-show monitoring"
  ],
  [
    "Follower growth and show announcement management",
    "Operational monitoring — ship time, disputes and ratings",
    "Inventory coordination including sourcing and intake grading"
  ],
  [
    "Giveaway and promotion maintenance",
    "Performance reporting on viewers, sales and sell-through",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from buyer search behaviour",
    "Title optimization with brand and category up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Show scheduling consistency keeping followers returning",
    "Preview catalogues building pre-show intent",
    "Follower growth as a standing audience input"
  ],
  [
    "Price position against comparable sold lots",
    "Thumbnail quality as a click-through factor",
    "Competitor show tracking by category"
  ]
];

const paidLists: string[][] = [
  [
    "Giveaway structure by margin and audience goal",
    "Shipping-offer design that lifts basket size",
    "Promoted placements where eligible, tested by category"
  ],
  [
    "Show timing built around releases and paydays",
    "Chat and bid analysis reviewed weekly",
    "Launch-show support separated from evergreen show activity"
  ],
  [
    "Discount offers modelled against commission",
    "Channel-level budget split across Whatnot, eBay and TikTok Shop",
    "Promotion measured against net payout, not hammer price"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and chat monitoring",
    "Listing status — removed, flagged or non-compliant lots",
    "Ship time and tracking-upload performance"
  ],
  [
    "Dispute and return tracking with cause analysis",
    "Inventory age and sell-through monitoring",
    "Pricing monitoring across comparable shows"
  ],
  [
    "Authenticity and policy compliance maintenance",
    "Show and promotion calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "Creator filming a fashion video on a camera",
    "title": "Host setup & lighting"
  },
  {
    "img": "/images/lazada-tile-live.webp",
    "alt": "A camera capturing a live scene",
    "title": "Live show production"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Lot flat lay"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "A jewellery display case filled with rings and necklaces",
    "title": "Collectibles close-up"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Sneakers beside a folded hoodie on a plain background",
    "title": "Sneaker & streetwear lots"
  },
  {
    "img": "/images/daraz-tile-video.webp",
    "alt": "A smartphone set up to film",
    "title": "Show preview clips"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing packed into a box ready for delivery or return",
    "title": "Packing & shipping"
  },
  {
    "img": "/images/cs-lumen-hero.webp",
    "alt": "Fashion studio with a clothing rack and styled garments",
    "title": "Show backdrop & branding"
  }
];

const creativeLists: string[][] = [
  [
    "Thumbnails that read clearly at feed size",
    "Condition close-ups that prevent disputes",
    "Measurement and grading graphics for fit-critical items",
    "Host framing and lighting standards for every show"
  ],
  [
    "Colour-accurate imagery under consistent lighting",
    "Themed show and seasonal event creative",
    "Profile and show-banner presentation maintained",
    "Short preview clips cut from previous shows"
  ]
];

const journeyLabels = [
  "Discovery",
  "Live show",
  "Bid / Buy It Now",
  "Repeat viewer"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Starting prices against comparable sold lots",
      "Lot order built around headline items",
      "Buy It Now anchors beside auctions"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Pacing that keeps lots moving",
      "Condition and authenticity clarity",
      "Giveaway and shipping-offer framing"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and answered chat questions",
      "Honest flaw disclosure on camera",
      "Fast, tracked post-show shipping"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Follower updates on upcoming shows",
      "Repeat-buyer recognition in chat",
      "Sourcing matched to what your audience collects"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Source & grade",
  "Catalogue ready",
  "Audience warm-up",
  "Show / peak",
  "Post-show"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Live Calendar",
    "items": [
      "Release days and themed shows planned ahead",
      "Show formats built around category moments",
      "Stock and host planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Giveaway construction with modelled payout",
      "Shipping-offer design",
      "Price monitoring across live channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Announcement intensity scaled for show windows",
      "Thumbnail and preview refresh",
      "New-drop support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Show",
    "items": [
      "Net payout after commission and giveaways",
      "Sell-through quality from event buyers",
      "Learnings fed into the next show cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Approval readiness, show format, catalogue quality, pricing, pacing, shipping and ratings. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Buyer keyword research, comparable sold-price analysis, plus a payout model with commission and giveaways in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the release and seasonal calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, thumbnails and lot sequencing before pushing audience."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Giveaways, announcements and themed shows timed to releases, scaled into peaks."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, ship time and sell-through monitored weekly, then scaling — more categories, more shows, or adjacent live channels."
  }
];

const fitRows = [
  {
    "goal": "Get approved and launch",
    "fit": "Application readiness — category story, inventory evidence and a credible show format."
  },
  {
    "goal": "Fix shows that do not convert",
    "fit": "Show management — lot plan, pacing, starting prices and host briefing."
  },
  {
    "goal": "Improve show discovery",
    "fit": "Whatnot SEO plus thumbnails, previews and scheduling consistency."
  },
  {
    "goal": "Increase sales per show",
    "fit": "Catalogue optimization plus pacing plus promotions, in that order."
  },
  {
    "goal": "Grow a returning audience",
    "fit": "Follower strategy, show calendar and preview communication."
  },
  {
    "goal": "Protect ratings",
    "fit": "Shipping discipline, honest grading and dispute management."
  },
  {
    "goal": "Clear stale inventory",
    "fit": "Repricing, re-sequencing and bundle lots for aged stock."
  },
  {
    "goal": "Expand across live commerce",
    "fit": "Multi-channel strategy across Whatnot, eBay and TikTok Shop on one inventory plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-shirt",
    "title": "Live-Native Focus",
    "body": "Whatnot buyers decide in seconds on camera, and we build shows that win that moment."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Approval",
    "body": "Seller approval sits with Whatnot; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-share-nodes",
    "title": "Pacing as the Engine",
    "body": "Lot order and tempo treated as conversion work, not showmanship garnish."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Chat, disputes and ship time monitored weekly, because trust gates repeat viewing."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Show Calendar Discipline",
    "body": "Release days and themed shows planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, bid rate and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net payout after commission and giveaways — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Whatnot alongside eBay and TikTok Shop, with inventory kept in harmony."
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
    "name": "Vault Cards Live",
    "sub": "Whatnot — trading cards",
    "img": "/images/can-ind-fashion.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "gallery": "Vault Cards show photography",
    "challenge": "Strong stock, flat shows: lots ran in random order and starting prices left no room to bid.",
    "services": "Show management, catalogue and pricing.",
    "strategy": "Rebuild the lot sequence around headline pulls, publish previews ahead, and price with bidding room built in.",
    "result": "Bids per lot and sell-through up across core sets, with ship time held under 48 hours.",
    "metrics": [
      {
        "value": "+46%",
        "label": "Show viewers"
      },
      {
        "value": "+31%",
        "label": "Sell-through"
      },
      {
        "value": "2.4x",
        "label": "Bids per lot"
      }
    ]
  },
  {
    "name": "Northline Vintage Live",
    "sub": "Whatnot — vintage fashion",
    "img": "/images/dub-ind-fashion.webp",
    "alt": "Rails of rust and orange garments in a boutique",
    "gallery": "Northline themed show edit",
    "challenge": "Stale inventory tying up cash and themed moments missed because drops were never ready in time.",
    "services": "Inventory operations, events and analytics.",
    "strategy": "Age-based repricing, themed shows planned a month out, and bundle lots on aged stock.",
    "result": "Aged stock cleared faster and margin per show improved on the same inventory.",
    "metrics": [
      {
        "value": "-28%",
        "label": "Stock age"
      },
      {
        "value": "+19%",
        "label": "Margin/show"
      },
      {
        "value": "+37%",
        "label": "Repeat viewers"
      }
    ]
  },
  {
    "name": "Marlowe Jewellery Live",
    "sub": "Whatnot — jewellery",
    "img": "/images/jwl-insight-seo.webp",
    "alt": "An assortment of jewellery laid out on a table",
    "gallery": "Marlowe new-drop creative",
    "challenge": "New shows launched to almost no followers, so good pieces sat while weaker shows sold first.",
    "services": "Audience growth, creative and promotions.",
    "strategy": "Thumbnail standards, follower and preview strategy, and giveaway timing matched to viewer peaks.",
    "result": "Headline pieces selling through live rather than lingering as Buy It Now listings.",
    "metrics": [
      {
        "value": "+44%",
        "label": "New-drop sales"
      },
      {
        "value": "61%",
        "label": "Sales in peaks"
      },
      {
        "value": "+29%",
        "label": "Repeat buyers"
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
    <div className="wht-card-head">
      <span className="wht-tile wht-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="wht-list-card">
      <div className="wht-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function WhatnotSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero wht-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Whatnot Seller Management</Pill>
              <h1>Whatnot Seller Management for Live Selling</h1>
              <p className="lead">Whatnot is a live-shopping marketplace, not a conventional web store: approved sellers run scheduled shows where collectors and shoppers bid, buy and chat in real time. Visibility comes from show quality, audience and pacing as much as from search. We run live selling like a business, with that show engine worked deliberately.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row wht-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Whatnot audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="wht-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/tiktok-tile-live.webp"
                  alt="A camera recording a live studio session"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="wht-hero-stats">
                {heroStats.map((s) => (
                  <div className="wht-hero-stat" key={s.label}>
                    <span className="wht-hero-stat-icon">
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
      <section className="section wht-page">
        <div className="container">
          <div className="wht-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Whatnot seller challenges we solve</h2>
            <p className="lead">Whatnot rewards prepared, well-paced shows with honest condition grading. Most stalled sellers have a format or audience problem long before price is the issue.</p>
          </div>
          <div className="wht-prob-grid">
            {problems.map((pr) => (
              <article className="wht-prob-card" key={pr.title}>
                <span className="wht-tile wht-tile-orange wht-tile-lg">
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
      <section className="section section-soft wht-page">
        <div className="container">
          <div className="wht-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Whatnot services</h2>
            <p className="lead">Eight services covering the whole live operation. On Whatnot, show format and catalogue preparation gate everything else, so that is where the work starts.</p>
          </div>
          <div className="wht-services-grid">
            {services.map((sv) => (
              <article className="wht-service-card" key={sv.num}>
                <p className="wht-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="wht-closing">Selling live elsewhere too? See <Link href="/ebay-store-management/">eBay</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft wht-page">
        <div className="container">
          <div className="wht-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Show consistency and post-show ship time are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="wht-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Whatnot.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section wht-page">
        <div className="container">
          <div className="wht-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because a live lot sells on its preview, condition honesty and starting price.</p>
          </div>
          <div className="wht-ops-grid">
            {catalogCards.map((c) => (
              <article className="wht-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wht-closing">On the last few sellers we took on, most lots had no preview catalogue. Publishing one is usually free conversion and fewer disputes.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft wht-page">
        <div className="container">
          <div className="wht-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Whatnot search &amp; organic visibility</h2>
            <p className="lead">Whatnot discovery mixes search, show scheduling, previews and followers. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="wht-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  wht-page">
        <div className="container">
          <div className="wht-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Whatnot advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Whatnot are mostly giveaways, shipping offers and placements rather than classic ads. Timing them to shows and releases matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="wht-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft wht-page">
        <div className="container">
          <div className="wht-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">The show is the storefront on Whatnot. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="wht-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="wht-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="wht-bullets-card">
            <div className="wht-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="wht-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section wht-page wht-navy">
        <div className="container">
          <div className="wht-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Whatnot, pacing and trust do much of the selling.</p>
          </div>
          <div className="wht-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="wht-journey-item">
                <h4 className="wht-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right wht-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wht-conv-grid">
            {conversionCards.map((c) => (
              <article className="wht-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list wht-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="wht-closing wht-closing-navy">A seller who shows up irregularly quietly caps their own audience no matter how good the stock is. Fixing the calendar is often worth more than new inventory.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  wht-page">
        <div className="container">
          <div className="wht-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, ship time and dispute outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section wht-page">
        <div className="container">
          <div className="wht-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The live calendar concentrates around product releases, conventions, themed shows and gifting peaks. Planning stock and shows around them decides a large share of the year.</p>
          </div>
          <div className="wht-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="wht-timeline-item">
                <h4 className="wht-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right wht-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wht-ops-grid">
            {campaignCards.map((c) => (
              <article className="wht-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wht-closing">Peak moments are won on catalogue and audience preparation, not last-minute price cuts. Treating release days as normal days is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft wht-page">
        <div className="container">
          <div className="wht-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Whatnot growth process</h2>
            <p className="lead">Six steps. Catalogue and show format sit at the front, because nothing else can start until lots are shoppable and the show is watchable.</p>
          </div>
          <div className="wht-steps-grid">
            {steps.map((st) => (
              <article className="wht-step-card" key={st.num}>
                <p className="wht-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="wht-closing">Promoting a weak show harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section wht-page">
        <div className="container">
          <div className="wht-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Whatnot services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="wht-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`wht-compare-row${i % 2 === 1 ? " wht-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft wht-page">
        <div className="container">
          <div className="wht-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Whatnot</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="wht-why-grid">
            {whyUs.map((w) => (
              <article className="wht-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section wht-page">
        <div className="container">
          <div className="wht-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Whatnot results &amp; case studies</h2>
            <p className="lead">Three live sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="wht-case-grid">
            {cases.map((c) => (
              <article className="wht-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="wht-case-sub">{c.sub}</p>
                <Image className="wht-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="wht-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="wht-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="wht-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="wht-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="wht-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="wht-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="wht-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row wht-case-btns">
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
      <section className="section wht-page">
        <div className="container">
          <div className="wht-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Whatnot FAQs</h2>
            <p className="lead">Eight questions that come up in most Whatnot conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section wht-page final-cta-blue wht-cta">
        <div className="container">
          <h2>Find out what your Whatnot shows are actually capable of</h2>
          <p className="lead">Book a Whatnot audit. We will review approval readiness, show format, catalogue quality, pricing, pacing, shipping and ratings, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row wht-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Whatnot audit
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
