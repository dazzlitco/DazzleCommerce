import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Veepee Seller Management Agency | Flash Sales France & Europe",
  description: "Veepee seller management for brands: curated flash-sale campaigns, reference pricing law, stock commitment, French copy, fulfilment and returns across Europe.",
  alternates: { canonical: "https://dazzlecommerce.com/veepee-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/veepee-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Veepee Seller Management Agency | Flash Sales France & Europe",
    description: "Veepee seller management for brands: curated flash-sale campaigns, reference pricing law, stock commitment, French copy, fulfilment and returns across Europe.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Veepee Seller Management Agency | Flash Sales France & Europe",
    description: "Veepee seller management for brands: curated flash-sale campaigns, reference pricing law, stock commitment, French copy, fulfilment and returns across Europe.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can any brand sell on Veepee?",
    "a": "No. It is curated: brand recognition, stock depth, discount credibility and operational reliability all count, and models vary between campaign sales and other formats. We prepare the case; acceptance and slots are Veepee's decision."
  },
  {
    "q": "What is the reference-price trap?",
    "a": "EU rules, enforced seriously in France, require price-reduction claims to rest on a genuine prior price — generally the lowest in a defined period before the reduction. Inflated 'was' prices invite regulatory, platform and reputational trouble. We evidence every reference price."
  },
  {
    "q": "Who holds the stock and ships?",
    "a": "It depends on the agreed model — stock may be committed, transferred or shipped against campaign orders, and members often accept longer delivery for the discount. The promise in the campaign must match your warehouse reality."
  },
  {
    "q": "How deep must discounts be?",
    "a": "Deep enough to be credible to members who joined for bargains, shallow enough to survive fees, freight and returns. We model net by category and size curve rather than naming a magic percentage."
  },
  {
    "q": "What does it cost?",
    "a": "Commercial terms are negotiated per brand and model — margin or commission structures, logistics, returns handling and any media. Headline rates mislead; campaign net after returns is the number."
  },
  {
    "q": "What legal groundwork applies?",
    "a": "EU VAT and OSS, EPR for textiles and packaging where applicable, GPSR product safety, French labelling and language requirements, composition and care information, and withdrawal rights. France also has specific rules around soldes periods and discount presentation."
  },
  {
    "q": "Will flash sales damage our full-price channels?",
    "a": "They can, if the same lines appear everywhere at once. We separate campaign stock, timing and assortments so Veepee clears seasons without training your own customers to wait."
  },
  {
    "q": "Can you run Veepee and Showroomprivé together?",
    "a": "Yes, with a single campaign calendar so slots, stock and prices never collide, plus your own outlet and full-price shop in the same plan."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-bolt",
    "value": "Flash sales",
    "label": "Time-limited brand events"
  },
  {
    "icon": "fa-solid fa-users",
    "value": "Members",
    "label": "App-led European audience"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Curated",
    "label": "Invitation, not open shelf"
  },
  {
    "icon": "fa-solid fa-tags",
    "value": "Discount law",
    "label": "Reference prices must be real"
  }
];

