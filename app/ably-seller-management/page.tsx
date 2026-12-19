import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Ably Seller Management Agency | Korean Women's Fashion App Growth",
  description: "Ably seller management for Korean fashion: AI-recommendation discovery, Korean styling content, free-shipping economics, sizing and returns, local registration and seasonal drops.",
  alternates: { canonical: "https://dazzlecommerce.com/ably-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ably-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Ably Seller Management Agency | Korean Women's Fashion App Growth",
    description: "Ably seller management for Korean fashion: AI-recommendation discovery, Korean styling content, free-shipping economics, sizing and returns, local registration and seasonal drops.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ably Seller Management Agency | Korean Women's Fashion App Growth",
    description: "Ably seller management for Korean fashion: AI-recommendation discovery, Korean styling content, free-shipping economics, sizing and returns, local registration and seasonal drops.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Ably?",
    "a": "A Korean fashion platform built around personalised, AI-driven recommendations and a free-shipping promise, strongest in women's fashion with growing beauty, lifestyle and men's ranges. Shoppers browse a feed tuned to their taste more than they search a catalogue, which changes how ranges must be built."
  },
  {
    "q": "Can a foreign brand sell on Ably?",
    "a": "Not as a simple cross-border listing exercise. Expect Korean business registration or a local partner, domestic stock or fast Korean delivery, Korean-language content and care, and local returns. We check eligibility and the partner route before promising a launch, and say plainly when Coupang, Musinsa or a Korean distributor fits better."
  },
  {
    "q": "How is Ably different from Musinsa or Zigzag?",
    "a": "Musinsa leans brand and streetwear, Zigzag aggregates women's shopping malls, and Ably pushes personalised discovery and free shipping across a broad fashion range. The same range needs different first images, drop cadence and price architecture on each."
  },
  {
    "q": "Who pays for free shipping?",
    "a": "The economics are shared through commission, pricing and platform programs rather than magic. We model delivery and returns into every style's price, because a bestseller with a high return rate can lose money at scale."
  },
  {
    "q": "How do Ably fees work?",
    "a": "Plan around category and program-dependent commission, coupon and promotion contributions, and your delivery and returns costs. Terms vary by seller and category, so we model net margin per style on your actual agreement."
  },
  {
    "q": "How fast must styles turn?",
    "a": "Fast. Korean fashion shoppers expect frequent new drops, seasonal timing measured in weeks, and quick markdowns. A two-season Western range plan will look stale in the feed by month two."
  },
  {
    "q": "Who owns the Ably account and catalogue?",
    "a": "Your business or your contracted Korean entity should. Where a partner holds registration, shop, data, settlement and exit terms go in writing before launch."
  },
  {
    "q": "Can you run Ably with Musinsa and Coupang?",
    "a": "Yes — one Korean stock pool and care operation, with drops, exclusives and pricing planned per platform so channels do not cannibalise each other."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-mobile-screen",
    "value": "App-First",
    "label": "Korean fashion"
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "value": "AI Picks",
    "label": "Personalised feed"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Free Shipping",
    "label": "Core promise"
  },
  {
    "icon": "fa-solid fa-shirt",
    "value": "Women's",
    "label": "Fashion-led range"
  }
];

