import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "BrandAlley Seller Management | UK Designer Flash Sales",
  description: "BrandAlley flash sale management: curated designer events, committed stock, reference pricing, delivery windows and post-sale recovery.",
  alternates: { canonical: "https://dazzlecommerce.com/brandalley-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_GB",
    url: "https://dazzlecommerce.com/brandalley-seller-management/",
    siteName: "Dazzle Commerce",
    title: "BrandAlley Seller Management | UK Designer Flash Sales",
    description: "BrandAlley flash sale management: curated designer events, committed stock, reference pricing, delivery windows and post-sale recovery.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BrandAlley Seller Management | UK Designer Flash Sales",
    description: "BrandAlley flash sale management: curated designer events, committed stock, reference pricing, delivery windows and post-sale recovery.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do I sell on BrandAlley?",
    "a": "You pitch a sale, not a shop. A buyer reviews the label, the proposed assortment, depths and reductions, then agrees an event slot and terms if it fits the calendar. Stock and content are prepared to a deadline, the sale runs for a limited window to BrandAlley's audience, and orders are fulfilled to the agreed model. We build the pitch and run the countdown; the slot is BrandAlley's to give."
  },
  {
    "q": "What are the BrandAlley seller fees?",
    "a": "There is no public tariff we could honestly quote. Flash-sale economics are negotiated per supplier and may be structured as commission, margin or wholesale-style terms, with freight, handling and returns allocated in the agreement. We model the event from the written deal — including unsold units — before you commit a single carton."
  },
  {
    "q": "What are the BrandAlley eligibility and requirements for brands?",
    "a": "A label shoppers already recognise, genuine stock you have rights to sell, enough depth in hero lines to survive an email send, reductions worth opening for, compliant UK labelling and the ability to hit content, stock and delivery deadlines. Exact requirements shift by category and season, so we verify them with the buyer before planning."
  },
  {
    "q": "How long does a BrandAlley sale run?",
    "a": "Events are deliberately short and dated, which is the point: urgency does the marketing. Duration and any extension or repeat are agreed with BrandAlley, so assortment depth should be planned for the window you actually have, not hoped for."
  },
  {
    "q": "Why can BrandAlley delivery take longer than normal eCommerce?",
    "a": "Flash-sale models often consolidate or call off stock once orders are known, rather than holding everything ready to ship. Shoppers accept a wait they were told about; they do not forgive a silent one. We set the window honestly and then police it."
  },
  {
    "q": "How are BrandAlley reference prices and discounts policed?",
    "a": "RRPs and was-prices need a documented, non-misleading basis under UK consumer law, and season or condition should never be disguised. We keep evidence per line and would rather show a smaller true saving than a spectacular invented one."
  },
  {
    "q": "What happens to unsold BrandAlley stock?",
    "a": "Whatever the agreement says — return, a later event, another off-price route or a negotiated exit. The mistake is leaving it undecided until cartons are in the wrong warehouse. We agree the residual route before the sale opens."
  },
  {
    "q": "Will a BrandAlley event damage our full-price business?",
    "a": "It can if current lines appear cheaply and often. Dated events, past-season rules, depth limits and spacing from your own launches are precisely how designer labels use flash sales without teaching customers to wait."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-bolt",
    "value": "Dated events",
    "label": "A window, not a listing"
  },
  {
    "icon": "fa-solid fa-file-signature",
    "value": "Buyer-led",
    "label": "Slots are curated"
  },
  {
    "icon": "fa-solid fa-tags",
    "value": "True RRPs",
    "label": "Savings with evidence"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Equity first",
    "label": "Depth and frequency capped"
  }
];

