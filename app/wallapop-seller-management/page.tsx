import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Wallapop Seller Management Agency | Spain & Italy Resale Growth",
  description: "Wallapop seller management for Spain and Italy: second-hand and outlet listings, local pickup and shipped sales, Spanish and Italian copy, pricing, safety and account health.",
  alternates: { canonical: "https://dazzlecommerce.com/wallapop-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/wallapop-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Wallapop Seller Management Agency | Spain & Italy Resale Growth",
    description: "Wallapop seller management for Spain and Italy: second-hand and outlet listings, local pickup and shipped sales, Spanish and Italian copy, pricing, safety and account health.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wallapop Seller Management Agency | Spain & Italy Resale Growth",
    description: "Wallapop seller management for Spain and Italy: second-hand and outlet listings, local pickup and shipped sales, Spanish and Italian copy, pricing, safety and account health.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a business sell on Wallapop?",
    "a": "Yes, but not by quietly running shop volume through a private account. Wallapop is built for private resale, with professional options for eligible businesses in its core markets, and volume, tax and consumer-law obligations follow the account type. We check eligibility and set the account up properly before listing, because limits and warnings are much harder to fix afterwards."
  },
  {
    "q": "How do Wallapop fees work?",
    "a": "Listing is generally free for private sellers, while shipped sales carry shipping and buyer-protection costs, visibility boosts are paid, and professional options may involve subscriptions or category terms. Exact charges vary by country, category and account type, so we model net margin per item on the current terms before pricing, rather than quoting generic rates."
  },
  {
    "q": "Local pickup or shipping — which should we offer?",
    "a": "Both, chosen per item. Bulky, fragile or high-value goods often suit local meetup and inspection; small, shippable items reach far more buyers with in-app payment and shipping. We set the route, parcel size and price for each listing deliberately instead of defaulting everything one way."
  },
  {
    "q": "Which countries and languages does Wallapop work in?",
    "a": "Wallapop's strength is Spain, with Italy the other major market, and buyers search and chat in Spanish and Italian. A seller outside those markets, or listing in English, should expect weak discovery. We write listings and handle chat in local language, and we will tell you plainly if your stock and location do not fit."
  },
  {
    "q": "How do we avoid scams on Wallapop?",
    "a": "Keep payment inside the app, never follow payment links sent in chat, refuse courier-collection stories and off-platform deals, and meet in public places for local sales. Most losses start with a buyer asking to move off platform. We build those refusals into the chat routine so they happen every time, not just when someone remembers."
  },
  {
    "q": "Why are our listings visible but not selling?",
    "a": "Usually condition and comparison: thin photos, no measurements, or a price set against new retail instead of sold second-hand listings. Buyers compare nearby alternatives quickly, and listings that withhold detail get skipped or lowballed."
  },
  {
    "q": "Who owns the Wallapop account and listings?",
    "a": "You do, always. The account, listings, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Wallapop alongside Vinted and our own store?",
    "a": "Yes. One stock pool can serve several resale channels, with pricing planned so channels do not undercut each other and sold items are delisted everywhere promptly. See our Vinted and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Local",
    "label": "Meetup sales"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Shipped",
    "label": "In-app payment"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "ES + IT",
    "label": "Native listing copy"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Ratings & reviews"
  }
];

