import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Shafa.ua Seller Management | Ukraine Fashion Resale",
  description: "Shafa.ua seller management for Ukrainian fashion resale: Ukrainian listings in hryvnia, sizing and condition discipline, parcel and COD routines, and honest wartime limits.",
  alternates: { canonical: "https://dazzlecommerce.com/shafa-ua-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/shafa-ua-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Shafa.ua Seller Management | Ukraine Fashion Resale",
    description: "Shafa.ua seller management for Ukrainian fashion resale: Ukrainian listings in hryvnia, sizing and condition discipline, parcel and COD routines, and honest wartime limits.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shafa.ua Seller Management | Ukraine Fashion Resale",
    description: "Shafa.ua seller management for Ukrainian fashion resale: Ukrainian listings in hryvnia, sizing and condition discipline, parcel and COD routines, and honest wartime limits.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Shafa.ua?",
    "a": "Shafa.ua is a Ukrainian online wardrobe — a consumer-to-consumer and small-seller platform for new and pre-owned clothing, shoes and accessories, where individual sellers list items and buyers search by brand, size, category and condition. Think resale discipline, not a department store: every item is effectively one of one."
  },
  {
    "q": "How does the war affect selling on Shafa.ua?",
    "a": "In ways no dashboard captures, and we will not trivialise them. Ukraine is fighting a full-scale war: airspace is closed, strikes and power cuts disrupt work and logistics, air-raid alerts interrupt the day, some areas are occupied or unsafe to serve, and millions of people have been displaced. Sellers may be packing parcels between alerts. Plans must assume disruption, protect people first and never promise normal nationwide delivery or lead times."
  },
  {
    "q": "Who can realistically sell here?",
    "a": "Ukrainian-based individuals and small traders with stock in hand, a local payment route and access to parcel services where they operate safely. It is not a cross-border channel for foreign warehouses, and one-of-one resale labour sets a real ceiling. A brand wanting scalable Ukrainian fashion volume should look at proper retail or marketplace routes instead — we will say so."
  },
  {
    "q": "What language and currency should listings use?",
    "a": "Ukrainian, with prices in hryvnia. Brand, size, measurements, fabric, condition and flaws in the words Ukrainian buyers search. Russian-language shortcuts and machine-translated condition notes cost trust as well as search visibility."
  },
  {
    "q": "How do delivery and payment generally work?",
    "a": "Typically national parcel carriers and pickup points where they can safely operate, with cash or card on delivery still common alongside prepayment by local transfer. Cash on delivery means refusals and uncollected parcels are a real cost, and wartime routing can change lead times without notice. Confirm current platform, carrier and payment terms rather than assuming escrow or guaranteed protection."
  },
  {
    "q": "How do fees generally work?",
    "a": "Expect some mix of listing, promotion or visibility charges and any current platform service fees under Shafa.ua's live terms, which change and must be checked. The larger costs are usually photography and listing labour per unique item, parcel fees, COD refusals and returns. We model net per item including time, in hryvnia."
  },
  {
    "q": "What makes a resale listing sell?",
    "a": "Measurements, honestly. Label size alone is not enough across brands and eras: chest, waist, length, inseam, shoe insole, fabric, stretch, condition grade and every flaw photographed. Buyers who cannot try an item on are buying your accuracy."
  },
  {
    "q": "What scams and problems should sellers expect?",
    "a": "Fake payment and courier pages, forged transfer receipts, requests to move off-platform, counterfeit-brand disputes and COD parcels never collected. Never enter card details into a link a buyer sends, confirm funds in your own account, and do not list branded goods you cannot stand behind."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Ukraine",
    "label": "Domestic fashion resale"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Safety first",
    "label": "Wartime limits stated"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Ukrainian",
    "label": "Sizes, condition, chat"
  },
  {
    "icon": "fa-solid fa-shirt",
    "value": "One of one",
    "label": "Resale, not retail scale"
  }
];