const heroChecks = [
  "Honest model first: Veepee curates brand campaigns — slots, categories and timing are its decision, never guaranteed",
  "Reference prices evidenced and discount claims built to EU and French consumer law, not invented for the banner",
  "Stock, sizes, fulfilment and returns capacity committed before the campaign, in French and local languages"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Open-shelf assumptions",
    "body": "Expecting to list and wait on a curated campaign platform."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Invented reference prices",
    "body": "'Was' prices no customer ever paid, under French scrutiny."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Thin size curves",
    "body": "Campaigns of odd sizes members abandon at the size selector."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Stock promised twice",
    "body": "The same units committed to a campaign and your own sale."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promise fiction",
    "body": "Campaign lead times the warehouse never agreed to."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "English copy in France",
    "body": "Product data members and regulators both reject."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Composition missing",
    "body": "Fibre, care and origin detail absent on fashion lines."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns unmodelled",
    "body": "Fashion return rates discovered after the campaign net."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Full-price cannibalisation",
    "body": "Current lines discounted beside your own new season."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Banner without brand",
    "body": "Creative that looks like clearance, not your label."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Soldes timing ignored",
    "body": "Campaigns clashing with French sale-period rules and habits."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No post-campaign read",
    "body": "Sell-through by size and hour never fed into the next slot."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Veepee Brand & Campaign Management",
    "body": "Readiness, buyer presentation, slot planning and the deadline discipline campaigns demand.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Campaign Catalogue & Product Data",
    "body": "Sizes, colours, composition, care, imagery and French copy complete before each event."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Member Discovery & Placement",
    "body": "Campaign positioning, category fit and app presentation where members actually browse.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Campaign Media & Promotion",
    "body": "Storytelling and sponsored visibility where offered, judged on net sell-through.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Season & Slot Planning",
    "body": "Soldes, back-to-school, Black Friday and Christmas slots planned with stock months ahead."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Brand Creative & Lookbooks",
    "body": "Banners and product imagery that keep the brand premium at a discount.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Sell-Through & Size Optimization",
    "body": "Size curves, price architecture and stock depth tuned per campaign.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & European Expansion",
    "body": "Campaign net after returns, plus routes into Showroomprivé, outlets and your own shop.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Member demand and competing brand campaigns in your category",
      "Reference-price evidence gathered line by line",
      "Compliance mapping: discount law, VAT and OSS, EPR, GPSR, French labelling and soldes rules"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Campaign Content",
    "items": [
      "French titles and descriptions, localised per market",
      "Composition, care, fit and size guidance complete",
      "Delivery timing stated as the campaign will promise it",
      "Brand story that justifies the original price"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Assortment Structure",
    "items": [
      "Size and colour curves members can actually buy",
      "Hero lines, core stock and true clearance separated",
      "Campaign-only assortments where channels need protecting",
      "Bundles for beauty and accessories where they lift basket"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through by size, colour and hour",
      "Returns reasons feeding data and imagery fixes",
      "Price architecture corrected between campaigns",
      "Stock depth lessons documented per slot"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Buyer and slot management, deadlines owned",
    "Stock commitment and accuracy checks",
    "Campaign data and imagery delivered on time"
  ],
  [
    "Dispatch against campaign promises",
    "Returns handling and grading by category",
    "Member complaint and delay communication"
  ],
  [
    "Campaign media and placement upkeep",
    "Net reporting after fees, freight and returns",
    "Post-campaign review before the next pitch"
  ]
];

const organicLists: string[][] = [
  [
    "Category and campaign positioning members browse",
    "Titles and attributes in French first",
    "Brand search and follower demand inside the app"
  ],
  [
    "App thumbnail and banner quality",
    "Size availability as a visibility factor",
    "Campaign timing against member habits"
  ],
  [
    "Price credibility against competing events",
    "Seasonal assortments ahead of peaks",
    "Adjacent outlet channel tracking"
  ]
];

const paidLists: string[][] = [
  [
    "Placement and media where offered, margin-checked",
    "Hero-line storytelling, not blanket discounting",
    "Bundle offers for beauty and accessories"
  ],
  [
    "Slots timed to soldes, school, Black Friday and Christmas",
    "Creative refreshed per campaign, never recycled stale",
    "Launch campaigns separated from clearance events"
  ],
  [
    "Discount depth modelled with returns included",
    "Budget split across Veepee and other outlets",
    "Media judged on net sell-through"
  ]
];

const healthLists: string[][] = [
  [
    "Member ratings and complaints by campaign",
    "Data or imagery rejections before launch",
    "Dispatch and delivery against promise"
  ],
  [
    "Returns rate and reasons by size and line",
    "Stock accuracy during the event window",
    "Reference-price evidence kept audit-ready"
  ],
  [
    "Compliance: discount law, VAT, EPR, GPSR, French labelling",
    "Campaign and soldes calendar awareness",
    "Exception reporting while the sale is live"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "A smiling creator filming herself with a camera on a tripod",
    "title": "Campaign storytelling"
  },
  {
    "img": "/images/fsh-conversion.webp",
    "alt": "Two women shopping together on a phone over iced coffee",
    "title": "Members deciding fast"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "A teal jumper, cap, sunglasses and trainers on coral",
    "title": "Styled campaign sets"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Blue and white skincare bottles on clean white shelves",
    "title": "Beauty campaigns"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold bracelets displayed on stands in a jewellery shop",
    "title": "Jewellery & accessories"
  },
  {
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "Grey shoes, wallet, sunglasses and watch on dark cloth",
    "title": "Menswear flat lays"
  },
  {
    "img": "/images/ecommerce-creative-content-promotional-banners.webp",
    "alt": "A designer reviewing brand guidelines on a monitor",
    "title": "Brand-safe banners"
  },
  {
    "img": "/images/international-ecommerce-expansion-market-europe.webp",
    "alt": "Canal houses and bicycles along a European canal",
    "title": "European member markets"
  }
];

const creativeLists: string[][] = [
  [
    "Campaign banner that still looks like your brand",
    "On-model imagery with fit and size honesty",
    "Composition and care detail in the data",
    "Colour accuracy across every variant"
  ],
  [
    "Lookbook sets that sell the outfit",
    "French copy written, not machine-translated",
    "Beauty routines and bundle visuals",
    "Short clips for hero lines where formats allow"
  ]
];

const journeyLabels = [
  "Campaign opens",
  "Price check",
  "Size & fit",
  "Delivery wait"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Credible reference price, evidenced",
      "Discount depth by category, not habit",
      "Assortment separated from full price"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Brand-grade banners and imagery",
      "Size curves members can buy",
      "Fit and composition clarity"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Delivery timing stated honestly",
      "Returns terms clear before purchase",
      "Authentic stock, documented"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Members who follow the next campaign",
      "Seasonal rhythm without overexposure",
      "Own-shop relationship where rules allow"
    ]
  }
];