const heroChecks = [
  "Honest model first: Wallapop is built for private resale, so business sellers need the right account type, volumes and tax footing — we check eligibility before listing anything",
  "Every listing priced and written for its route — local pickup in your city, shipped with buyer protection, or both — in the Spanish or Italian buyers actually search",
  "Safety built into the routine: in-app payment only, no off-platform links, and meetup and shipping habits that keep scams out of the inbox"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-language",
    "title": "Listings in the wrong language",
    "body": "English titles on a platform searched in Spanish and Italian, invisible to local buyers."
  },
  {
    "icon": "fa-solid fa-user-slash",
    "title": "Business volume, private account",
    "body": "Shop-level stock run as a private seller until limits, warnings or tax questions arrive."
  },
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Local-only by accident",
    "body": "Shipping switched off, so a good item waits on one neighbourhood instead of the whole country."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photos that hide condition",
    "body": "Dark, cropped images that make buyers assume the worst about a used item."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Priced against new retail",
    "body": "Second-hand prices set near shop prices, then cut in panic after weeks of silence."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Chat answered too slowly",
    "body": "Buyers message three sellers and buy from the one who replies first with a clear answer."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Shipping handled ad hoc",
    "body": "Wrong parcel sizes, slow dispatch and packaging that damages the item and the rating."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Scam messages entertained",
    "body": "Fake payment links and off-platform requests answered instead of reported and blocked."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Condition described vaguely",
    "body": "'Good condition' with no flaws listed, so disputes and returns follow the sale."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Brand-only titles missing the item, size and model terms people type."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasonal stock listed late",
    "body": "Bikes in autumn, coats in spring — resale demand is seasonal and listings miss it."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No view of what sells",
    "body": "Dead listings never refreshed, repriced or withdrawn, cluttering the profile."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Wallapop Account Management",
    "body": "Account type, profile, ratings and the weekly listing and chat rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, condition grading, attributes and photo sets completed for resale buyers."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Wallapop SEO & Discovery",
    "body": "Keyword research for how Spanish and Italian buyers search used items, brands and models.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Visibility & Paid Boosts",
    "body": "Listing boosts and professional options where eligible, tested against margin per item.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-truck-fast",
    "title": "Shipping & Meetup Operations",
    "body": "Parcel sizing, dispatch discipline and safe local handover routines by category."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Honest, bright condition photography that sells used goods without overselling them.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Pricing Optimization",
    "body": "Price benchmarking against sold listings, offer handling and bundle deals that clear stock.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by category and city, plus a route into other European resale channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Spanish and Italian buyer search behaviour",
      "Sold-price benchmarking for your category and condition grade",
      "Category, attribute and shipping-size requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, item, size or model clear in local language",
      "Condition graded honestly, every flaw named and photographed",
      "Measurements, compatibility and what's-included detail",
      "Copy written for buyers comparing similar used items nearby"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Listings grouped the way buyers filter — category, size, condition",
      "Local pickup, shipping, or both, set deliberately per item",
      "Photo standards that show front, back, labels and flaws",
      "Seasonal range architecture, evergreen versus seasonal stock"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by category, city and price band",
      "Offer and chat analysis feeding listing fixes",
      "Stale listing refresh, reprice and withdrawal cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — profile, verification and professional options where eligible",
    "Listing maintenance, refreshes and seasonal relisting included",
    "Pricing and competitor monitoring across Spanish and Italian listings"
  ],
  [
    "Chat handling within fast response standards, in Spanish and Italian",
    "Operational monitoring — dispatch time, delivery issues and ratings",
    "Returns and dispute handling with evidence kept per order"
  ],
  [
    "Boost and visibility maintenance on proven listings",
    "Performance reporting on sell-through, offers and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Spanish and Italian search behaviour",
    "Title optimization with item, brand and model terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Location and shipping settings matched to where buyers are",
    "Photo quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable local and shipped listings",
    "Seasonal listings refreshed ahead of demand peaks",
    "Competitor tracking across European resale platforms"
  ]
];

const paidLists: string[][] = [
  [
    "Boost selection by margin, condition and proven demand",
    "Professional account options assessed where eligible",
    "Bundle pricing that moves slow stock with fast lines"
  ],
  [
    "Campaign timing built around seasonal resale peaks",
    "Listing creative refreshed before any paid visibility",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against shipping and protection fees",
    "Budget split across Wallapop and other resale channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and chat response monitoring",
    "Listing status — removed, flagged or restricted products",
    "Dispatch time and delivery performance tracking"
  ],
  [
    "Dispute and return tracking with cause analysis by category",
    "Stock and sell-through monitoring by city and season",
    "Pricing monitoring across Spanish and Italian competitors"
  ],
  [
    "Account-type, tax and reporting obligations kept current",
    "Seasonal resale calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of a folded shirt, wallet, glasses, watch and shoe",
    "title": "Fashion flat lays"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "Bright living room with a white curved sofa and sculptural armchairs",
    "title": "Furniture & home"
  },
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing cameras and electronics in a brightly lit store",
    "title": "Electronics resale"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothes packed inside an open cardboard shipping box",
    "title": "Shipped orders"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home lifestyle imagery"
  },
  {
    "img": "/images/sft-merchandising.webp",
    "alt": "Dumbbells, handles and a resistance band laid out on wood",
    "title": "Sports equipment"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold bracelets and rings displayed on stands in a jewellery shop",
    "title": "Jewellery & watches"
  },
  {
    "img": "/images/aus-journey-delivery.webp",
    "alt": "A courier handing a parcel to a customer at her front door",
    "title": "Local handover"
  }
];