const heroChecks = [
  "Korean consumers, Korean operations: Ably is a Korean-language fashion app, and serious selling generally means local registration, domestic delivery, Korean sizing and Korean care",
  "Feed-first merchandising — Ably's personalised recommendations reward fresh styles, strong first images and review velocity, not a static catalogue",
  "Free-shipping economics modelled honestly after commission, delivery, returns and coupon costs, because the shopper's free delivery is somebody's cost"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No Korean operation",
    "body": "Foreign registration, slow overseas delivery and English content in a local fashion app."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Static catalogue",
    "body": "One range uploaded once while the feed rewards fresh styles weekly."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Weak first images",
    "body": "Flat packshots losing the scroll against styled Korean photography."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Sizing translated",
    "body": "Western sizes without Korean measurements, fit notes or model information."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Free-shipping maths ignored",
    "body": "Delivery and returns priced nowhere until margin disappears."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Returns unmanaged",
    "body": "Fit returns accepted as fate instead of fixed in content and sizing."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Season timing late",
    "body": "Styles landing weeks after Korean shoppers wanted them."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Reviews left unworked",
    "body": "Photo reviews and fit feedback — core feed signals — never encouraged."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Care in the wrong language",
    "body": "Korean inquiries answered late or through translation."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Price architecture flat",
    "body": "No entry styles, heroes or set pricing for coupon events."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No drop cadence",
    "body": "Newness arriving in lumps the recommendation feed cannot use."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Partner opacity",
    "body": "Local partner holding shop, data and settlements without exit terms."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Ably Account Management",
    "body": "Route-to-market checks, registration or partner setup and weekly drop trading.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Korean titles, measurements, fit notes and options completed properly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Ably SEO & Discovery",
    "body": "Feed and search discovery: style keywords, occasions and trends.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Paid Visibility",
    "body": "Coupons and campaign placement modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Peak Management",
    "body": "Seasonal drops and sale events planned in weeks, not quarters."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Styled Korean photography, fit imagery and short video.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "First-image, sizing and review work that converts the feed.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Style-level sell-through, plus Musinsa and Coupang planning.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Korean trend, occasion and style-keyword research",
      "Competitor price and drop-cadence analysis",
      "Labelling, fibre and import requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Korean titles with style, fit and occasion clear",
      "Full measurements, model size and fabric detail",
      "Delivery, returns and exchange terms in Korean",
      "Colour and size options photographed, not listed blind"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Drops structured for the recommendation feed",
      "Category and style tags matched to Ably's taxonomy",
      "Entry styles, heroes and sets by price point",
      "Seasonal architecture in weekly waves"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by style, colour and size",
      "Fit-review analysis feeding sizing fixes",
      "Markdown timing tested against stock age",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — registration file and shop presentation",
    "Weekly drop and catalogue maintenance",
    "Price and coupon monitoring against Korean fashion rivals"
  ],
  [
    "Korean customer service coordination",
    "Dispatch, delivery and exchange monitoring",
    "Returns handled by fit, quality and colour cause"
  ],
  [
    "Coupon and campaign maintenance",
    "Settlement reconciliation with entity or partner",
    "Reporting on sell-through, returns and net margin"
  ]
];

const organicLists: string[][] = [
  [
    "Korean style, occasion and trend keywords",
    "Titles and tags the feed can classify",
    "Attribute completeness for filters and recommendations"
  ],
  [
    "First-image quality as a click-through factor",
    "Photo reviews and ratings as feed signals",
    "Fresh drops at a cadence the feed rewards"
  ],
  [
    "Price position against Musinsa, Zigzag and Coupang",
    "Content refreshed with Korean seasons",
    "Competitor drop tracking weekly"
  ]
];

const paidLists: string[][] = [
  [
    "Coupon and sale-event offers by margin",
    "Set and multi-buy pricing for thresholds",
    "Campaign placement where eligible"
  ],
  [
    "Drop timing around Korean seasons and holidays",
    "Styled creative for every wave",
    "New-style support separated from markdown activity"
  ],
  [
    "Discount depth modelled against delivery and returns",
    "Budget split across Ably, Musinsa and Coupang",
    "Spend measured on net margin per style"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, photo reviews and fit feedback",
    "Listing status — labelling or policy queries",
    "Dispatch and delivery tracking"
  ],
  [
    "Returns and exchanges by cause and size",
    "Stock age monitoring by style",
    "Settlement and partner-account reconciliation"
  ],
  [
    "Fibre, labelling and import-data maintenance",
    "Season and sale calendar awareness",
    "Operational reporting with an exception list"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Styled flat-lay creative"
  },
  {
    "img": "/images/fsh-conversion.webp",
    "alt": "Two shoppers comparing a fashion product on a phone with a payment card in hand",
    "title": "App-first shopping imagery"
  },
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "Creator filming a fashion video on a camera",
    "title": "Short-video & creator content"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing packed into a box ready for delivery or return",
    "title": "Delivery & returns clarity"
  },
  {
    "img": "/images/bty-acquisition.webp",
    "alt": "Beauty shopper holding an open compact",
    "title": "Beauty add-on ranges"
  },
  {
    "img": "/images/jwl-insight-seo.webp",
    "alt": "An assortment of jewellery laid out on a table",
    "title": "Accessories & jewellery"
  },
  {
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "Folded shirt styled with a phone, watch and sneakers",
    "title": "Outfit & set styling"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Rails of patterned clothing in a bright fashion studio",
    "title": "Seasonal range presentation"
  }
];