const campaignTimeline = [
  "Pitch",
  "Commit stock",
  "Data & creative",
  "Campaign live",
  "Dispatch",
  "Returns & review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "European Calendar",
    "items": [
      "French soldes, back-to-school, Black Friday, Christmas, end of season",
      "Slots and stock planned months ahead",
      "Warehouse capacity booked per event"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price Mechanics",
    "items": [
      "Reference prices evidenced before the pitch",
      "Discount steps by line and size curve",
      "Full-price channels protected by assortment"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Placement and storytelling for the window",
      "Hero lines fronted, sizes kept available",
      "Member communication during the event"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Net after fees, freight and returns",
      "Sell-through by size and hour",
      "Evidence pack for the next slot"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Brand fit, stock depth, reference prices, French data, fulfilment and returns exposure."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Competing campaigns and member demand, plus campaign net maths with returns inside."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A slot calendar around soldes and seasons, with stock and owners named."
  },
  {
    "num": "04",
    "title": "Prepare the Campaign",
    "body": "Data, creative and warehouse ready before the banner is approved."
  },
  {
    "num": "05",
    "title": "Run the Event",
    "body": "Live monitoring of sell-through, stock and member issues."
  },
  {
    "num": "06",
    "title": "Review & Repeat",
    "body": "Returns and net read honestly, then the next slot pitched on evidence."
  }
];

const fitRows = [
  {
    "goal": "Clear a season cleanly",
    "fit": "Campaign assortments and size curves built to sell through, not linger."
  },
  {
    "goal": "Enter France with a brand",
    "fit": "French copy, labelling and member presentation done properly."
  },
  {
    "goal": "Protect full-price channels",
    "fit": "Separated stock, timing and price architecture."
  },
  {
    "goal": "Turn overstock into cash",
    "fit": "Discount maths with fees, freight and returns included."
  },
  {
    "goal": "Build a repeatable outlet rhythm",
    "fit": "Slot calendar and post-campaign evidence, season after season."
  },
  {
    "goal": "Launch beauty or accessories",
    "fit": "Bundles, routines and creative members understand fast."
  },
  {
    "goal": "Fix returns before scaling",
    "fit": "Size, fit and composition data corrected at source."
  },
  {
    "goal": "Expand across Europe",
    "fit": "Veepee with Showroomprivé and your shop on one campaign calendar."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Campaign, Not Shelf, Thinking",
    "body": "Slots, deadlines and stock commitments run like projects."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Invitation and timing are Veepee's call. We prepare, never promise."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Discount-Law Discipline",
    "body": "Reference prices evidenced to EU and French standards."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "French-First Copy",
    "body": "Written for members and regulators, not translated at them."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Warehouse Realism",
    "body": "Promises matched to dispatch and returns capacity."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Size-Curve Data",
    "body": "Sell-through read by size and hour, not headlines."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Campaign net after returns — the only number that matters."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Flash sales, outlets and full price kept out of each other's way."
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
    "name": "European fashion label",
    "sub": "Veepee — seasonal campaign",
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A hand holding a phone showing a grid of clothes",
    "gallery": "Size curves that sell",
    "challenge": "End-of-season stock in odd sizes, pitched without price evidence.",
    "services": "Assortment, reference pricing and French data.",
    "strategy": "Rebuilt size curves, evidenced prior prices and brand-grade creative.",
    "result": "A cleaner sell-through and a credible next pitch.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Sell-through"
      },
      {
        "value": "Fewer",
        "label": "Size returns"
      },
      {
        "value": "Cleaner",
        "label": "Price evidence"
      }
    ]
  },
  {
    "name": "Beauty brand",
    "sub": "Veepee — beauty event",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tube, jar, roller and perfume on striped cloth",
    "gallery": "Bundles members understand",
    "challenge": "Single lines discounted without a routine or story.",
    "services": "Bundling, creative and campaign timing.",
    "strategy": "Routine sets, honest delivery timing and seasonal slot planning.",
    "result": "Larger baskets without deeper discounts.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket"
      },
      {
        "value": "Steadier",
        "label": "Margin"
      },
      {
        "value": "Fewer",
        "label": "Complaints"
      }
    ]
  },
  {
    "name": "Accessories house",
    "sub": "Veepee — gifting peak",
    "img": "/images/jwl-gifting.webp",
    "alt": "Rings and a necklace in a lit glass display case",
    "gallery": "Gifting without chaos",
    "challenge": "Christmas demand met with uncommitted stock and vague lead times.",
    "services": "Stock commitment, fulfilment and returns planning.",
    "strategy": "Reserved campaign stock, dispatch capacity and clear member promises.",
    "result": "Peak sold through without the January hangover.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Delays"
      },
      {
        "value": "Clearer",
        "label": "Promises"
      },
      {
        "value": "Healthier",
        "label": "Campaign net"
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
    <div className="vep-card-head">
      <span className="vep-tile vep-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="vep-list-card">
      <div className="vep-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function VeepeeSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero vep-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Veepee Seller Management</Pill>
              <h1>Veepee Seller Management for Flash-Sale &amp; Brand Campaigns in Europe</h1>
              <p className="lead">Veepee, born in France as vente-privee, taught Europe the flash sale: members opening an app for a time-limited brand campaign, deep discounts, limited stock and a delivery wait they accept because the price is worth it. For brands it is not a shelf you stock and forget — it is a curated event you are invited into, with stock committed, prices scrutinised and a campaign calendar that runs your warehouse. We prepare brands for that bargain, honestly.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row vep-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Veepee audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="vep-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Rails of bright dresses in a fashion studio with sketched figures"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="vep-hero-stats">
                {heroStats.map((s) => (
                  <div className="vep-hero-stat" key={s.label}>
                    <span className="vep-hero-stat-icon">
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
      <section className="section vep-page">
        <div className="container">
          <div className="vep-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Veepee seller challenges we solve</h2>
            <p className="lead">Flash sales punish vague stock, invented reference prices and slow fulfilment. The campaign either sells through cleanly or returns as a very public lesson.</p>
          </div>
          <div className="vep-prob-grid">
            {problems.map((pr) => (
              <article className="vep-prob-card" key={pr.title}>
                <span className="vep-tile vep-tile-orange vep-tile-lg">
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
      <section className="section section-soft vep-page">
        <div className="container">
          <div className="vep-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Veepee services</h2>
            <p className="lead">Eight services for curated campaign trading: brand presentation, stock and price architecture, French and European copy, campaign operations and returns.</p>
          </div>
          <div className="vep-services-grid">
            {services.map((sv) => (
              <article className="vep-service-card" key={sv.num}>
                <p className="vep-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="vep-closing">Running Showroomprivé or outlet channels too? See <Link href="/platforms/">all platforms we support</Link> so campaigns do not collide.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft vep-page">
        <div className="container">
          <div className="vep-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Campaign account &amp; brand management</h2>
            <p className="lead">Buyer relationships, campaign slots, stock commitments and deadlines. On Veepee the calendar is the account management.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="vep-closing">The same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, compressed into campaign windows.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section vep-page">
        <div className="container">
          <div className="vep-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product data &amp; campaign catalogue</h2>
            <p className="lead">Campaign catalogues are built per event: sizes, colours, composition, care and imagery complete before the sale opens, because there is no quiet week to fix them later.</p>
          </div>
          <div className="vep-ops-grid">
            {catalogCards.map((c) => (
              <article className="vep-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="vep-closing">Size curves and composition detail are where fashion campaigns leak returns. We fix them in the data, before the banner goes live.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft vep-page">
        <div className="container">
          <div className="vep-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Veepee discovery &amp; member visibility</h2>
            <p className="lead">Members discover through the daily campaign line-up, app placement, email and category browsing — not open search. Presentation and timing are your SEO here.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="vep-closing">Member feeds and Google reward different work. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  vep-page">
        <div className="container">
          <div className="vep-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Campaign promotion &amp; retail media</h2>
            <p className="lead">Placement, campaign storytelling and any sponsored visibility on offer, judged against sell-through and net margin after returns — not gross campaign revenue.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="vep-closing">How we judge paid media more widely is on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft vep-page">
        <div className="container">
          <div className="vep-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Brand creative &amp; campaign content</h2>
            <p className="lead">A flash sale still has to look like your brand. Campaign banners, lookbooks and product imagery that justify the reference price instead of undermining it.</p>
          </div>
          <div className="vep-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="vep-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="vep-bullets-card">
            <div className="vep-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="vep-closing">Full creative process on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section vep-page vep-navy">
        <div className="container">
          <div className="vep-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Campaign conversion &amp; sell-through</h2>
            <p className="lead">Members decide fast, in an app, against a countdown. Conversion is price credibility, size availability, imagery and delivery honesty working together.</p>
          </div>
          <div className="vep-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="vep-journey-item">
                <h4 className="vep-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right vep-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="vep-conv-grid">
            {conversionCards.map((c) => (
              <article className="vep-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list vep-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="vep-closing vep-closing-navy">A campaign that sells out in an hour may simply have been priced or stocked wrong. We read sell-through by size and hour, not just the headline.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  vep-page">
        <div className="container">
          <div className="vep-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations, delivery &amp; returns performance</h2>
            <p className="lead">Stock accuracy, dispatch against campaign promises, returns rates and member complaints — the numbers that decide whether you are invited back.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section vep-page">
        <div className="container">
          <div className="vep-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaign calendar &amp; European peaks</h2>
            <p className="lead">French soldes, back-to-school, Black Friday, Christmas and the brand's own end-of-season moments: slots are planned months ahead, and so is the stock behind them.</p>
          </div>
          <div className="vep-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="vep-timeline-item">
                <h4 className="vep-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right vep-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="vep-ops-grid">
            {campaignCards.map((c) => (
              <article className="vep-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="vep-closing">Treating a Veepee slot as a normal promotion is how warehouses get overwhelmed. Campaigns are operations projects with a banner attached.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft vep-page">
        <div className="container">
          <div className="vep-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Veepee growth process</h2>
            <p className="lead">Six steps from brand-fit and reference-price audit to a campaign that sells through and a relationship that repeats.</p>
          </div>
          <div className="vep-steps-grid">
            {steps.map((st) => (
              <article className="vep-step-card" key={st.num}>
                <p className="vep-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="vep-closing">Pitching stock before the price and fulfilment maths work is the common waste. We do the maths first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section vep-page">
        <div className="container">
          <div className="vep-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Veepee services by business goal</h2>
            <p className="lead">Clear a season, launch in France, protect full-price channels or build a repeatable outlet rhythm — start from the goal.</p>
          </div>
          <div className="vep-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`vep-compare-row${i % 2 === 1 ? " vep-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft vep-page">
        <div className="container">
          <div className="vep-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Veepee</h2>
            <p className="lead">Eight reasons grounded in curated flash-sale reality, including the discount-law and stock-commitment parts.</p>
          </div>
          <div className="vep-why-grid">
            {whyUs.map((w) => (
              <article className="vep-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section vep-page">
        <div className="container">
          <div className="vep-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Veepee results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for fashion, beauty and accessories campaigns in France and Europe — directional outcomes, never guaranteed slots or sell-through.</p>
          </div>
          <div className="vep-case-grid">
            {cases.map((c) => (
              <article className="vep-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="vep-case-sub">{c.sub}</p>
                <Image className="vep-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="vep-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="vep-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="vep-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="vep-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="vep-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="vep-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="vep-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row vep-case-btns">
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
      <section className="section vep-page">
        <div className="container">
          <div className="vep-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Veepee FAQs</h2>
            <p className="lead">Eight questions brands ask before their first flash sale. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section vep-page final-cta-blue vep-cta">
        <div className="container">
          <h2>Find out whether your brand is ready for Veepee</h2>
          <p className="lead">Book a Veepee audit. We will review brand fit, stock depth, reference pricing, French copy, fulfilment capacity and returns exposure, and name the two things to fix before you pitch a campaign.</p>
          <div className="btn-row vep-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Veepee audit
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
