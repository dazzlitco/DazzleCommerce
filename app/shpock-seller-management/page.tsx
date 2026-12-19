import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Shpock Seller Management Agency | Austria, Germany & UK Flea Market App",
  description: "Shpock seller management: secondhand and clearance listings, local app visibility, offer handling, scam prevention, ratings and safe pickup in Austria, Germany and the UK.",
  alternates: { canonical: "https://dazzlecommerce.com/shpock-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/shpock-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Shpock Seller Management Agency | Austria, Germany & UK Flea Market App",
    description: "Shpock seller management: secondhand and clearance listings, local app visibility, offer handling, scam prevention, ratings and safe pickup in Austria, Germany and the UK.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shpock Seller Management Agency | Austria, Germany & UK Flea Market App",
    description: "Shpock seller management: secondhand and clearance listings, local app visibility, offer handling, scam prevention, ratings and safe pickup in Austria, Germany and the UK.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a business sell on Shpock?",
    "a": "Commercial sellers operate there, but it remains C2C-led and the rules, fees and presentation differ by country and account type. We check fit and current terms first; acceptance and features are Shpock's decision and never guaranteed."
  },
  {
    "q": "Is there escrow or buyer protection?",
    "a": "Only within the payment routes Shpock itself provides, and terms vary. Cash on collection and bank transfers arranged in chat carry no platform escrow. We steer deals to the safest route available and write the exceptions down."
  },
  {
    "q": "Which countries and languages?",
    "a": "Shpock's heartland is Austria and Germany, with a UK presence. Listings and chat should be in local language — German for DACH buyers, English in the UK — including local size and condition terms."
  },
  {
    "q": "How do we stop scams?",
    "a": "Never follow payment or courier links sent in chat, keep communication in the app, verify transfers in your own bank, refuse overpayments, and meet sensibly for valuable items. New scam scripts get added to your playbook as they appear."
  },
  {
    "q": "What does it cost?",
    "a": "Depending on country and account: listing or selling fees, optional boosts, and payment or postage charges where used. We model net per item after fees, postage and chat time, not a headline percentage."
  },
  {
    "q": "What legal duties apply to commercial sellers?",
    "a": "In the EU: consumer and withdrawal rights where they apply, VAT, EPR and GPSR for applicable goods, and honest commercial identification; in the UK, its own consumer and VAT rules. Used-goods schemes need proper tax advice, which we flag early."
  },
  {
    "q": "Who owns the profile and ratings?",
    "a": "Your business. Ratings are slow to earn and belong to the account, so we protect them like an asset and document everything we do."
  },
  {
    "q": "Shpock, willhaben or both?",
    "a": "Often both in Austria: willhaben for search-led local reach, Shpock for feed-and-chat bargain demand, with one honest stock list behind them."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-mobile-screen",
    "value": "App-first",
    "label": "Feed, chat & offers"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Nearby",
    "label": "Distance decides discovery"
  },
  {
    "icon": "fa-solid fa-handshake",
    "value": "C2C-led",
    "label": "Haggling is the culture"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Ratings",
    "label": "Your profile is the shopfront"
  }
];