const heroChecks = [
  "Curated designer and premium labels, sold in short bursts to shoppers who wait for the email — not an open marketplace anyone can join",
  "Units locked for the event, so the hero line is not quietly sold elsewhere the week before",
  "Delivery windows, returns and unsold cartons settled in writing before the countdown starts"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Pitching a catalogue, not a sale",
    "body": "Four hundred shallow SKUs sent to a buyer who needs a dozen heroes with depth."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Stock promised twice",
    "body": "Cartons committed to the event while wholesale is still offering them around."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "This season, half price",
    "body": "Current collection in a public flash sale, and full-price stockists on the phone."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "RRPs nobody can evidence",
    "body": "Recommended prices remembered rather than documented."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "A wait nobody mentioned",
    "body": "Consolidated fulfilment sold in language that implies next-day delivery."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Sold out by breakfast",
    "body": "A headline label with nine units behind the banner."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Content at the deadline",
    "body": "Imagery and size data assembled the night before the slot."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns argued afterwards",
    "body": "Carriage, grading and ownership of returned units left vague."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Clashing with your own launch",
    "body": "The flash event landing in the same week as new-season full price."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Discount set in the room",
    "body": "Reduction agreed before freight, terms and returns were costed."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Orphaned residue",
    "body": "Unsold cartons with no return, repeat or exit route."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No post-mortem",
    "body": "Gross sales celebrated; recovery per unit and brand cost never counted."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "BrandAlley Event Management",
    "body": "Buyer pitch, slot planning and the full countdown from assortment sign-off to post-sale reckoning.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Assortment & Content Preparation",
    "body": "Hero lines, depths, imagery and product data delivered to the event deadline, not after it."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "BrandAlley Discovery & Merchandising",
    "body": "How members browse a live sale — label, size and price filters inside a closing window.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Event Visibility",
    "body": "Email, homepage and featured positioning where available, argued for with depth and price.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Sale Calendar",
    "body": "Gifting, January and brand-specific windows chosen around your launches, not on top of them."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Designer Photography & Creative",
    "body": "Editorial-standard imagery that keeps a premium label looking premium at a reduced price.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Basket & Urgency Optimization",
    "body": "Sets, complete-the-look logic and clear closing times that turn browsing into orders.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Post-Sale Analytics & Next Route",
    "body": "Recovery per unit, residue plan and sequencing into your outlet or wholesale clearance.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Event Research",
    "items": [
      "What comparable labels achieved in recent UK flash and private sales",
      "Price points members expect by category, and where depth ran out",
      "Compliance mapping: UK VAT, consumer contracts, labelling, brand rights and RRP evidence"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Sale Copy",
    "items": [
      "Label, style and material up front; members skim fast",
      "Season, sizing and condition stated without disguise",
      "Closing date and realistic delivery window impossible to miss",
      "Copy in the label's voice, not a distributor's spreadsheet"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Assortment Shape",
    "items": [
      "Heroes with depth, supporting lines, and nothing tokenistic",
      "Sizes and colours grouped as filters present them",
      "Sets and gifting bundles where the calendar suits",
      "A reserve plan if a hero sells through early"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Between Events",
    "items": [
      "Sell-through by line, size and price point reviewed",
      "Return reasons fixed before any repeat slot",
      "Imagery upgraded on lines that drew clicks but not orders",
      "Depth lessons carried into the next pitch"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Buyer liaison, slot dates and sign-off deadlines",
    "Stock lock-up and carton-level commitment checks",
    "Content delivery and pre-launch proofing"
  ],
  [
    "Order and call-off coordination to the agreed model",
    "Delivery-window monitoring and shopper updates",
    "Returns route operated as contracted, not improvised"
  ],
  [
    "Live-sale checks on depth, pricing and broken sizes",
    "Recovery reporting once returns settle",
    "Residue moved to its agreed next route"
  ]
];

const organicLists: string[][] = [
  [
    "Label and category terms members use inside a live event",
    "Titles that survive being skimmed on a phone",
    "Complete size, colour and material attributes for filters"
  ],
  [
    "Placement within the sale, not just presence in it",
    "First images with editorial pull in a crowded grid",
    "Depth behind the banner, so clicks are not wasted"
  ],
  [
    "Price judged against rival flash sales and outlets",
    "Gifting and seasonal angles prepared per window",
    "Repeat-slot timing watched so familiarity does not breed waiting"
  ]
];

const paidLists: string[][] = [
  [
    "Featured and email positioning negotiated where offered",
    "Hero lines chosen for the banner, not leftovers",
    "Sets that lift basket size without deeper cuts"
  ],
  [
    "Windows picked around gifting, January and payday",
    "Creative ready before the slot, in every required format",
    "No spend propping up lines with no depth"
  ],
  [
    "Reduction costed after terms, freight and returns",
    "Budget weighed against your own outlet and wholesale options",
    "Success measured in recovery and residue, not applause"
  ]
];

const healthLists: string[][] = [
  [
    "Deadline compliance: content, stock and paperwork",
    "Live depth and broken-size monitoring during the window",
    "Dispatch against the promised delivery window"
  ],
  [
    "Returns volume and reasons by line",
    "Unsold units tracked to their agreed exit",
    "Full-price price conflicts checked before and after"
  ],
  [
    "RRP evidence, labelling and consumer-law files current",
    "Buyer feedback logged for the next pitch",
    "A short exception list, not a dashboard dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/uk-market.webp",
    "alt": "Aerial view of the Thames, bridges and the London skyline",
    "title": "A UK sale audience"
  },
  {
    "img": "/images/fur-hero.webp",
    "alt": "Grey sofa and bookshelves in a calm, light-filled living room",
    "title": "Homeware events"
  },
  {
    "img": "/images/bty-insight-seo.webp",
    "alt": "Beauty bottles and tubes on two glass side tables",
    "title": "Beauty sale sets"
  },
  {
    "img": "/images/jwl-insight-seo.webp",
    "alt": "Rings displayed on linen cones in soft light",
    "title": "Jewellery and accessories"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A hand holding a phone showing a grid of clothing",
    "title": "Sale shopping on mobile"
  },
  {
    "img": "/images/uk-insight-strategy.webp",
    "alt": "Four colleagues reviewing charts and a laptop at a table",
    "title": "Terms and numbers first"
  },
  {
    "img": "/images/lon-channel-market.webp",
    "alt": "Stacked cartons and shelving in a stock warehouse",
    "title": "Stock committed to the event"
  },
  {
    "img": "/images/uk-exp-inbound.webp",
    "alt": "A container ship loaded with colourful containers at port",
    "title": "Supply and lead times"
  }
];

const creativeLists: string[][] = [
  [
    "Editorial hero imagery worthy of the label on the banner",
    "Fabric, finish and hardware close-ups for premium goods",
    "Scale and dimensions for homeware and accessories",
    "Gift-ready set photography where the season calls for it"
  ],
  [
    "Consistent colour across the whole event",
    "Sale creative that states the saving accurately",
    "Brand guidelines respected even at clearance depth",
    "Short clips where movement or drape justifies the price"
  ]
];

const journeyLabels = [
  "Sale email lands",
  "Label recognised",
  "Size still there",
  "Orders before close"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Assortment",
    "items": [
      "Few heroes, real depth, no token units",
      "Reductions worth opening an email for",
      "Sets where single items look thin"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Premium imagery, not clearance-bin snapshots",
      "Season and sizing clear at a glance",
      "Closing time and delivery wait stated plainly"
    ]
  },
  {
    "title": "Confidence",
    "items": [
      "Genuine labels with evidenced RRPs",
      "Returns terms shoppers can actually find",
      "Windows kept, or shoppers told early"
    ]
  },
  {
    "title": "Scarcity, Honestly",
    "items": [
      "Real deadlines, real depths",
      "No invented was-prices or fake countdowns",
      "Spacing so the next event still feels like one"
    ]
  }
];

const campaignTimeline = [
  "Pitch",
  "Slot & terms",
  "Stock locked",
  "Sale live",
  "Fulfilment",
  "Post-mortem"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Choosing the Window",
    "items": [
      "Gifting, January clearance and brand moments weighed against your launches",
      "Stock depth matched to the audience the slot brings",
      "Warehouse and carrier capacity checked for the call-off"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price Architecture",
    "items": [
      "Hero reductions, supporting lines and a floor you will not cross",
      "Sets instead of ever-deeper percentages",
      "Full-price conflicts cleared before launch"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "During the Sale",
    "items": [
      "Depth and broken sizes watched while it runs",
      "Featured lines swapped if a hero sells through",
      "Shopper questions answered inside the window"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "The Reckoning",
    "items": [
      "Recovery per unit after terms, freight and returns",
      "Residue and where it goes next",
      "Whether a repeat slot helps or cheapens the label"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Label & Stock Review",
    "body": "Recognition, depth, season and rights assessed honestly. Some ranges should not flash-sale at all, and we will say so."
  },
  {
    "num": "02",
    "title": "Event Economics",
    "body": "Proposed reductions modelled against likely terms, freight, returns and residue."
  },
  {
    "num": "03",
    "title": "Pitch & Slot",
    "body": "Assortment presented to the BrandAlley buyer, dates and written terms agreed."
  },
  {
    "num": "04",
    "title": "Lock & Prepare",
    "body": "Units ring-fenced, content and RRP evidence delivered to deadline."
  },
  {
    "num": "05",
    "title": "Run the Window",
    "body": "Live monitoring of depth, pricing and shopper questions until close."
  },
  {
    "num": "06",
    "title": "Settle & Decide",
    "body": "Fulfilment, returns and residue closed out, then a clear view on repeating."
  }
];

const fitRows = [
  {
    "goal": "Win a sale slot",
    "fit": "A buyer-ready pitch: heroes, depths, reductions and evidence, not a stock dump."
  },
  {
    "goal": "Clear a season in one burst",
    "fit": "Dated event planning with locked units and a residue route."
  },
  {
    "goal": "Protect stockists and full price",
    "fit": "Season rules, spacing and depth caps agreed before the pitch."
  },
  {
    "goal": "Fix a weak previous event",
    "fit": "Post-mortem on depth, price and imagery, then a sharper assortment."
  },
  {
    "goal": "Sell gifting sets",
    "fit": "Bundles and presentation built for the Christmas and occasion windows."
  },
  {
    "goal": "Avoid delivery complaints",
    "fit": "Honest windows, call-off planning and proactive updates."
  },
  {
    "goal": "Decide if flash suits you",
    "fit": "Economics modelled from written terms before cartons move."
  },
  {
    "goal": "Sequence other routes",
    "fit": "BrandAlley timed against your outlet, off-price partners and wholesale."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Members, Not Traffic",
    "body": "These shoppers arrive for a label and a deadline. Assortments are shaped for that moment."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Slots are earned. If the label or depth will not carry an event, you hear it from us first."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Deadline Discipline",
    "body": "Content, cartons and paperwork ready before the slot, because the window will not wait."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Windows Kept",
    "body": "Delivery promises monitored through consolidation, not forgotten at close."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Judgement",
    "body": "Events spaced around launches and stockists, never dropped on top of them."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Evidence Over Theatre",
    "body": "True RRPs and real depths; urgency needs no invention."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Full Reckoning",
    "body": "Recovery after terms, freight, returns and residue — the whole bill."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Routes Sequenced",
    "body": "Flash, outlet and wholesale timed so they stop competing with each other."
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
    "name": "Designer homeware supplier",
    "sub": "BrandAlley — homeware sale",
    "img": "/images/fur-insight-retention.webp",
    "alt": "Orange sofa in a living room with tropical wall panels",
    "gallery": "Fewer lines, real depth",
    "challenge": "A broad, shallow range with no heroes and a delivery promise nobody had tested.",
    "services": "Assortment, terms and content.",
    "strategy": "A dozen deep lines, locked cartons and an honest wait stated up front.",
    "result": "An event that sold through without a complaints hangover.",
    "metrics": [
      {
        "value": "Cleaner",
        "label": "Sell-through"
      },
      {
        "value": "Fewer",
        "label": "Complaints"
      },
      {
        "value": "Clearer",
        "label": "Residue"
      }
    ]
  },
  {
    "name": "Beauty brand",
    "sub": "BrandAlley — beauty event",
    "img": "/images/bty-acquisition.webp",
    "alt": "Hands holding an open powder compact with a mirror",
    "gallery": "Sets over deeper cuts",
    "challenge": "Single items discounted hard, with terms and returns counted afterwards.",
    "services": "Pricing, gifting sets and timing.",
    "strategy": "Sets with a price floor, spaced well clear of the full-price launch.",
    "result": "Better recovery with far less brand bruising.",
    "metrics": [
      {
        "value": "Better",
        "label": "Recovery"
      },
      {
        "value": "Larger",
        "label": "Baskets"
      },
      {
        "value": "Steadier",
        "label": "Equity"
      }
    ]
  },
  {
    "name": "Accessories label",
    "sub": "BrandAlley — accessories",
    "img": "/images/jwl-acquisition-2.webp",
    "alt": "A large gemstone ring on a dark display cone",
    "gallery": "Guardrails that held",
    "challenge": "Current lines reduced publicly whenever stock felt heavy, angering stockists.",
    "services": "Clearance policy and event planning.",
    "strategy": "Past-season rules, dated windows and an agreed exit for residue.",
    "result": "Predictable bursts the wholesale business could live with.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Guardrails"
      },
      {
        "value": "Fewer",
        "label": "Conflicts"
      },
      {
        "value": "Dated",
        "label": "Exits"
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
    <div className="bra-card-head">
      <span className="bra-tile bra-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="bra-list-card">
      <div className="bra-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BrandAlleySellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bra-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">BrandAlley Seller Management</Pill>
              <h1>BrandAlley Flash Sales, Planned Like an Event — Not a Clearance Panic</h1>
              <p className="lead">BrandAlley is a UK flash-sale destination: curated designer and premium brands offered for a few days at a sharp reduction, to shoppers who expect a closing date and will accept a delivery wait if you are straight about it. Nothing here is always-on listing. A buyer grants the slot, units are committed and locked, reference prices must be evidenced, and the whole result is decided in one short window. We plan that window like a launch — pitch, depths, price architecture, fulfilment and the residue afterwards.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bra-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a BrandAlley audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bra-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/uk-land-brand.webp"
                  alt="An ornate London boutique storefront with lit display windows"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bra-hero-stats">
                {heroStats.map((s) => (
                  <div className="bra-hero-stat" key={s.label}>
                    <span className="bra-hero-stat-icon">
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
      <section className="section bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>How BrandAlley events go wrong</h2>
            <p className="lead">Events rarely fail for lack of discount. They fail on shallow heroes, double-promised cartons or terms nobody costed.</p>
          </div>
          <div className="bra-prob-grid">
            {problems.map((pr) => (
              <article className="bra-prob-card" key={pr.title}>
                <span className="bra-tile bra-tile-orange bra-tile-lg">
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
      <section className="section section-soft bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our BrandAlley services</h2>
            <p className="lead">Eight services from buyer pitch to post-mortem. Curation means the assortment argument comes before everything else.</p>
          </div>
          <div className="bra-services-grid">
            {services.map((sv) => (
              <article className="bra-service-card" key={sv.num}>
                <p className="bra-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="bra-closing">Weighing flash against an always-on outlet? See <Link href="/platforms/">all platforms we support</Link> for the alternatives.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Managing the countdown, slot to settlement</h2>
            <p className="lead">Slot dates, stock lock-up, call-offs and delivery windows — the choreography behind a sale that looks effortless.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="bra-closing">Event choreography drawn from our <Link href="/ecommerce-management/">eCommerce management</Link> practice, compressed into a window.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Assortment, content &amp; RRP evidence</h2>
            <p className="lead">Content is delivered to a deadline and judged beside other designer labels, so there is no fixing it mid-event.</p>
          </div>
          <div className="bra-ops-grid">
            {catalogCards.map((c) => (
              <article className="bra-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bra-closing">Most rejected pitches we see are stock lists. Buyers approve sales: heroes, depth and a reason to email.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Being chosen inside a closing sale</h2>
            <p className="lead">Members browse a live sale quickly, by label, size and price. Depth behind the banner matters as much as keywords.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="bra-closing">In-sale discovery differs from web search; our <Link href="/ecommerce-seo/">eCommerce SEO page</Link> covers the latter.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Visibility when the email lands</h2>
            <p className="lead">Email and homepage positioning are argued for with price and depth, not simply bought. Timing beats volume.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="bra-closing">Paid support beyond the event sits on our <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Premium creative at a reduced price</h2>
            <p className="lead">Reduced should never look cheap. Eight asset types that keep a premium label premium.</p>
          </div>
          <div className="bra-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="bra-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="bra-bullets-card">
            <div className="bra-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="bra-closing">See the process on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section bra-page bra-navy">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Urgency that does not cheapen the label</h2>
            <p className="lead">The countdown does the urgency; your job is depth, clarity and a saving that is actually true.</p>
          </div>
          <div className="bra-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bra-journey-item">
                <h4 className="bra-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bra-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bra-conv-grid">
            {conversionCards.map((c) => (
              <article className="bra-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bra-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bra-closing bra-closing-navy">Real deadlines and evidenced RRPs convert perfectly well. Invented urgency only buys complaints.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Deadlines, delivery &amp; event health</h2>
            <p className="lead">Missed deadlines and silent delivery delays are what buyers remember. Both are monitored, not hoped about.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Windows, gifting and the post-mortem</h2>
            <p className="lead">Gifting, January and brand moments, chosen around your own launches and stockists rather than against them.</p>
          </div>
          <div className="bra-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="bra-timeline-item">
                <h4 className="bra-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bra-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bra-ops-grid">
            {campaignCards.map((c) => (
              <article className="bra-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bra-closing">A flash sale is won when the slot is booked and the cartons locked — the live days merely reveal it.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>From pitch to post-sale reckoning</h2>
            <p className="lead">Six steps, because a flash sale is a project with a date — not a listing you can tidy up later.</p>
          </div>
          <div className="bra-steps-grid">
            {steps.map((st) => (
              <article className="bra-step-card" key={st.num}>
                <p className="bra-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="bra-closing">Deeper discounts cannot rescue shallow depth. Assortment first, reduction second.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>BrandAlley help by business goal</h2>
            <p className="lead">Tell us the season you need cleared and what must be protected. Usually two of these do the job.</p>
          </div>
          <div className="bra-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`bra-compare-row${i % 2 === 1 ? " bra-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why labels trust us with a sale</h2>
            <p className="lead">Eight reasons, each checkable in a first conversation before any cartons move.</p>
          </div>
          <div className="bra-why-grid">
            {whyUs.map((w) => (
              <article className="bra-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>BrandAlley engagement patterns</h2>
            <p className="lead">Three illustrative patterns from designer homeware, beauty and accessories events — directional outcomes, not guaranteed repeats.</p>
          </div>
          <div className="bra-case-grid">
            {cases.map((c) => (
              <article className="bra-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="bra-case-sub">{c.sub}</p>
                <Image className="bra-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="bra-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="bra-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bra-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bra-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bra-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bra-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bra-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bra-case-btns">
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
      <section className="section bra-page">
        <div className="container">
          <div className="bra-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>BrandAlley FAQs</h2>
            <p className="lead">How to sell on BrandAlley, what the terms look like and who qualifies. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section bra-page final-cta-blue bra-cta">
        <div className="container">
          <h2>Should your label run a BrandAlley event?</h2>
          <p className="lead">Book a BrandAlley audit: we will test label fit, depth and reductions, model the event from realistic terms, and tell you plainly whether a slot is worth chasing.</p>
          <div className="btn-row bra-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a BrandAlley audit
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
