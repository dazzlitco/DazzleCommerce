import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "SSENSE Seller Management | Designer Fashion Agency",
  description: "SSENSE seller management for approved designer and streetwear brands: buyer case, drops and markdown discipline. Get an honest readiness audit.",
  alternates: { canonical: "https://dazzlecommerce.com/ssense-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ssense-seller-management/",
    siteName: "Dazzle Commerce",
    title: "SSENSE Seller Management | Designer Fashion Agency",
    description: "SSENSE seller management for approved designer and streetwear brands: buyer case, drops and markdown discipline. Get an honest readiness audit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SSENSE Seller Management | Designer Fashion Agency",
    description: "SSENSE seller management for approved designer and streetwear brands: buyer case, drops and markdown discipline. Get an honest readiness audit.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on SSENSE if there is no seller portal?",
    "a": "Correct — there is no open marketplace to join. How to sell on SSENSE means being bought by its Montreal team: a point of view their audience recognises, credible distribution, sharp pricing and production that delivers drops on time. We build the case; SSENSE decides."
  },
  {
    "q": "What are SSENSE seller fees in practice?",
    "a": "SSENSE seller fees are not a public commission table. Brands usually trade wholesale or on negotiated terms, so count wholesale margin, freight, samples, content, markdown and return arrangements in the signed agreement — and verify current buying and payment terms before committing production."
  },
  {
    "q": "Who can sell on SSENSE — what is the eligibility?",
    "a": "Approved designer, streetwear and avant-garde brands the buyers select for menswear, womenswear and everything else their culture-led edit carries. Grey-market resellers and copycat labels are not eligible, and acceptance can never be promised."
  },
  {
    "q": "SSENSE, Farfetch, Dover Street or your own drop?",
    "a": "SSENSE brings a young, fashion-literate global audience and editorial credibility; Farfetch brings breadth; your own site keeps margin and data. Sequence them so a sale event in one place does not torch full price everywhere."
  },
  {
    "q": "Why does the sale cadence matter so much?",
    "a": "Their customer is trained to watch markdown. If your core styles drop early and deep, full-price demand evaporates next season. Buy depth, exclusives and markdown guardrails are negotiated before stock ships."
  },
  {
    "q": "What content actually moves product here?",
    "a": "Editorial context, styling that mixes you with the right neighbours, and honest fit information. A sterile packshot beside Rick Owens and Maison Margiela is invisible; a point of view is not."
  },
  {
    "q": "Who ships, and what about duties?",
    "a": "SSENSE runs the customer order, shipping and returns under your agreement, with cross-border duties handled in their checkout model. Your exposure is inbound compliance, labelling and landing stock in Canada or their nominated hub on time."
  },
  {
    "q": "Is our brand too commercial or too strange?",
    "a": "Both can work if the audience logic is clear. What fails is the middle: expensive basics with no cultural reason to exist. We will tell you which side of that line you sit on."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gem",
    "value": "Curated",
    "label": "Buying-team selection"
  },
  {
    "icon": "fa-solid fa-bolt",
    "value": "Cultural",
    "label": "Designer & streetwear"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Full-price sell-through"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Brand presentation"
  }
];