const heroChecks = [
  "Honest model first: Shpock is a C2C flea-market app — offers, chat and pickup, with payment protection only where the platform's own payment route is used",
  "Real-item photos, condition honesty and floor prices, so haggling stays profitable instead of random",
  "Scam playbooks, local-language listings and commercial-seller duties handled before volume"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Catalogue in a flea market",
    "body": "Hundreds of identical new lines where buyers hunt one-off bargains."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Studio photos, zero trust",
    "body": "Renders for used items buyers want to see flaws on."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "No floor price",
    "body": "Every offer negotiated from scratch, margin decided by mood."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Condition optimism",
    "body": "'Like new' items that earn the rating they deserve."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Slow chat",
    "body": "Offers answered after the buyer bought the one two streets away."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Postage surprises",
    "body": "Shipping cost discovered in chat, deal dies in chat."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Wrong neighbourhood pricing",
    "body": "National prices in a feed sorted by distance."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Payment-link scams",
    "body": "Fake courier and 'secure payment' pages sent by strangers."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Sold items still live",
    "body": "Chats wasted, ratings dented, buyers annoyed."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Sizes without measurements",
    "body": "Fashion listed by label size alone, returns by chat."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Season missed",
    "body": "Coats in January, garden sets in September."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Commercial duties skipped",
    "body": "Business trading dressed as private selling."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Shpock Account Management",
    "body": "Profile, ratings, listing freshness and the daily chat-and-cleanup rhythm across Austria, Germany or the UK.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing Management",
    "body": "Titles, categories, condition reports, measurements and pickup or postage terms for fashion, home, electronics, bikes and clearance."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Feed & Search Visibility",
    "body": "Local search terms, category accuracy, distance logic and relisting timing against nearby items.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Boosts & Featured Listings",
    "body": "Paid visibility where offered, only after price and photos earn it, measured per sold item.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Clear-Outs",
    "body": "Spring, back-to-school, winter and Christmas stock photographed and listed before demand peaks."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Phone Photography",
    "body": "Daylight real-item photos, labels, flaws and scale — believable at thumbnail size.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Offer & Chat Optimization",
    "body": "Floor prices, reply templates, bundle offers and pickup booking that cuts no-shows.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Recommerce Expansion",
    "body": "Sell-through by category and district, plus routes into willhaben, resale channels and your own recommerce shop.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Local search terms in German or English, as buyers actually type them",
      "Nearby listings checked for price, condition and days listed",
      "Compliance mapping: VAT and used-goods treatment, EPR, GPSR and consumer rights by country"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Brand, item, size and condition in the title",
      "Flaws, age, measurements and what is included, plainly",
      "Pickup area, postage option and payment route up front",
      "Neighbourly copy, not corporate catalogue text"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Listing Structure",
    "items": [
      "Correct category so feed and filters surface the item",
      "One-offs listed singly; bundles where buyers want sets",
      "Consistent profile and backdrop across listings",
      "Clearance, returns and true secondhand separated"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Views, favourites and offers tracked by listing",
      "Price drops and new first photos for ignored items",
      "Relisting rhythm for ageing stock",
      "Sold items removed the same day, always"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Profile, ratings and response-time care",
    "Listing freshness and expiry management",
    "Nearby price checks in your categories"
  ],
  [
    "Chat and offer handling within agreed hours",
    "Pickup, postage and payment coordination",
    "Scam, no-show and dispute logging"
  ],
  [
    "Boost and clear-out campaign upkeep",
    "Net-per-item reporting after fees and time",
    "Weekly fixes by stock value, not listing count"
  ]
];

const organicLists: string[][] = [
  [
    "Local-language titles with brand and size first",
    "Category and attribute accuracy for filters",
    "Condition terms buyers search, used honestly"
  ],
  [
    "Distance and pickup-area logic",
    "First photo built for the feed thumbnail",
    "Relisting timed to evenings and weekends"
  ],
  [
    "Price against nearby items, not national averages",
    "Seasonal terms ahead of each wave",
    "Repeat-buyer and follower care"
  ]
];

const paidLists: string[][] = [
  [
    "Boosts for good items in crowded categories",
    "Featured spend capped by item margin",
    "Bundle pricing that lifts basket size"
  ],
  [
    "Timing around paydays, weekends and seasons",
    "Photos and price fixed before any boost",
    "Clear-out pushes separated from evergreen stock"
  ],
  [
    "Fees, postage and chat time in the model",
    "Budget split across Shpock and willhaben",
    "Boosts judged on sales, never views"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and response time",
    "Flagged or removed listing monitoring",
    "Unanswered chat tracking"
  ],
  [
    "Cancelled deals and no-shows by category",
    "Postage disputes and damage claims",
    "Stock accuracy across channels"
  ],
  [
    "Compliance: commercial ID, VAT, EPR, GPSR, consumer info",
    "Seasonal and holiday calendar awareness",
    "Weekly exception list, short and actionable"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded neutral garments stacked inside an open cardboard box",
    "title": "Fashion, folded & honest"
  },
  {
    "img": "/images/ecommerce-app-development-hero.webp",
    "alt": "A woman in a knit jumper browsing clothes on her phone",
    "title": "Feed-first listings"
  },
  {
    "img": "/images/uk-journey-discover.webp",
    "alt": "A shopper viewing an orange jacket on a phone at home",
    "title": "Thumbnail that earns a tap"
  },
  {
    "img": "/images/sft-hero.webp",
    "alt": "A group training with resistance bands in a dark gym",
    "title": "Sport & fitness kit"
  },
  {
    "img": "/images/jwl-merchandising.webp",
    "alt": "A jeweller working at a bench with tools and stones",
    "title": "Jewellery & small valuables"
  },
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "Glass counters of cameras in an electronics shop",
    "title": "Cameras & electronics"
  },
  {
    "img": "/images/fur-acquisition.webp",
    "alt": "A moody living room with sofa, armchairs and framed art",
    "title": "Furniture in situ"
  },
  {
    "img": "/images/ecommerce-app-development-one-tap-reorder.webp",
    "alt": "Hands holding a phone with a shopping list in a store",
    "title": "Offers, chat & pickup"
  }
];