const creativeLists: string[][] = [
  [
    "Bright hero photo on a plain background, no filters",
    "Flaw close-ups that prevent disputes and returns",
    "Size, label and serial-number photos where relevant",
    "Scale references for furniture and bulky items"
  ],
  [
    "Colour-accurate imagery in natural light",
    "Seasonal campaign and bundle creative",
    "Profile presentation maintained to a consistent standard",
    "Short clips for working electronics and moving parts"
  ]
];

const journeyLabels = [
  "Search nearby",
  "Listing & chat",
  "Meetup or shipping",
  "Review & repeat"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against sold listings, not asking prices",
      "Local, shipped, or both — chosen per item",
      "Offer floor set before the first message arrives"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Photos that survive grid comparison",
      "Condition and flaw clarity",
      "Measurements buyers can trust"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and fast, polite chat in local language",
      "In-app payment kept on platform, always",
      "Safe meetup places and times as standard"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Fresh stock drops followers return for",
      "Bundle deals for repeat buyers",
      "Honest grading that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Grade & photograph",
  "Listings live",
  "Season peak",
  "Boost window",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Resale Calendar",
    "items": [
      "January, spring and back-to-school peaks planned ahead",
      "Ranges built around seasonal second-hand demand",
      "Stock and shipping capacity planned against peak orders"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Price drops timed to listing age and views",
      "Markdown cadence by category, not blanket cuts",
      "Price monitoring across resale channels during peaks"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for seasonal windows",
      "Photo and title refresh ahead of peak",
      "New stock supported inside seasonal traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Net margin after shipping, protection and boost costs",
      "Sell-through quality from seasonal buyers",
      "Learnings fed into the next season plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account type and eligibility, listing quality, pricing against sold items, photos, shipping and ratings. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Spanish and Italian keyword research, sold-price analysis, plus a margin model with shipping and fees in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the resale calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix listings, condition notes and photography before paying for visibility."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Boosts and seasonal drops timed to demand, scaled into proven categories."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, disputes and dispatch monitored weekly, then scaling — more categories, or adjacent European resale channels."
  }
];