const heroChecks = [
  "People before parcels: alerts, power cuts, closed airspace and unservable areas planned for, never trivialised",
  "Ukrainian listings in hryvnia with real measurements and flaws shown — buyers are purchasing your accuracy",
  "One-of-one economics: listing labour, parcel fees and COD refusals counted on every item"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Business as usual promised",
    "body": "A resale plan that ignores the war."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Nationwide delivery claimed",
    "body": "Parcels promised where carriers cannot safely go."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Retail scale expected",
    "body": "One-of-one labour treated as a catalogue feed."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Label size only",
    "body": "No measurements across brands and eras."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Flaws hidden",
    "body": "Stains and wear found when the parcel opens."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Counterfeits risked",
    "body": "Branded goods listed without confidence."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "COD refusals uncounted",
    "body": "Uncollected parcels quietly eating the margin."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Fake payment links clicked",
    "body": "Card details entered into a buyer's page."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Russian or machine copy",
    "body": "Condition notes Ukrainian buyers do not trust."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Dark, borrowed photos",
    "body": "Colour and fabric impossible to judge."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Season missed",
    "body": "Winter coats listed when winter ends."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Labour never counted",
    "body": "An hour of work for a modest hryvnia sale."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Shafa.ua Seller & Safety Review",
    "href": "/ecommerce-management/",
    "body": "Local position, current terms, carrier reality and a safety-first routine."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Ukrainian Resale Listings",
    "body": "Brand, measurements, fabric, condition and flaws, item by item."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Brand, Size & Search Discovery",
    "href": "/ecommerce-seo/",
    "body": "The Ukrainian terms and filters buyers actually use."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing & Promotion",
    "href": "/ecommerce-ppc/",
    "body": "Hryvnia pricing against comparable resale; promotion only where terms make sense."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Wardrobe Calendar",
    "body": "Coats, school, summer and occasion wear listed before the season."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Resale Photography",
    "href": "/ecommerce-creative-content/",
    "body": "Daylight, true colour, labels and flaws in close-up."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Chat, COD & Conversion",
    "href": "/conversion-rate-optimization/",
    "body": "Fast Ukrainian answers and fewer uncollected parcels."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Honesty",
    "href": "/ecommerce-marketing/",
    "body": "Net per item after labour — and a plain answer when resale is the wrong route."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Current platform, fee and carrier terms",
      "Comparable resale prices in hryvnia",
      "Which regions can be served safely"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Measurements, not just label size",
      "Fabric, stretch and fit notes",
      "Condition grade and every flaw",
      "Brand and authenticity position"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Listing Structure",
    "items": [
      "One item, one accurate listing",
      "Sold items removed the same day",
      "Seasonal stock listed in season",
      "No duplicate or phantom items"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through by brand and size",
      "COD refusals and returns reviewed",
      "Stale items repriced or withdrawn",
      "Disruption impact logged honestly"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Stock in hand, checked and measured",
    "Listings batched around power and alerts",
    "Parcel routine that keeps people safe"
  ],
  [
    "Ukrainian chats answered when possible",
    "COD orders confirmed before despatch",
    "Delays communicated early and kindly"
  ],
  [
    "Fees, parcels and labour reconciled",
    "Reporting on net per item",
    "Safety always ahead of service levels"
  ]
];

const organicLists: string[][] = [
  [
    "Brand, category and size in Ukrainian",
    "Measurements buyers filter and search",
    "Fabric and occasion terms"
  ],
  [
    "Condition stated, not softened",
    "Price against comparable resale",
    "Fresh listings as seasons turn"
  ],
  [
    "Competing wardrobes tracked",
    "Sold items removed from discovery",
    "No keyword stuffing or fake brands"
  ]
];

const paidLists: string[][] = [
  [
    "Promotion only under current platform terms",
    "Price and photos fixed before boosting",
    "In-season items promoted, not stale ones"
  ],
  [
    "Coat, school and summer peaks planned",
    "Measured, honest listings featured",
    "No promotion of items you cannot post"
  ],
  [
    "Labour and COD refusals in the model",
    "Budget in hryvnia, with a hard ceiling",
    "Measured on kept sales, never views"
  ]
];

const healthLists: string[][] = [
  [
    "No card details into links buyers send",
    "Fake courier and payment pages refused",
    "Counterfeit risk refused outright"
  ],
  [
    "Funds confirmed in your own account",
    "COD refusals tracked by category",
    "Parcel trips planned around safety"
  ],
  [
    "Ukrainian tax rules for traders checked",
    "Platform and carrier changes monitored",
    "Exception reporting, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/cs-lum-client.webp",
    "alt": "Pale dresses hanging in a row in front of large studio windows",
    "title": "Dresses & occasion"
  },
  {
    "img": "/images/cs-lum-evidence.webp",
    "alt": "Two hooded sweatshirts, green and cream, on a clothing rail",
    "title": "Knitwear & hoodies"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "A folded teal sweatshirt, cap, sunglasses and navy shoes on a coral background",
    "title": "Styled flat lays"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "A folded cream shirt laid out with a wallet, glasses, watch and suede shoe",
    "title": "Shirts & accessories"
  },
  {
    "img": "/images/aliexpress-tile-sizing.webp",
    "alt": "A blue and yellow tape measure extended across a white surface",
    "title": "Measurements"
  },
  {
    "img": "/images/ecommerce-app-development-browse-and-buy.webp",
    "alt": "A hand holding a phone showing a red top in a shopping app",
    "title": "Mobile shopping"
  },
  {
    "img": "/images/dub-channel-store.webp",
    "alt": "A seller carrying a cardboard box among clothing rails and parcels",
    "title": "Packing orders"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded neutral clothes packed inside an open cardboard box",
    "title": "Parcels & returns"
  }
];