const creativeLists: string[][] = [
  [
    "Styled first images made for the feed scroll",
    "Fit imagery with model height and size",
    "Fabric, colour and detail close-ups",
    "Outfit and set combinations"
  ],
  [
    "Korean measurement and size graphics",
    "Seasonal drop and sale creative",
    "Photo-review style lifestyle shots",
    "Short try-on and movement clips"
  ]
];

const journeyLabels = [
  "Feed discovery",
  "Fit & review check",
  "Free-shipping order",
  "Next drop"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Entry styles, heroes and sets by price point",
      "Coupon thresholds planned, not panicked",
      "Markdowns timed by stock age"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "First images that stop the scroll",
      "Measurements and model information clear",
      "Colour accuracy across options"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Photo reviews with fit feedback",
      "Korean care that answers fast",
      "Exchanges made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Weekly drops shoppers return for",
      "Outfit and accessory attachment",
      "Seasonal wardrobes, not one-off items"
    ]
  }
];

const campaignTimeline = [
  "Route check",
  "Range plan",
  "First drops",
  "Sale event",
  "Season peak",
  "Markdown cycle"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Korean Fashion Calendar",
    "items": [
      "Seasons, holidays and sale events in weekly waves",
      "Drops timed to Korean weather and occasions",
      "Stock and courier capacity planned"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Coupon Mechanics",
    "items": [
      "Coupon maths including delivery and returns",
      "Markdown cadence by style age",
      "Price monitoring across Korean platforms"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Feed Traffic",
    "items": [
      "Fresh styles fed into recommendations",
      "Creative refresh ahead of events",
      "Heroes restocked before they sell out"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Net margin after commission, delivery and returns",
      "Return rate by style and size",
      "Learnings fed into the next drop"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Route to market, range, imagery, sizing, returns and pricing. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Korean trend and competitor research, plus a margin model with free shipping and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A drop calendar in weekly waves, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix first images, measurements and Korean content before scaling drops."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Coupons and events timed to seasons and stock."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Returns and stock age watched weekly, then Musinsa or Coupang on the same operation."
  }
];

const fitRows = [
  {
    "goal": "Get into Korean fashion",
    "fit": "Registration, partner and labelling checks first."
  },
  {
    "goal": "Fix a stale catalogue",
    "fit": "Weekly drop cadence the feed can reward."
  },
  {
    "goal": "Improve first-image clicks",
    "fit": "Styled Korean photography and fit imagery."
  },
  {
    "goal": "Cut fit returns",
    "fit": "Measurements, model info and review-led fixes."
  },
  {
    "goal": "Make free shipping pay",
    "fit": "Style-level margin including delivery and returns."
  },
  {
    "goal": "Win sale events",
    "fit": "Sets, coupons and stock planned by wave."
  },
  {
    "goal": "Clear aged styles",
    "fit": "Markdown timing and set routes before season end."
  },
  {
    "goal": "Expand across Korea",
    "fit": "Ably, Musinsa and Coupang on one stock pool."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-mobile-screen",
    "title": "Feed-First Merchandising",
    "body": "Drops, first images and reviews built for recommendations."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Access",
    "body": "Local registration and partner limits stated before you spend."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Korean Fit Discipline",
    "body": "Measurements and model information, not converted guesses."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Watch Returns",
    "body": "Fit causes tracked by style and size weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Weekly Cadence",
    "body": "Seasons planned in waves, the way Korean fashion moves."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through and stock age drive markdowns."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, delivery, coupons and returns."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Ably alongside Musinsa, Zigzag and Coupang."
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
    "name": "Mina Studio",
    "sub": "Ably — women's fashion",
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A hand holding a phone showing a fashion shopping app",
    "gallery": "Mina weekly drop rebuild",
    "challenge": "One seasonal upload, flat packshots and a feed that had stopped showing the shop.",
    "services": "Drop cadence, creative and catalogue.",
    "strategy": "Weekly waves, styled first images and Korean fit content.",
    "result": "Steadier feed traffic and sell-through.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Feed traffic"
      },
      {
        "value": "Higher",
        "label": "Sell-through"
      },
      {
        "value": "More",
        "label": "Photo reviews"
      }
    ]
  },
  {
    "name": "Joon Basics",
    "sub": "Ably — everyday essentials",
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Sneakers beside a folded hoodie on a plain background",
    "gallery": "Joon fit and returns fix",
    "challenge": "Bestselling basics losing money once free shipping and fit returns were counted.",
    "services": "Pricing, sizing and operations.",
    "strategy": "Measurement rebuild, set pricing and style-level margin rules.",
    "result": "Fewer returns and profitable heroes.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Fit returns"
      },
      {
        "value": "Protected",
        "label": "Style margin"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      }
    ]
  },
  {
    "name": "Ara Accessories",
    "sub": "Ably — jewellery & accessories",
    "img": "/images/jwl-hero.webp",
    "alt": "A jewellery display case filled with rings and necklaces",
    "gallery": "Ara outfit attachment",
    "challenge": "Accessories listed alone, never styled with the outfits shoppers were buying.",
    "services": "Merchandising and campaigns.",
    "strategy": "Outfit sets, occasion tags and event-timed drops.",
    "result": "Higher attachment and repeat buyers.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Attachment"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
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
    <div className="abl-card-head">
      <span className="abl-tile abl-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="abl-list-card">
      <div className="abl-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function AblySellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero abl-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Ably Seller Management</Pill>
              <h1>Ably Seller Management for Korean Fashion Brands</h1>
              <p className="lead">Ably is Korea's personalised fashion app: an AI-tuned feed, a free-shipping promise and shoppers who discover women's fashion by scrolling, not by searching a catalogue. That rewards fresh drops, styled first images and photo reviews — and it is a Korean operation, with local registration, delivery, sizing and care behind every order. We check the route in first, then run the shop in weekly waves with free-shipping economics counted honestly.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row abl-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Ably audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="abl-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Rails of colourful garments in a fashion boutique"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="abl-hero-stats">
                {heroStats.map((s) => (
                  <div className="abl-hero-stat" key={s.label}>
                    <span className="abl-hero-stat-icon">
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
      <section className="section abl-page">
        <div className="container">
          <div className="abl-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Ably seller challenges we solve</h2>
            <p className="lead">Ably rewards newness and fit clarity. Most stalled shops have a cadence, imagery or returns problem long before demand is the issue.</p>
          </div>
          <div className="abl-prob-grid">
            {problems.map((pr) => (
              <article className="abl-prob-card" key={pr.title}>
                <span className="abl-tile abl-tile-orange abl-tile-lg">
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
      <section className="section section-soft abl-page">
        <div className="container">
          <div className="abl-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Ably services</h2>
            <p className="lead">Eight services covering the whole Ably operation. Route to market, drop cadence and Korean content gate everything else, so that is where the work starts.</p>
          </div>
          <div className="abl-services-grid">
            {services.map((sv) => (
              <article className="abl-service-card" key={sv.num}>
                <p className="abl-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="abl-closing">Selling elsewhere in Korea too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft abl-page">
        <div className="container">
          <div className="abl-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; shop management</h2>
            <p className="lead">The daily operational work. Weekly drops and fit-return discipline are the two things that most often hold a fashion shop back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="abl-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Ably.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section abl-page">
        <div className="container">
          <div className="abl-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is continuous here, because the feed judges freshness, first images and reviews every day.</p>
          </div>
          <div className="abl-ops-grid">
            {catalogCards.map((c) => (
              <article className="abl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="abl-closing">On the last few fashion shops we took on, returns traced back to missing measurements and model information. Fixing fit content is usually the fastest margin available.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft abl-page">
        <div className="container">
          <div className="abl-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Ably feed, search &amp; discovery</h2>
            <p className="lead">Ably discovery is recommendation-led, with search, occasions and trends around it. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="abl-closing">Marketplace discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  abl-page">
        <div className="container">
          <div className="abl-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Ably coupons, campaigns &amp; paid growth</h2>
            <p className="lead">Coupons and sale events work when the feed already likes the shop — and when delivery and returns are in the maths.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="abl-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft abl-page">
        <div className="container">
          <div className="abl-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">The first image is the storefront in a scrolling feed. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="abl-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="abl-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="abl-bullets-card">
            <div className="abl-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="abl-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section abl-page abl-navy">
        <div className="container">
          <div className="abl-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control the feed or checkout, so optimization means everything upstream — first images, fit clarity, reviews and price architecture.</p>
          </div>
          <div className="abl-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="abl-journey-item">
                <h4 className="abl-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right abl-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="abl-conv-grid">
            {conversionCards.map((c) => (
              <article className="abl-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list abl-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="abl-closing abl-closing-navy">A shop that uploads once a season is invisible by month two. Cadence is worth more than catalogue size.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  abl-page">
        <div className="container">
          <div className="abl-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Returns, stock age and review velocity decide whether a season makes money.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section abl-page">
        <div className="container">
          <div className="abl-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Drops, campaigns &amp; Korean seasons</h2>
            <p className="lead">Korean fashion seasons move in weeks. Drops, sale events and markdown timing decide a large share of the year.</p>
          </div>
          <div className="abl-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="abl-timeline-item">
                <h4 className="abl-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right abl-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="abl-ops-grid">
            {campaignCards.map((c) => (
              <article className="abl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="abl-closing">Sale events are won on fresh stock and sets, not deeper coupons on aged styles.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft abl-page">
        <div className="container">
          <div className="abl-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Ably growth process</h2>
            <p className="lead">Six steps. Registration, range cadence and Korean content sit at the front, because a static translated catalogue will not be recommended.</p>
          </div>
          <div className="abl-steps-grid">
            {steps.map((st) => (
              <article className="abl-step-card" key={st.num}>
                <p className="abl-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="abl-closing">Discounting a stale catalogue harder is the most common wasted effort here. Newness and fit come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section abl-page">
        <div className="container">
          <div className="abl-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Ably services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="abl-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`abl-compare-row${i % 2 === 1 ? " abl-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft abl-page">
        <div className="container">
          <div className="abl-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Ably</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="abl-why-grid">
            {whyUs.map((w) => (
              <article className="abl-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section abl-page">
        <div className="container">
          <div className="abl-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Ably results &amp; case studies</h2>
            <p className="lead">Three Korean fashion and accessory brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="abl-case-grid">
            {cases.map((c) => (
              <article className="abl-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="abl-case-sub">{c.sub}</p>
                <Image className="abl-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="abl-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="abl-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="abl-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="abl-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="abl-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="abl-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="abl-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row abl-case-btns">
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
      <section className="section abl-page">
        <div className="container">
          <div className="abl-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Ably FAQs</h2>
            <p className="lead">Eight questions that come up in most Ably conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section abl-page final-cta-blue abl-cta">
        <div className="container">
          <h2>Find out what your brand could do on Ably</h2>
          <p className="lead">Book an Ably audit. We will review your Korean route to market, drop cadence, imagery, sizing, returns and free-shipping maths, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row abl-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Ably audit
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