const fitRows = [
  {
    "goal": "Start selling legitimately",
    "fit": "Account setup — account type, verification, tax footing and profile."
  },
  {
    "goal": "Fix listings that do not sell",
    "fit": "Listing management — condition grading, photos, titles and measurements."
  },
  {
    "goal": "Improve local discovery",
    "fit": "Wallapop SEO plus location, shipping and attribute settings."
  },
  {
    "goal": "Increase shipped sales",
    "fit": "Shipping setup, parcel sizing and buyer-protection routines."
  },
  {
    "goal": "Win seasonal peaks",
    "fit": "Stock, content and boost planning for spring and back-to-school."
  },
  {
    "goal": "Protect ratings",
    "fit": "Chat speed, dispatch discipline and honest condition notes."
  },
  {
    "goal": "Clear slow stock",
    "fit": "Reprice cadence, refresh cycle and bundle offers for aged listings."
  },
  {
    "goal": "Expand across European resale",
    "fit": "Multi-channel strategy across Wallapop, Vinted and your own store on one stock plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-recycle",
    "title": "Resale Focus",
    "body": "Wallapop buyers judge condition, price and distance in seconds, and we build listings that win that judgement."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Account Limits",
    "body": "Business volume needs the right account type; we check eligibility and say so before you list anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Spanish & Italian Copy",
    "body": "Listings and chat written in the language buyers search and negotiate in."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Chat, dispatch and disputes monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Scam Prevention as Routine",
    "body": "In-app payment only, off-platform requests refused, safe meetups as standard."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, offer quality and listing age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after shipping and fees — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Wallapop alongside Vinted and your own store, with stock and pricing kept in harmony."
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
    "name": "Ropa Circular Madrid",
    "sub": "Wallapop — pre-loved fashion",
    "img": "/images/usa-ind-fashion.webp",
    "alt": "Rails of colourful clothing inside a bright fashion boutique",
    "gallery": "Ropa Circular listing refresh",
    "challenge": "Good stock, English titles and one photo per item, so local buyers never found the listings.",
    "services": "Listing rebuild, Spanish copy and shipping setup.",
    "strategy": "Rewrite titles in Spanish, grade condition honestly, add measurement photos and switch on shipped sales.",
    "result": "Views and shipped orders up, with fewer condition disputes.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "More",
        "label": "Shipped orders"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      }
    ]
  },
  {
    "name": "Casa Segunda Mano",
    "sub": "Wallapop — furniture & home",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with a sofa, armchairs and framed artwork",
    "gallery": "Casa Segunda Mano seasonal edit",
    "challenge": "Bulky furniture listed without dimensions or delivery options, waiting on one neighbourhood.",
    "services": "Range operations, local campaigns and analytics.",
    "strategy": "Dimension-led listings, local pickup windows, and seasonal home-refresh drops planned ahead.",
    "result": "Furniture cleared faster and fewer meetups fell through.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Sell-through"
      },
      {
        "value": "Fewer",
        "label": "Failed meetups"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Tecno Reutiliza",
    "sub": "Wallapop — refurbished electronics",
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen with wooden shelves",
    "gallery": "Tecno Reutiliza condition grading",
    "challenge": "Working appliances described vaguely, so buyers lowballed or asked endless questions in chat.",
    "services": "Condition grading, photography and pricing.",
    "strategy": "Tested-and-graded listings with flaw photos, serial details and prices benchmarked to sold items.",
    "result": "Steadier full-price sales and shorter chat threads before purchase.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Full-price mix"
      },
      {
        "value": "Shorter",
        "label": "Time to sale"
      },
      {
        "value": "Higher",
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
    <div className="wlp-card-head">
      <span className="wlp-tile wlp-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="wlp-list-card">
      <div className="wlp-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function WallapopSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero wlp-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-recycle">Wallapop Seller Management</Pill>
              <h1>Wallapop Seller Management for Spain and Italy Resale</h1>
              <p className="lead">Wallapop is where Spain — and increasingly Italy — buys and sells second-hand: fashion, home goods, electronics, bikes, cars and almost everything else, first by local meetup and now increasingly by shipped, in-app-paid orders. That mix is the opportunity and the trap. Listings written for shipped buyers fail locally, business volume run through a private account invites limits, and copy in English simply does not get searched. We run Wallapop as a resale channel in Spanish and Italian, with pricing, fulfilment and safety handled per sale type.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row wlp-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Wallapop audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="wlp-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ebay-hero.webp"
                  alt="Rails of second-hand clothing and framed pictures inside a vintage resale shop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="wlp-hero-stats">
                {heroStats.map((s) => (
                  <div className="wlp-hero-stat" key={s.label}>
                    <span className="wlp-hero-stat-icon">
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
      <section className="section wlp-page">
        <div className="container">
          <div className="wlp-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Wallapop seller challenges we solve</h2>
            <p className="lead">Wallapop rewards fast, honest, well-photographed listings near the buyer. Most stalled sellers have a language, pricing or fulfilment problem long before demand is the issue.</p>
          </div>
          <div className="wlp-prob-grid">
            {problems.map((pr) => (
              <article className="wlp-prob-card" key={pr.title}>
                <span className="wlp-tile wlp-tile-orange wlp-tile-lg">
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
      <section className="section section-soft wlp-page">
        <div className="container">
          <div className="wlp-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Wallapop services</h2>
            <p className="lead">Eight services covering the whole resale operation. On Wallapop, account type, language and the local-versus-shipped decision gate everything else, so that is where the work starts.</p>
          </div>
          <div className="wlp-services-grid">
            {services.map((sv) => (
              <article className="wlp-service-card" key={sv.num}>
                <p className="wlp-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="wlp-closing">Selling pre-loved elsewhere too? See <Link href="/vinted-seller-management/">Vinted</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft wlp-page">
        <div className="container">
          <div className="wlp-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Classifieds account &amp; listing management</h2>
            <p className="lead">The daily operational work. Chat speed and dispatch reliability are the two things that most often hold a Wallapop seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="wlp-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Wallapop.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section wlp-page">
        <div className="container">
          <div className="wlp-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because a used item is judged on its photos and condition notes before price is even considered.</p>
          </div>
          <div className="wlp-ops-grid">
            {catalogCards.map((c) => (
              <article className="wlp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wlp-closing">On the last few resale profiles we took on, most listings had no measurements and one photo. Fixing both is usually free conversion and fewer disputes.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft wlp-page">
        <div className="container">
          <div className="wlp-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Wallapop search &amp; organic visibility</h2>
            <p className="lead">Wallapop discovery mixes search, location, category browsing and freshness. Keywords alone address one of four, and distance quietly decides the rest.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="wlp-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  wlp-page">
        <div className="container">
          <div className="wlp-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Wallapop advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on Wallapop centre on listing visibility boosts and, for eligible businesses, professional seller options. Boosting a weak listing just pays to show it to more people who will not buy it.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="wlp-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft wlp-page">
        <div className="container">
          <div className="wlp-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the shopfront in resale. Eight asset types below, in the order they usually matter for second-hand goods.</p>
          </div>
          <div className="wlp-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="wlp-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="wlp-bullets-card">
            <div className="wlp-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="wlp-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section wlp-page wlp-navy">
        <div className="container">
          <div className="wlp-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Wallapop, condition honesty, price against sold listings and reply speed do much of the selling.</p>
          </div>
          <div className="wlp-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="wlp-journey-item">
                <h4 className="wlp-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right wlp-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wlp-conv-grid">
            {conversionCards.map((c) => (
              <article className="wlp-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list wlp-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="wlp-closing wlp-closing-navy">A seller who only discounts trains buyers to wait and lowball. Pricing right against sold listings is often worth more than deeper cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  wlp-page">
        <div className="container">
          <div className="wlp-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, dispute outcomes and account standing affect buyer trust and selling limits directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section wlp-page">
        <div className="container">
          <div className="wlp-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Spanish and Italian resale calendar concentrates around January clear-outs, spring home and bike season, back-to-school and pre-Christmas decluttering. Listing ahead of them decides a large share of the year.</p>
          </div>
          <div className="wlp-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="wlp-timeline-item">
                <h4 className="wlp-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right wlp-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wlp-ops-grid">
            {campaignCards.map((c) => (
              <article className="wlp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wlp-closing">Seasonal resale is won on listing preparation, not last-minute price cuts. Listing bikes after spring is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft wlp-page">
        <div className="container">
          <div className="wlp-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Wallapop growth process</h2>
            <p className="lead">Six steps. Account type, language and condition grading sit at the front, because nothing else can start until the profile is legitimate and listings are trustworthy.</p>
          </div>
          <div className="wlp-steps-grid">
            {steps.map((st) => (
              <article className="wlp-step-card" key={st.num}>
                <p className="wlp-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="wlp-closing">Boosting a thin listing harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section wlp-page">
        <div className="container">
          <div className="wlp-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Wallapop services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="wlp-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`wlp-compare-row${i % 2 === 1 ? " wlp-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft wlp-page">
        <div className="container">
          <div className="wlp-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Wallapop</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="wlp-why-grid">
            {whyUs.map((w) => (
              <article className="wlp-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section wlp-page">
        <div className="container">
          <div className="wlp-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Wallapop results &amp; case studies</h2>
            <p className="lead">Three resale sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="wlp-case-grid">
            {cases.map((c) => (
              <article className="wlp-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="wlp-case-sub">{c.sub}</p>
                <Image className="wlp-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="wlp-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="wlp-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="wlp-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="wlp-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="wlp-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="wlp-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="wlp-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row wlp-case-btns">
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
      <section className="section wlp-page">
        <div className="container">
          <div className="wlp-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Wallapop FAQs</h2>
            <p className="lead">Eight questions that come up in most Wallapop conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section wlp-page final-cta-blue wlp-cta">
        <div className="container">
          <h2>Find out what your stock could do on Wallapop</h2>
          <p className="lead">Book a Wallapop audit. We will review account eligibility, listing quality, pricing against sold items, photography, shipping and safety routines, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row wlp-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Wallapop audit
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