const heroChecks = [
  "Honest model first: SSENSE buys through its own team — we build the brand case, seasonal assortment and margin story, and SSENSE decides who is stocked",
  "Presentation held to its editorial standard, with fit, fabric and styling detail that survives the white grid",
  "Seasonal planning around drops and sale cadence, modelled after wholesale terms and returns"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No buying-team strategy",
    "body": "Approaching SSENSE with a generic deck and no case for where the brand sits in its designer mix."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Point of view unclear",
    "body": "A range that could sit anywhere, offered to a platform whose audience buys a specific cultural edit."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Seasonal range gaps",
    "body": "Statement pieces with no depth in the sizes, colours and carryover styles shoppers reorder."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery off-grid",
    "body": "Lifestyle shots that clash with the stark product presentation shoppers compare against."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Thin product detail",
    "body": "Missing fabric, fit and sizing guidance that designer shoppers need before ordering."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Wholesale margin unmodelled",
    "body": "Terms accepted without modelling markdown cadence, returns and seasonal sell-through risk."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Drop windows missed",
    "body": "Seasonal shipments arriving after the editorial and social moment has passed."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Sale dependence",
    "body": "Sell-through only once sale deepens because full-price presentation never earned demand."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Exclusives unplanned",
    "body": "No capsules or exclusive colourways to give SSENSE shoppers something unavailable elsewhere."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Editorial moments missed",
    "body": "Features, interviews and seasonal edits passing with no brand assets ready."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow styles never re-presented, swapped or planned out of the next buy."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Brand story missing",
    "body": "No designer narrative or cultural context to justify a place beside established labels."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Buyer Case and Positioning",
    "body": "Distribution, sell-through elsewhere, cultural proof and price ladder packaged for a Montreal buying team.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Drop Architecture",
    "body": "Core, statement and collaboration pieces separated so sale never eats the icons first."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Editorial Visibility",
    "body": "Styling, features and category presence aimed at readers who arrive for culture and leave with sneakers.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Sale Cadence Planning",
    "body": "Markdown windows, depth and exclusions agreed before the season, not discovered on the site.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Drop Calendar",
    "body": "Fashion weeks, collaboration dates, back-to-school streetwear and holiday gifting mapped to production."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Content With a Point of View",
    "body": "Lookbook, detail and on-body imagery that survives beside avant-garde neighbours.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Full-Price Defence",
    "body": "Scarcity, exclusives and fit certainty for an audience that knows exactly when sale starts.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Season Autopsy",
    "body": "What sold full price, what waited for markdown, and what to stop making for this door.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Audience Fit",
    "items": [
      "Neighbours your customer already wears",
      "Price points the SSENSE reader accepts without sale",
      "Menswear, womenswear or genuinely unisex demand"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Truth",
    "items": [
      "Oversized, cropped or true-to-size — said plainly",
      "Fabric weight and hardware described, not hyped",
      "Model measurements and size worn",
      "Care and origin complete for customs and clients"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Drop Shape",
    "items": [
      "Icons deep, experiments shallow, collabs ring-fenced",
      "Colour exclusives where production allows",
      "Footwear size curves by region",
      "Carryovers protected from constant markdown"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "In-Season Moves",
    "items": [
      "Broken sizes and heat styles flagged early",
      "Reorder or transfer cases with data",
      "Returns reasons turned into fit copy",
      "Sale list checked style by style"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Purchase orders and ship windows tracked weekly",
    "Inbound compliance for Canada and nominated hubs",
    "Barcodes, labelling and carton specs exact"
  ],
  [
    "Samples and content delivered before drops",
    "Collaboration embargoes honoured to the hour",
    "Currency and duty assumptions checked per region"
  ],
  [
    "Quality claims answered with production evidence",
    "Buyer updates short, numeric and on time",
    "Season ledger: ordered, shipped, sold, marked down"
  ]
];

const organicLists: string[][] = [
  [
    "Designer page with an actual point of view",
    "Category and filter data flawless",
    "Styling neighbours chosen deliberately"
  ],
  [
    "New-drop timing matched to stock reality",
    "Search terms the culture uses, not internal codes",
    "Editorial hooks pitched with product ready"
  ],
  [
    "Rival drops watched weekly",
    "Footwear and denim fit words precise",
    "No hype copy the garment cannot cash"
  ]
];

const paidLists: string[][] = [
  [
    "Sponsored or co-op placements only as offered",
    "Collaboration launches supported, not bannered",
    "Private sale and public markdown kept distinct"
  ],
  [
    "Fashion week and holiday drops pre-built",
    "Exclusives held back from early sale",
    "Markdown depth modelled before shipping"
  ],
  [
    "Wholesale margin versus own-site drop compared",
    "Spend weighed against Farfetch and direct hype",
    "Judged on full-price units and cultural heat"
  ]
];

const healthLists: string[][] = [
  [
    "Ship-window punctuality by drop",
    "Defects and sizing complaints by style",
    "Returns watched on experimental fits"
  ],
  [
    "Price parity and grey-market leaks policed",
    "Content rejections fixed at source",
    "Payment and terms status verified each season"
  ],
  [
    "Customs, origin and labelling current",
    "Embargo and exclusivity breaches prevented",
    "Exceptions raised before buyers find them"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Clothing rails of colourful garments in a bright boutique",
    "title": "Designer assortment presentation"
  },
  {
    "img": "/images/usa-ind-fashion.webp",
    "alt": "Clothing rails of colourful garments inside a fashion store",
    "title": "North American designer edit"
  },
  {
    "img": "/images/can-ind-fashion.webp",
    "alt": "Clothing rails of colourful garments inside a fashion studio",
    "title": "Montreal studio rail"
  },
  {
    "img": "/images/ebay-tile-main.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Grid-ready product styling"
  },
  {
    "img": "/images/ebay-tile-swatches.webp",
    "alt": "A necklace and ring photographed in close detail",
    "title": "Fabric and detail close-ups"
  },
  {
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Clothing store interior with rails of colourful garments",
    "title": "International shopper edit"
  },
  {
    "img": "/images/ecommerce-creative-content-aurelia-studio.webp",
    "alt": "Fashion studio with a clothing rack and styled garments",
    "title": "Editorial studio imagery"
  },
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "Two shoppers comparing a fashion product on a phone with a payment card in hand",
    "title": "Mobile designer shopping"
  }
];

const creativeLists: string[][] = [
  [
    "On-body, styled with believable neighbours",
    "Silhouette and drape in motion",
    "Hardware, stitching and print in macro",
    "Sneakers on foot, sole and profile"
  ],
  [
    "Denim wash under honest light",
    "Oversized fits shown oversized",
    "Lookbook frames editorial can actually use",
    "No runway fantasy hiding production fabric"
  ]
];

const journeyLabels = [
  "Discover",
  "Product page",
  "Size & delivery check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Cultural Reason",
    "items": [
      "A silhouette or story nobody else owns",
      "Neighbours that flatter, not swallow",
      "Drops that feel like events"
    ]
  },
  {
    "title": "Fit Honesty",
    "items": [
      "Oversized means oversized, in centimetres",
      "Model size on every look",
      "Fabric weight before adjectives"
    ]
  },
  {
    "title": "Scarcity",
    "items": [
      "Depth matched to real heat",
      "Exclusives worth queueing for",
      "Carryovers kept off early sale"
    ]
  },
  {
    "title": "Timing",
    "items": [
      "Drops landed before the moment",
      "Markdown guardrails pre-agreed",
      "Reorders while heat still exists"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Assortment & case",
  "Catalogue ready",
  "Season launch",
  "Sale period",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Culture Calendar",
    "items": [
      "Fashion weeks, collabs, campus streetwear, holidays",
      "Drops timed to conversation, not warehouse convenience",
      "Sale seasons planned as controlled release"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Markdown Mechanics",
    "items": [
      "Exclusions and depth negotiated up front",
      "Icons protected, experiments cleared",
      "Own-site price parity defended"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Editorial Hooks",
    "items": [
      "Features pitched with stock behind them",
      "Styling stories for new silhouettes",
      "Community moments without cringe"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Autopsy",
    "items": [
      "Full-price versus sale units by style",
      "Returns and fit lessons",
      "Next drop cut accordingly"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Point-of-View Audit",
    "body": "Would their reader care, and can production prove it?"
  },
  {
    "num": "02",
    "title": "Neighbour Mapping",
    "body": "Who you sit beside, at what price, with what gap to fill."
  },
  {
    "num": "03",
    "title": "Drop Case",
    "body": "Assortment, exclusives, content and markdown guardrails for season one."
  },
  {
    "num": "04",
    "title": "Approach",
    "body": "Samples and story prepared; acceptance never promised."
  },
  {
    "num": "05",
    "title": "Land the Drop",
    "body": "Compliance, content and stock on time, embargoes intact."
  },
  {
    "num": "06",
    "title": "Earn Season Two",
    "body": "Full-price evidence reviewed before the next buy."
  }
];

const fitRows = [
  {
    "goal": "Become buyable",
    "fit": "Cultural proof, prices and delivery record in one case."
  },
  {
    "goal": "Launch a collaboration",
    "fit": "Embargo, depth and content planned like a drop."
  },
  {
    "goal": "Stop sale training your customer",
    "fit": "Exclusions, scarcity and parity negotiated early."
  },
  {
    "goal": "Sell experimental fits",
    "fit": "Centimetres and honest styling instead of hype."
  },
  {
    "goal": "Reach young global demand",
    "fit": "Editorial and category presence where they browse."
  },
  {
    "goal": "Protect your own site",
    "fit": "Channel roles so SSENSE heat feeds direct margin."
  },
  {
    "goal": "Fix footwear curves",
    "fit": "Sizes by region, not one global guess."
  },
  {
    "goal": "Decide if you belong here",
    "fit": "Commercial, strange or the dangerous middle — told plainly."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-gem",
    "title": "No Portal Fiction",
    "body": "SSENSE buys brands; we prepare you to be bought."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Acceptance Never Promised",
    "body": "The Montreal team decides, and we say so."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Sale-Cadence Literacy",
    "body": "Markdown is a design decision, made before shipping."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Culture Over Keywords",
    "body": "Neighbours and editorial beat search tricks here."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Fit in Centimetres",
    "body": "Avant-garde still has to fit a body."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Terms Verified",
    "body": "Buying and payment conditions checked every season."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Direct Channel Protected",
    "body": "Heat here should not burn margin at home."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Blunt Positioning",
    "body": "If you are the expensive middle, you will hear it."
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
    "name": "Kaito Studio",
    "sub": "SSENSE — avant-garde womenswear",
    "img": "/images/fsh-hero.webp",
    "alt": "Clothing rails with colourful garments inside a fashion studio showroom",
    "gallery": "Kaito Studio seasonal edit",
    "challenge": "Distinct point of view, thin content: no fit guidance and imagery that clashed with the grid.",
    "services": "Catalogue, imagery and season planning.",
    "strategy": "Rebuild listings with fit detail and grid-ready imagery, then plan drops a quarter out.",
    "result": "Conversion and full-price sell-through up, with returns down on core styles.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Northline Denim Co.",
    "sub": "SSENSE — denim & streetwear",
    "img": "/images/fsh-conversion.webp",
    "alt": "Clothing rails of colourful dresses and shirts in a fashion studio",
    "gallery": "Northline capsule presentation",
    "challenge": "Slow sizes tying up cash and capsule moments missed because deliveries were never ready.",
    "services": "Assortment operations, campaigns and analytics.",
    "strategy": "Size-level planning, capsules prepared ahead, and re-presentation of aged stock.",
    "result": "Aged stock cleared faster and margin per season improved on the same range.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Higher",
        "label": "Margin/season"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Aurelia Accessories",
    "sub": "SSENSE — bags & small leather goods",
    "img": "/images/shopee-case-aurelia.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "gallery": "Aurelia gifting edit creative",
    "challenge": "Sales only deep in sale, with hero styles unavailable in gifting peaks.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Gifting edit placement, peak availability planning, and sale timing matched to the fashion calendar.",
    "result": "Steadier full-price sales and larger baskets through peak.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
      },
      {
        "value": "Higher",
        "label": "Peak availability"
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
    <div className="ssn-card-head">
      <span className="ssn-tile ssn-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ssn-list-card">
      <div className="ssn-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SsenseSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ssn-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-gem">SSENSE Seller Management</Pill>
              <h1>SSENSE Seller Management for Designer & Streetwear Brands</h1>
              <p className="lead">SSENSE is the Montreal-born designer platform where luxury, streetwear and avant-garde labels sit in one stark editorial grid, read by a young, culture-led audience. There is no open seller sign-up: its buying team chooses every brand, and presentation on that white grid decides who sells. We prepare brands for that conversation and support the drops, content and sale cadence that keep a partnership growing.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ssn-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a SSENSE audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ssn-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-insight-conversion.webp"
                  alt="Sneakers beside a folded hoodie on a plain background"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ssn-hero-stats">
                {heroStats.map((s) => (
                  <div className="ssn-hero-stat" key={s.label}>
                    <span className="ssn-hero-stat-icon">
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
      <section className="section ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>SSENSE brand challenges we solve</h2>
            <p className="lead">SSENSE rejects or quietly buries brands with no cultural reason to exist: expensive basics, timid fits, distribution everywhere, and core styles that hit sale before the audience learned the name.</p>
          </div>
          <div className="ssn-prob-grid">
            {problems.map((pr) => (
              <article className="ssn-prob-card" key={pr.title}>
                <span className="ssn-tile ssn-tile-orange ssn-tile-lg">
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
      <section className="section section-soft ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our SSENSE services</h2>
            <p className="lead">Eight jobs from buyer case to season autopsy, built around drops and markdown discipline.</p>
          </div>
          <div className="ssn-services-grid">
            {services.map((sv) => (
              <article className="ssn-service-card" key={sv.num}>
                <p className="ssn-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ssn-closing">Selling designer fashion elsewhere too? See <Link href="/grailed-seller-management/">Grailed</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">Ship windows, Canadian inbound compliance, embargoes and content deadlines — the machinery behind a clean drop.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ssn-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to SSENSE.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>How to sell on SSENSE: drops, not dashboards</h2>
            <p className="lead">How to sell on SSENSE is a data and silhouette problem before it is marketing. SSENSE seller fees are negotiated terms; bad fit copy is a returns bill you choose.</p>
          </div>
          <div className="ssn-ops-grid">
            {catalogCards.map((c) => (
              <article className="ssn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ssn-closing">Oversized without centimetres is just a surprise in a box. Precise fit language outsells adjectives.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>SSENSE search &amp; organic visibility</h2>
            <p className="lead">Readers arrive through editorial, designers and categories. Being styled beside the right neighbours is the search strategy.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ssn-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>SSENSE advertising &amp; paid growth</h2>
            <p className="lead">Promotion here is drops, collaborations and controlled markdown. There is no keyword auction to hide in.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ssn-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>SSENSE seller fees, terms and the sale cadence</h2>
            <p className="lead">Eight image types for a fashion-literate audience. Illustrative pool photography below; your drop is shot as itself.</p>
          </div>
          <div className="ssn-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ssn-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ssn-bullets-card">
            <div className="ssn-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ssn-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ssn-page ssn-navy">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">SSENSE owns checkout and shipping. You own the reason a twenty-something in Seoul or Toronto pays full price today instead of waiting.</p>
          </div>
          <div className="ssn-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ssn-journey-item">
                <h4 className="ssn-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ssn-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ssn-conv-grid">
            {conversionCards.map((c) => (
              <article className="ssn-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ssn-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ssn-closing ssn-closing-navy">Their customer can smell an early markdown coming. Scarcity and exclusions are what keep full price believable.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">Punctuality, defects, parity leaks and terms status — monitored like the reorder depends on it, because it does.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Fashion weeks, collaborations, campus demand and holidays, with sale treated as a controlled release rather than weather.</p>
          </div>
          <div className="ssn-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ssn-timeline-item">
                <h4 className="ssn-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ssn-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ssn-ops-grid">
            {campaignCards.map((c) => (
              <article className="ssn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ssn-closing">A drop that lands after the conversation is just stock. Timing is production planning, not social posting.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our SSENSE growth process</h2>
            <p className="lead">Six stages starting with point of view, because buyers forgive small brands many things except dullness.</p>
          </div>
          <div className="ssn-steps-grid">
            {steps.map((st) => (
              <article className="ssn-step-card" key={st.num}>
                <p className="ssn-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ssn-closing">Hype cannot rescue a rail with no gap to fill. Position, then promote.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>SSENSE services by business goal</h2>
            <p className="lead">First buy, collaboration, sale discipline or footwear curves — name the season's job.</p>
          </div>
          <div className="ssn-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ssn-compare-row${i % 2 === 1 ? " ssn-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for SSENSE</h2>
            <p className="lead">Ask us whether you are commercial, strange, or the dangerous middle. The answer decides everything.</p>
          </div>
          <div className="ssn-why-grid">
            {whyUs.map((w) => (
              <article className="ssn-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>SSENSE results &amp; case studies</h2>
            <p className="lead">Three illustrative patterns from streetwear, avant-garde womenswear and footwear — directional only, never promised acceptance. Full write-ups on the case studies page.</p>
          </div>
          <div className="ssn-case-grid">
            {cases.map((c) => (
              <article className="ssn-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ssn-case-sub">{c.sub}</p>
                <Image className="ssn-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ssn-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ssn-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ssn-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ssn-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ssn-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ssn-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ssn-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ssn-case-btns">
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
      <section className="section ssn-page">
        <div className="container">
          <div className="ssn-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>SSENSE FAQs</h2>
            <p className="lead">Eligibility, terms, markdown and duties, straight. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ssn-page final-cta-blue ssn-cta">
        <div className="container">
          <h2>Find out what your brand could do on SSENSE</h2>
          <p className="lead">Book an SSENSE readiness audit. We will map your neighbours, prices, drop shape and markdown exposure, verify what terms to check, and tell you whether to approach Montreal now or build heat elsewhere first — whether or not you hire us.</p>
          <div className="btn-row ssn-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a SSENSE audit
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