const creativeLists: string[][] = [
  [
    "Actual item in daylight, first photo uncluttered",
    "Flaws, labels and serial plates close up",
    "Measurements shown, not just stated",
    "Scale reference for furniture and kit"
  ],
  [
    "Consistent backdrop so the profile looks like one seller",
    "Seasonal context without staging tricks",
    "What's included laid out in one frame",
    "Short clips for bikes, machines and electronics"
  ]
];

const journeyLabels = [
  "Feed",
  "Trust check",
  "Offer",
  "Handover"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against nearby items in similar condition",
      "Floor price set before offers open",
      "Bundles for sets buyers actually want"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Real photos, flaws visible",
      "Measurements and condition in plain words",
      "Pickup area and postage stated early"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings protected on every deal",
      "Safe payment routes, no chat links",
      "Honest commercial identity"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Followers alerted to new clear-outs",
      "Repeat local buyers recognised",
      "Trade-in offers where they fit"
    ]
  }
];

const campaignTimeline = [
  "Sort stock",
  "Photograph",
  "List locally",
  "Season opens",
  "Peak chat",
  "Clear & learn"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Local Calendar",
    "items": [
      "Spring clear-out, summer garden, back-to-school, winter coats, Christmas",
      "Stock photographed before each wave",
      "Chat capacity planned for weekends"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Markdown steps by days listed",
      "Bundle deals for rooms and wardrobes",
      "Nearby price checks before cuts"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Visibility",
    "items": [
      "Relisting and boosts timed to browsing hours",
      "Seasonal search terms in titles",
      "Profile kept tidy through peak"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net per item after fees, postage and time",
      "What neighbours actually bought",
      "Next season's stock order, corrected"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Stock fit, photos, local prices, chat speed, ratings and payment safety. Yours to keep either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Nearby listings and local search terms, plus net-per-item maths with fees and time included."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A seasonal plan for clear-outs and core secondhand lines, with floor prices and owners."
  },
  {
    "num": "04",
    "title": "List Properly",
    "body": "Photos, condition and terms fixed before a cent of boost spend."
  },
  {
    "num": "05",
    "title": "Promote & Chat",
    "body": "Selective boosts and replies fast enough to win the evening feed."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, scams and sell-through weekly, then more districts or channels."
  }
];

const fitRows = [
  {
    "goal": "Clear returns and overstock",
    "fit": "Graded, honestly described and priced for neighbours, not warehouse rent."
  },
  {
    "goal": "Launch a recommerce arm",
    "fit": "Secondhand demand tested in the app before a dedicated shop."
  },
  {
    "goal": "Move local bulky stock",
    "fit": "Pickup-first listings with measurements and van detail."
  },
  {
    "goal": "Sell refurbished tech",
    "fit": "Grading and warranty clarity private sellers cannot match."
  },
  {
    "goal": "Reach bargain hunters",
    "fit": "Feed-native photos and prices, without cheapening your main shop."
  },
  {
    "goal": "Cut scam losses",
    "fit": "Payment rules and chat playbooks your team follows every time."
  },
  {
    "goal": "Win seasonal clear-outs",
    "fit": "Stock ready before spring, school and winter waves."
  },
  {
    "goal": "Expand in DACH and the UK",
    "fit": "Shpock with willhaben and your shop on one honest stock list."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Flea-Market Fluency",
    "body": "We price, photograph and haggle the way C2C buyers expect."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Protection",
    "body": "Escrow only exists inside platform payment routes. We plan around that."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Local Language",
    "body": "German listings for DACH, English for the UK, local terms included."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Ratings as Assets",
    "body": "Every chat and handover treated as profile-building."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Rhythm",
    "body": "Clear-outs timed to demand waves, not warehouse pressure."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Neighbourhood Data",
    "body": "Prices and sell-through by district, not national averages."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net per item after fees, postage and chat time."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Shpock alongside willhaben and your shop, stock kept truthful."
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
    "name": "Austrian fashion retailer",
    "sub": "Shpock — returns & resale",
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Rails of colourful dresses in a clothing studio",
    "gallery": "Returns, graded honestly",
    "challenge": "Customer returns warehoused until they were worthless.",
    "services": "Grading, phone photography and chat handling.",
    "strategy": "Condition tiers, measurements in every listing and floor prices.",
    "result": "Returns became a local revenue line.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Stock turn"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Home & fitness clear-out",
    "sub": "Shpock — local bulky",
    "img": "/images/sft-community.webp",
    "alt": "Five women lifting dumbbells together in a bright gym",
    "gallery": "Pickup-first bulky stock",
    "challenge": "Fitness and home stock too heavy to post profitably.",
    "services": "Local listings, bundles and pickup booking.",
    "strategy": "Distance-aware pricing and weekend collection slots.",
    "result": "Bulky stock cleared without freight bills.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Freight cost"
      },
      {
        "value": "Fewer",
        "label": "No-shows"
      },
      {
        "value": "Higher",
        "label": "Bundle rate"
      }
    ]
  },
  {
    "name": "Refurbished electronics seller",
    "sub": "Shpock — devices",
    "img": "/images/elc-lifecycle.webp",
    "alt": "Cables, chargers and a mouse packed in an organiser case",
    "gallery": "Trust in a C2C feed",
    "challenge": "Refurbished kit lost to private sellers on price.",
    "services": "Grading, warranty copy and safe payment process.",
    "strategy": "Battery and test detail up front, platform payment routes only.",
    "result": "Buyers paid for certainty.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Scam losses"
      },
      {
        "value": "Healthier",
        "label": "Net per item"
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
    <div className="spk-card-head">
      <span className="spk-tile spk-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="spk-list-card">
      <div className="spk-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ShpockSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero spk-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Shpock Seller Management</Pill>
              <h1>Shpock Seller Management for Secondhand, Clearance &amp; Local Sellers</h1>
              <p className="lead">Shpock — the 'shop in your pocket' — is a flea-market app first: people in Austria, Germany and the UK scrolling nearby bargains, making offers, chatting and arranging pickup or postage. It rewards sharp photos, fair prices and fast replies, and it punishes businesses that arrive with a polished catalogue and no patience for offers. We manage Shpock as what it is — C2C-led local commerce with room for commercial sellers who behave like good neighbours.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row spk-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Shpock audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="spk-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-app-development-browse-and-buy.webp"
                  alt="A hand holding a phone showing a red top in a shopping app"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="spk-hero-stats">
                {heroStats.map((s) => (
                  <div className="spk-hero-stat" key={s.label}>
                    <span className="spk-hero-stat-icon">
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
      <section className="section spk-page">
        <div className="container">
          <div className="spk-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Shpock seller challenges we solve</h2>
            <p className="lead">A flea market has flea-market rules. Buyers expect to haggle, condition matters more than branding, and trust comes from ratings, real photos and how you answer a message at 8pm.</p>
          </div>
          <div className="spk-prob-grid">
            {problems.map((pr) => (
              <article className="spk-prob-card" key={pr.title}>
                <span className="spk-tile spk-tile-orange spk-tile-lg">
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
      <section className="section section-soft spk-page">
        <div className="container">
          <div className="spk-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Shpock services</h2>
            <p className="lead">Eight services for app-based secondhand trading: listing quality, offer handling, local visibility, safe payment habits and stock that actually suits a bargain feed.</p>
          </div>
          <div className="spk-services-grid">
            {services.map((sv) => (
              <article className="spk-service-card" key={sv.num}>
                <p className="spk-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="spk-closing">Also selling on willhaben or Vinted-style channels? See <Link href="/platforms/">all platforms we support</Link> for how the jobs divide.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft spk-page">
        <div className="container">
          <div className="spk-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>App account &amp; shop management</h2>
            <p className="lead">Fresh listings, answered chats and sold items removed. In a feed sorted by recency and distance, neglect is visible within days.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="spk-closing">The same discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, shrunk to phone size and chat speed.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section spk-page">
        <div className="container">
          <div className="spk-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listings &amp; category optimization</h2>
            <p className="lead">A Shpock listing lives or dies on its first photo, its price against nearby items and whether the description answers the obvious questions before the chat starts.</p>
          </div>
          <div className="spk-ops-grid">
            {catalogCards.map((c) => (
              <article className="spk-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="spk-closing">Size, condition and pickup area are the omissions that fill your inbox with the same three questions. We put them in every listing.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft spk-page">
        <div className="container">
          <div className="spk-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Shpock search &amp; feed visibility</h2>
            <p className="lead">Discovery is feed, search, category and distance. We work titles, categories, pricing and relisting rhythm so the right neighbours see the item while it is still fresh.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="spk-closing">App feeds and Google are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  spk-page">
        <div className="container">
          <div className="spk-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Shpock promotion &amp; paid boosts</h2>
            <p className="lead">Boosts and featured options where offered can rescue a good item in a crowded category — or waste money on a mispriced one. We fix price and photos first, then boost selectively.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="spk-closing">Our wider view on paid spend is on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft spk-page">
        <div className="container">
          <div className="spk-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Phone photography &amp; listing creative</h2>
            <p className="lead">Shpock buyers trust daylight and detail over studio gloss. We shoot the actual item, its label, its flaws and its size, in that order.</p>
          </div>
          <div className="spk-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="spk-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="spk-bullets-card">
            <div className="spk-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="spk-closing">Full creative process on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section spk-page spk-navy">
        <div className="container">
          <div className="spk-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Offer-to-handover conversion</h2>
            <p className="lead">You do not control the app, so we optimise the chain you do: seen, trusted, offered on, answered, agreed, collected or posted, and rated well.</p>
          </div>
          <div className="spk-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="spk-journey-item">
                <h4 className="spk-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right spk-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="spk-conv-grid">
            {conversionCards.map((c) => (
              <article className="spk-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list spk-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="spk-closing spk-closing-navy">Haggling without guardrails quietly eats the margin on every item. Floor prices and reply templates keep the flea market fun and profitable.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  spk-page">
        <div className="container">
          <div className="spk-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Ratings, safety &amp; seller performance</h2>
            <p className="lead">Ratings, response time, cancelled deals, scam attempts and postage disputes — watched weekly, because in C2C your profile is your shopfront.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section spk-page">
        <div className="container">
          <div className="spk-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Seasons, clear-outs &amp; local peaks</h2>
            <p className="lead">Spring clear-outs, summer garden and bikes, back-to-school, winter coats and Christmas bargains: secondhand demand is seasonal and local, and stock should be photographed before each wave.</p>
          </div>
          <div className="spk-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="spk-timeline-item">
                <h4 className="spk-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right spk-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="spk-ops-grid">
            {campaignCards.map((c) => (
              <article className="spk-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="spk-closing">Listing winter coats in January is the classic flea-market mistake. The calendar, not the warehouse, decides the order.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft spk-page">
        <div className="container">
          <div className="spk-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Shpock growth process</h2>
            <p className="lead">Six steps, beginning with which stock belongs in a bargain feed at all — and which should stay in your shop at full price.</p>
          </div>
          <div className="spk-steps-grid">
            {steps.map((st) => (
              <article className="spk-step-card" key={st.num}>
                <p className="spk-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="spk-closing">Boosting a mispriced listing is paying to be ignored faster. Foundations first, every time.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section spk-page">
        <div className="container">
          <div className="spk-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Shpock services by business goal</h2>
            <p className="lead">Clearing returns, testing secondhand demand, moving local stock or building a recommerce arm — start from the goal.</p>
          </div>
          <div className="spk-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`spk-compare-row${i % 2 === 1 ? " spk-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft spk-page">
        <div className="container">
          <div className="spk-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Shpock</h2>
            <p className="lead">Eight reasons rooted in C2C behaviour, including the escrow, scam and haggling realities other agencies skip.</p>
          </div>
          <div className="spk-why-grid">
            {whyUs.map((w) => (
              <article className="spk-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section spk-page">
        <div className="container">
          <div className="spk-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Shpock results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for fashion resale, home clearance and electronics in Austria, Germany and the UK — directional outcomes, not guaranteed sales.</p>
          </div>
          <div className="spk-case-grid">
            {cases.map((c) => (
              <article className="spk-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="spk-case-sub">{c.sub}</p>
                <Image className="spk-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="spk-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="spk-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="spk-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="spk-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="spk-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="spk-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="spk-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row spk-case-btns">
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
      <section className="section spk-page">
        <div className="container">
          <div className="spk-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Shpock FAQs</h2>
            <p className="lead">Eight questions businesses ask before joining a flea-market app. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section spk-page final-cta-blue spk-cta">
        <div className="container">
          <h2>Find out what Shpock could clear for you</h2>
          <p className="lead">Book a Shpock audit. We will review stock fit, photos, pricing against nearby listings, offer handling and payment safety, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row spk-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Shpock audit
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