const creativeLists: string[][] = [
  [
    "Front, back, label and fabric close-up",
    "Every flaw photographed in daylight",
    "Tape measure in frame where it helps",
    "True colour, no beauty filters"
  ],
  [
    "Worn or hung so drape is visible",
    "Shoe soles and insole length shown",
    "Clean, plain background",
    "No borrowed brand photography"
  ]
];

const journeyLabels = [
  "Brand & size search",
  "Check measurements",
  "Parcel or COD",
  "Kept & worn"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable resale",
      "In season, listed early",
      "Hryvnia price with parcel cost in mind"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Measurements before adjectives",
      "Flaws shown, not confessed later",
      "Fabric and fit in Ukrainian"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Authenticity you can stand behind",
      "Honest despatch times in wartime",
      "No off-platform payment games"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "COD confirmed before posting",
      "Delays explained early",
      "Item exactly as described"
    ]
  }
];

const campaignTimeline = [
  "Safety & stock",
  "Measure & photograph",
  "List in season",
  "Season peak",
  "Offers & clearance",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Wardrobe Calendar",
    "items": [
      "Winter coats, school, summer, occasion wear",
      "Stock measured before the season",
      "Contingency for power and parcel disruption"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Hryvnia floors per brand and condition",
      "Offer rules agreed in advance",
      "Parcel and refusal costs included"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Local Traffic",
    "items": [
      "Searched brands and sizes leading",
      "Honest listings over loud ones",
      "No fake brands or bait prices"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net after labour, parcels and refusals",
      "Sell-through by brand and size",
      "Learnings fed into the next intake"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Safety & Seller Audit",
    "body": "Local position, terms, carriers and ceiling first. People before parcels, always."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Brand, size and seasonal demand, with one-of-one labour in the model."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A Ukrainian wardrobe calendar with disruption contingency built in."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Measuring, photography and condition standards fixed before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal listing at honest resale scale."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Refusals, fraud and net monitored weekly; scale only what people can safely do."
  }
];

const fitRows = [
  {
    "goal": "Sell a wardrobe properly",
    "fit": "Measured, photographed and priced in hryvnia."
  },
  {
    "goal": "Build a small resale trade",
    "fit": "Intake, grading and listing routines that hold up."
  },
  {
    "goal": "Reduce COD refusals",
    "fit": "Confirmation before despatch and honest condition."
  },
  {
    "goal": "Sell branded items safely",
    "fit": "Authenticity checked, labels photographed."
  },
  {
    "goal": "Clear seasonal stock",
    "fit": "Coats and occasion wear listed in season."
  },
  {
    "goal": "Stop fraud losses",
    "fit": "Fake payment pages refused by routine."
  },
  {
    "goal": "Keep going through disruption",
    "fit": "Routines built around alerts and power cuts."
  },
  {
    "goal": "Hear an honest no",
    "fit": "When you need retail scale, we point you elsewhere."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Safety Before Sales",
    "body": "No parcel is worth a trip into danger."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "War Stated Plainly",
    "body": "Coverage, power and lead-time limits in the plan."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Measurements, Always",
    "body": "Accuracy is the product in resale."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Ukrainian, Properly",
    "body": "Listings and chat in Ukrainian."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Seasons listed before they arrive."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net per item after labour drives decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Hryvnia proceeds after fees, parcels and hours."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Honest Channel Advice",
    "body": "Shafa.ua for resale — Rozetka or Prom.ua for retail scale."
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
    "name": "Small Kyiv resale seller",
    "sub": "Shafa.ua — branded clothing",
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Patterned garments on rails in a boutique with a staircase",
    "gallery": "Measurements as standard",
    "challenge": "Returns and chat dominated by sizing questions.",
    "services": "Measuring template and condition grades.",
    "strategy": "Tape measure in photos; flaws in close-up.",
    "result": "Fewer sizing disputes.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Clearer",
        "label": "Fit"
      },
      {
        "value": "Faster",
        "label": "Chat"
      }
    ]
  },
  {
    "name": "Family wardrobe trader",
    "sub": "Shafa.ua — seasonal clothing",
    "img": "/images/can-channel-store.webp",
    "alt": "A smiling seller with a fragile-labelled box among clothing rails",
    "gallery": "Seasons, listed early",
    "challenge": "Winter stock listed after the cold arrived.",
    "services": "Seasonal intake and batching around power cuts.",
    "strategy": "Coats measured in autumn; COD confirmed first.",
    "result": "Steadier sell-through.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Sell-through"
      },
      {
        "value": "Fewer",
        "label": "Refusals"
      },
      {
        "value": "Calmer",
        "label": "Weeks"
      }
    ]
  },
  {
    "name": "Shoes and accessories seller",
    "sub": "Shafa.ua — shoes & accessories",
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "Grey slip-on shoes, a black T-shirt, sunglasses, wallet and watch on a dark surface",
    "gallery": "Insole length, every time",
    "challenge": "Label sizes varying wildly by brand.",
    "services": "Insole and sole photography standard.",
    "strategy": "Authenticity checked before listing.",
    "result": "Better-matched buyers.",
    "metrics": [
      {
        "value": "Better",
        "label": "Fit"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Cleaner",
        "label": "Intake"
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
    <div className="shf-card-head">
      <span className="shf-tile shf-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="shf-list-card">
      <div className="shf-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ShafaUaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero shf-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Shafa.ua Seller Management</Pill>
              <h1>Shafa.ua Seller Management for Ukrainian Fashion Resale — People Before Parcels</h1>
              <p className="lead">Shafa.ua is Ukraine's online wardrobe: new and pre-owned clothing, shoes and accessories listed by individuals and small sellers, searched by brand and size, priced in hryvnia and posted parcel by parcel. It operates in a country at war — closed airspace, strikes, power cuts, air-raid alerts, displaced families and areas no carrier can safely serve — and we will not pretend otherwise for the sake of a sales page. Within that reality, resale rewards accuracy: measurements instead of label sizes, flaws photographed, authenticity checked, cash-on-delivery refusals counted and despatch promises a person can safely keep. That is the work we manage.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row shf-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Shafa.ua seller audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="shf-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="A clothing store interior with colourful garment rails and a metal staircase"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="shf-hero-stats">
                {heroStats.map((s) => (
                  <div className="shf-hero-stat" key={s.label}>
                    <span className="shf-hero-stat-icon">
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
      <section className="section shf-page">
        <div className="container">
          <div className="shf-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Shafa.ua seller challenges we solve</h2>
            <p className="lead">The first challenge is safety, the second is one-of-one labour, and only the third is visibility. Hidden flaws, missing measurements and uncollected COD parcels do the rest.</p>
          </div>
          <div className="shf-prob-grid">
            {problems.map((pr) => (
              <article className="shf-prob-card" key={pr.title}>
                <span className="shf-tile shf-tile-orange shf-tile-lg">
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
      <section className="section section-soft shf-page">
        <div className="container">
          <div className="shf-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Shafa.ua services</h2>
            <p className="lead">Eight services in a defensible order: safety and seller review, Ukrainian measured listings, then hryvnia pricing, seasons and fraud discipline.</p>
          </div>
          <div className="shf-services-grid">
            {services.map((sv) => (
              <article className="shf-service-card" key={sv.num}>
                <p className="shf-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="shf-closing">Comparing options? See <Link href="/vinted-seller-management/">Vinted</Link>, <Link href="/olx-seller-management/">OLX</Link>, <Link href="/rozetka-seller-management/">Rozetka</Link> and <Link href="/prom-ua-seller-management/">Prom.ua</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link> (76 storefronts, 371 consumer marketplaces and 37 B2B platforms).</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft shf-page">
        <div className="container">
          <div className="shf-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Ukrainian resale operations, safely run</h2>
            <p className="lead">Daily operations built around real life in Ukraine — stock measured in batches, parcel trips planned safely, delays explained early, and no service level put ahead of a person.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="shf-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a safety gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section shf-page">
        <div className="container">
          <div className="shf-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Measurement, condition &amp; authenticity optimization</h2>
            <p className="lead">Measurements, fabric, condition and authenticity are the listing. A buyer who cannot try an item on is trusting your tape measure; a vague listing becomes a refused parcel.</p>
          </div>
          <div className="shf-ops-grid">
            {catalogCards.map((c) => (
              <article className="shf-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="shf-closing">On many wardrobes we review, the measuring standard lives in one person's head. Writing it down is kinder and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft shf-page">
        <div className="container">
          <div className="shf-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Shafa.ua brand and size discovery</h2>
            <p className="lead">Discovery is brand, size, category and condition, in Ukrainian. Complete measurements and honest grades beat volume every time.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="shf-closing">Resale search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  shf-page">
        <div className="container">
          <div className="shf-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Shafa.ua pricing, fees &amp; promotion</h2>
            <p className="lead">Promotion matters less than a hryvnia price set against comparable resale, with parcel fees and COD refusals already in the maths. Platform fees are checked on live terms, never quoted from memory.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="shf-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, honest hryvnia resale economics are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft shf-page">
        <div className="container">
          <div className="shf-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Resale photography &amp; creative</h2>
            <p className="lead">Photographs are the fitting room. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="shf-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="shf-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="shf-bullets-card">
            <div className="shf-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="shf-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section shf-page shf-navy">
        <div className="container">
          <div className="shf-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from size search to a kept parcel</h2>
            <p className="lead">Conversion is being the seller whose measurements are right, flaws are shown, brands are genuine and despatch promise can be kept safely this week.</p>
          </div>
          <div className="shf-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="shf-journey-item">
                <h4 className="shf-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right shf-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="shf-conv-grid">
            {conversionCards.map((c) => (
              <article className="shf-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list shf-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="shf-closing shf-closing-navy">In wartime resale, accuracy and a kept promise are the conversion strategy.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  shf-page">
        <div className="container">
          <div className="shf-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Safety, fraud &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Safety, fake payment pages, counterfeit risk and COD refusals matter far more than listing views.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section shf-page">
        <div className="container">
          <div className="shf-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Coats, school &amp; summer seasons</h2>
            <p className="lead">The calendar runs on winter coats, school, summer and occasion wear — measured and listed before the season, with contingency for disruption.</p>
          </div>
          <div className="shf-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="shf-timeline-item">
                <h4 className="shf-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right shf-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="shf-ops-grid">
            {campaignCards.map((c) => (
              <article className="shf-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="shf-closing">Seasons are won on coats measured in autumn, not on hurried listings in the first cold week.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft shf-page">
        <div className="container">
          <div className="shf-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Shafa.ua process</h2>
            <p className="lead">Six steps, with safety and the resale ceiling deliberately first. Promising retail scale from one-of-one labour is not a service.</p>
          </div>
          <div className="shf-steps-grid">
            {steps.map((st) => (
              <article className="shf-step-card" key={st.num}>
                <p className="shf-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="shf-closing">If safety or scale says no, there is no step two. That clarity is part of the work.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section shf-page">
        <div className="container">
          <div className="shf-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Shafa.ua services by business goal</h2>
            <p className="lead">Start from the outcome — including, for brands, the honest outcome that a wardrobe platform is not their Ukrainian channel.</p>
          </div>
          <div className="shf-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`shf-compare-row${i % 2 === 1 ? " shf-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft shf-page">
        <div className="container">
          <div className="shf-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Shafa.ua</h2>
            <p className="lead">Eight reasons you can check. Ask us what we would refuse to promise in Ukraine, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="shf-why-grid">
            {whyUs.map((w) => (
              <article className="shf-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section shf-page">
        <div className="container">
          <div className="shf-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Shafa.ua results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for Ukrainian resale sellers — directional outcomes only, never guaranteed sales, coverage or lead times. Full write-ups on the case studies page.</p>
          </div>
          <div className="shf-case-grid">
            {cases.map((c) => (
              <article className="shf-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="shf-case-sub">{c.sub}</p>
                <Image className="shf-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="shf-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="shf-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="shf-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="shf-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="shf-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="shf-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="shf-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row shf-case-btns">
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
      <section className="section shf-page">
        <div className="container">
          <div className="shf-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Shafa.ua FAQs</h2>
            <p className="lead">Eight questions that come up in most Shafa.ua conversations, the war first. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section shf-page final-cta-blue shf-cta">
        <div className="container">
          <h2>Resale done accurately, people first</h2>
          <p className="lead">Book a Shafa.ua seller audit. We will review your local position and safety routine, current terms and carriers, measurements and condition standards, COD refusals, fraud exposure and net per item in hryvnia — and if you need retail scale instead, we will tell you plainly.</p>
          <div className="btn-row shf-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Shafa.ua seller audit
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
