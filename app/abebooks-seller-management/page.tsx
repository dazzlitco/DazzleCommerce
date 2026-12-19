import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "AbeBooks Seller Management Agency | Rare & Used Book Growth",
  description: "AbeBooks seller management for booksellers: catalogue and ISBN data quality, condition grading, pricing, want-match visibility, shipping and ratings for rare, used and collectible books.",
  alternates: { canonical: "https://dazzlecommerce.com/abebooks-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/abebooks-seller-management/",
    siteName: "Dazzle Commerce",
    title: "AbeBooks Seller Management Agency | Rare & Used Book Growth",
    description: "AbeBooks seller management for booksellers: catalogue and ISBN data quality, condition grading, pricing, want-match visibility, shipping and ratings for rare, used and collectible books.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AbeBooks Seller Management Agency | Rare & Used Book Growth",
    description: "AbeBooks seller management for booksellers: catalogue and ISBN data quality, condition grading, pricing, want-match visibility, shipping and ratings for rare, used and collectible books.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Who can sell on AbeBooks?",
    "a": "AbeBooks is built for professional booksellers — from rare-book dealers to high-volume used sellers — rather than casual one-off listings. Accounts, catalogue feeds and seller standards are set by AbeBooks; we prepare your inventory data and policies so approval and listing go smoothly."
  },
  {
    "q": "How do AbeBooks fees work?",
    "a": "Expect a monthly subscription scaled to how many books you list, plus a commission on sales and payment-processing costs, with rates that vary by plan and region. We model subscription, commission, shipping and returns against your average book price before recommending a listing volume."
  },
  {
    "q": "What sells best on AbeBooks?",
    "a": "Out-of-print and collectible titles, first and signed editions, academic and textbook stock, and well-described used books in searchable condition. Commodity paperbacks compete on price and postage; distinctive stock competes on description quality."
  },
  {
    "q": "Why are our books listed but not selling?",
    "a": "Usually data: missing ISBNs, wrong edition details, vague condition notes or shipping that looks expensive against other sellers of the same title. AbeBooks buyers compare copies side by side, and the best-described copy usually wins."
  },
  {
    "q": "How important is condition grading?",
    "a": "Decisive. Collectors pay premiums for honest, specific grading — jacket, binding, markings, foxing — and punish surprises with returns and poor ratings. We standardise grading language across your catalogue."
  },
  {
    "q": "Who handles shipping and returns?",
    "a": "You do, as the bookseller, within AbeBooks policies. We set shipping matrices by weight and destination, packaging standards for fragile stock, and a returns process that keeps ratings intact."
  },
  {
    "q": "Who owns the AbeBooks account and catalogue?",
    "a": "You do, always. The account, inventory data and seller ratings sit with your business. We operate with the access you grant, and documentation stays with you."
  },
  {
    "q": "Can you run AbeBooks alongside eBay and our own store?",
    "a": "Yes. One inventory pool can serve AbeBooks, eBay and your own shop, with delisting discipline so a unique copy is never sold twice. See our eBay and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-book-open",
    "value": "Rare",
    "label": "& used long tail"
  },
  {
    "icon": "fa-solid fa-barcode",
    "value": "Exact",
    "label": "ISBN & edition data"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "Global",
    "label": "Collector demand"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Trusted",
    "label": "Grading & ratings"
  }
];

const heroChecks = [
  "Honest model first: AbeBooks is a bookseller marketplace with subscription and commission-style fees — we model your net per order before scaling listings",
  "Catalogue built on ISBN, edition and condition accuracy, because collectors return books that were described loosely",
  "Pricing and shipping set by weight, rarity and destination, so a rare find is not undone by postage"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-barcode",
    "title": "Missing or wrong ISBNs",
    "body": "Listings invisible to exact-title searches because bibliographic data is incomplete."
  },
  {
    "icon": "fa-solid fa-book",
    "title": "Edition confusion",
    "body": "Reprints described like firsts, inviting returns and collector complaints."
  },
  {
    "icon": "fa-solid fa-pen",
    "title": "Vague condition notes",
    "body": "\"Good condition\" with no detail beside a rival copy described flaw by flaw."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "No jacket photography",
    "body": "Collectible value unproven because the dust jacket and binding are never shown."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing by guesswork",
    "body": "Rare titles underpriced, common titles stranded above every other copy."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Shipping that kills the sale",
    "body": "Flat postage that looks punitive on light books and loses money on heavy sets."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Fragile stock, thin packaging",
    "body": "Corners crushed in transit and ratings paying for it."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns from loose grading",
    "body": "Buyers sending back books that were never quite as described."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Duplicate and stale listings",
    "body": "Sold copies still listed, cancellations denting seller standing."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Keywords collectors never use",
    "body": "Missing terms for signed, inscribed, first edition and printing points."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Dead stock unexamined",
    "body": "Slow shelves never repriced, bundled or withdrawn."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow buyer replies",
    "body": "Collector questions about provenance answered after another copy sells."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "AbeBooks Account Management",
    "body": "Bookseller setup, subscription tier choice and the weekly trading rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "ISBN, edition, condition and provenance data completed copy by copy."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "AbeBooks SEO & Discovery",
    "body": "Titles and attributes matched to how collectors and students search.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing & Promotion",
    "body": "Copy-level pricing against other sellers, plus want-list and seasonal pushes.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Academic Peaks",
    "body": "Textbook terms, gift seasons and collector events planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Jacket, binding, title-page and flaw photography that proves condition.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Shipping clarity, multi-book baskets and trust signals that complete orders.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by subject and price band, plus routes across book channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "ISBN and edition verification against bibliographic records",
      "Competing-copy price and condition analysis per title",
      "Subject, author and collector keyword mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with author, edition and printing points clear",
      "Condition notes covering jacket, binding and markings",
      "Signed, inscribed and provenance detail stated plainly",
      "Descriptions written for collectors comparing copies"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Inventory feeds cleaned, deduplicated and delisted on sale",
      "Categories matched to subject and collectible demand",
      "Sets and multi-volume works listed coherently",
      "Subscription tier matched to live listing volume"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by subject, era and price band",
      "Returns-reason analysis feeding grading fixes",
      "Repricing cycle for stale and underpriced stock",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — bookseller profile, policies and subscription tier",
    "Catalogue feeds, delisting discipline and seasonal refreshes included",
    "Pricing and competing-copy monitoring across book marketplaces"
  ],
  [
    "Buyer message coordination within collector response expectations",
    "Operational monitoring — dispatch time, cancellations and ratings",
    "Returns handling and root-cause tracking by title"
  ],
  [
    "Want-list and seasonal promotion maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from collector and student search behaviour",
    "Title optimization with author, edition and format up front",
    "ISBN and attribute completeness, which feeds exact-match search"
  ],
  [
    "Subject category placement done properly",
    "Condition and jacket detail as click-through factors",
    "Seller ratings as a standing visibility input"
  ],
  [
    "Price position against other copies of the same edition",
    "Seasonal content refreshed ahead of academic terms",
    "Competitor tracking across used-book marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Offer construction by margin, rarity and stock age",
    "Featured and promotional placements where eligible, tested by subject",
    "Bundle pricing that builds multi-book baskets"
  ],
  [
    "Campaign timing built around term starts and gift seasons",
    "Collector-grade copy for every promotion",
    "Launch support for newly catalogued collections"
  ],
  [
    "Discount depth modelled against fees and postage",
    "Channel-level budget split across AbeBooks and other book channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and buyer-message monitoring",
    "Listing status — rejected, duplicate or stale inventory",
    "Dispatch time and cancellation tracking"
  ],
  [
    "Returns tracking with cause analysis by title",
    "Stock and sell-through monitoring by subject and era",
    "Pricing monitoring against competing copies"
  ],
  [
    "Bibliographic data quality maintenance",
    "Academic and gift-season calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ecommerce-creative-content-marketplace-listing-images.webp",
    "alt": "A woman drawing on a tablet at a desk lined with bookshelves",
    "title": "Cataloguing & description"
  },
  {
    "img": "/images/etsy-tile-variation.webp",
    "alt": "Hands holding a fanned colour swatch book over a work desk",
    "title": "Condition & detail checks"
  },
  {
    "img": "/images/tba-read.webp",
    "alt": "Hands packing a small parcel beside a laptop showing charts",
    "title": "Careful book packing"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "title": "Bookseller operations"
  },
  {
    "img": "/images/artcat-hero.webp",
    "alt": "A laptop showing marketplace listings beside a coffee cup",
    "title": "Copy comparison research"
  },
  {
    "img": "/images/etsy-tile-scale.webp",
    "alt": "A yellow tape measure extended on a white background",
    "title": "Size & weight accuracy"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Tracked delivery"
  },
  {
    "img": "/images/how-we-work-reading-result.webp",
    "alt": "A person pointing at a rising performance chart on a laptop",
    "title": "Sell-through reporting"
  }
];

const creativeLists: string[][] = [
  [
    "Jacket, spine and binding photography as standard",
    "Title-page and edition-point images for collectible copies",
    "Flaw close-ups that prevent returns",
    "Scale references for oversize and art books"
  ],
  [
    "Consistent backgrounds across the catalogue",
    "Seasonal and collection campaign creative",
    "Bookseller profile presentation maintained",
    "Short handling clips for fragile or signed stock"
  ]
];

const journeyLabels = [
  "Title search",
  "Copy comparison",
  "Condition check",
  "Repeat collector"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against other copies of the same edition",
      "Rarity and provenance stated, not implied",
      "Subscription volume matched to sellable stock"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Photography that proves jacket and binding",
      "Condition notes specific enough to trust",
      "Shipping cost and time kept honest"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive collector care",
      "Packaging that protects fragile stock",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "New-arrival alerts for repeat collectors",
      "Subject specialisms buyers return to",
      "Grading honesty that earns the second order"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Catalogue clean",
  "Grading standard",
  "Season launch",
  "Peak term",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Book Calendar",
    "items": [
      "Academic terms, gift seasons and collector events planned ahead",
      "Ranges built around subject demand",
      "Stock and packing capacity planned against peaks"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Repricing cadence by title, not blanket cuts",
      "Price monitoring across book channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for term and gift windows",
      "Description refresh ahead of peak",
      "New-collection support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, postage and returns",
      "Sell-through quality from seasonal buyers",
      "Learnings fed into the next catalogue plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Catalogue data, grading, pricing, photography, shipping and ratings. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Collector keyword research, competing-copy analysis, plus a margin model with fees and postage in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around academic and gift seasons, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix bibliographic data, grading and photography before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal pushes and repricing timed to demand, scaled into term starts."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, dispatch and returns monitored weekly, then scaling — more subjects, or adjacent book channels."
  }
];

const fitRows = [
  {
    "goal": "Launch as a bookseller",
    "fit": "Account readiness — inventory data, policies and subscription tier."
  },
  {
    "goal": "Fix listings that do not sell",
    "fit": "Catalogue management — ISBNs, editions, grading and photography."
  },
  {
    "goal": "Improve discovery",
    "fit": "AbeBooks SEO plus subject placement and attribute completeness."
  },
  {
    "goal": "Sell collectible stock faster",
    "fit": "Provenance copy, jacket photography and copy-level pricing."
  },
  {
    "goal": "Win textbook season",
    "fit": "Stock, data and pricing ready before term starts."
  },
  {
    "goal": "Protect ratings",
    "fit": "Grading honesty, dispatch discipline and packaging standards."
  },
  {
    "goal": "Clear dead stock",
    "fit": "Repricing, bundling and withdrawal cadence for stale shelves."
  },
  {
    "goal": "Expand across book channels",
    "fit": "Multi-channel strategy across AbeBooks, eBay and your own store on one inventory plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-book-open",
    "title": "Bookseller Focus",
    "body": "Collectors compare edition, condition and postage, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Fees",
    "body": "Subscription plus commission suits some catalogues and not others; we model it before you commit."
  },
  {
    "icon": "fa-solid fa-barcode",
    "title": "Bibliographic Discipline",
    "body": "ISBN and edition data treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Grading, dispatch and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Calendar Discipline",
    "body": "Term starts and gift seasons planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees and postage — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "AbeBooks alongside eBay and your own store, with one inventory pool kept in harmony."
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
    "name": "Fenwick Rare Books",
    "sub": "AbeBooks — first & signed editions",
    "img": "/images/jwl-acquisition.webp",
    "alt": "A pearl necklace on a black display bust beside a perfume bottle",
    "gallery": "Fenwick provenance rebuild",
    "challenge": "Strong stock, thin descriptions: no printing points, no jacket photography, collectors choosing rival copies.",
    "services": "Catalogue, photography and pricing.",
    "strategy": "Rebuild listings with edition points, provenance and flaw photography, then reprice against competing copies.",
    "result": "Conversion up on collectible lines, with returns down.",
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
        "label": "Collector orders"
      }
    ]
  },
  {
    "name": "Campus Shelf Co.",
    "sub": "AbeBooks — textbooks & academic",
    "img": "/images/artcat-figure.webp",
    "alt": "A laptop showing search suggestions beside a notebook and coffee",
    "gallery": "Campus term-season plan",
    "challenge": "Term peaks missed because listings and shipping matrices were never ready in time.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Catalogue cleaned by course demand, shipping set by weight, stock pushed before term starts.",
    "result": "Peak sell-through improved on the same shelves.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Peak sell-through"
      },
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "More",
        "label": "Repeat students"
      }
    ]
  },
  {
    "name": "Harbourlight Used Books",
    "sub": "AbeBooks — used & out-of-print",
    "img": "/images/ebay-tile-lifestyle.webp",
    "alt": "White pump bottles and books stacked beside a vase of blossom",
    "gallery": "Harbourlight grading standard",
    "challenge": "Loose grading driving returns, and dead stock tying up the subscription tier.",
    "services": "Grading, repricing and fulfilment.",
    "strategy": "Standardised condition language, repricing cadence, and packaging upgrades for fragile stock.",
    "result": "Returns fell and net margin per order improved.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Higher",
        "label": "Margin/order"
      },
      {
        "value": "Steadier",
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
    <div className="abe-card-head">
      <span className="abe-tile abe-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="abe-list-card">
      <div className="abe-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function AbebooksSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero abe-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-book-open">AbeBooks Seller Management</Pill>
              <h1>AbeBooks Seller Management for Booksellers &amp; Collectors’ Stock</h1>
              <p className="lead">AbeBooks is where readers hunt what general marketplaces bury: out-of-print titles, signed and first editions, textbooks, ephemera and the long tail of used stock, listed by independent booksellers worldwide. Buyers arrive knowing exactly what they want and compare edition, condition and shipping before price. We run bookseller catalogues to that standard — accurate bibliographic data, honest grading and fulfilment that protects fragile stock.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row abe-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a AbeBooks audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="abe-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/ecommerce-creative-content-ad-banners.webp" alt="A hand holding a stylus over an open illustrated book beside a drawing tablet" width={1920} height={1280} priority />
              </div>
              <div className="abe-hero-stats">
                {heroStats.map((s) => (
                  <div className="abe-hero-stat" key={s.label}>
                    <span className="abe-hero-stat-icon">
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
      <section className="section abe-page">
        <div className="container">
          <div className="abe-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
            <h2>AbeBooks seller challenges we solve</h2>
            <p className="lead">AbeBooks rewards accurate data and honest grading. Most stalled booksellers have a catalogue, condition or shipping problem long before demand is the issue.</p>
          </div>
          <div className="abe-prob-grid">
            {problems.map((pr) => (
              <article className="abe-prob-card" key={pr.title}>
                <span className="abe-tile abe-tile-orange abe-tile-lg">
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
      <section className="section section-soft abe-page">
        <div className="container">
          <div className="abe-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
            <h2>Our AbeBooks services</h2>
            <p className="lead">Eight services covering the whole bookseller operation. On AbeBooks, bibliographic accuracy and grading honesty gate everything else, so that is where the work starts.</p>
          </div>
          <div className="abe-services-grid">
            {services.map((sv) => (
              <article className="abe-service-card" key={sv.num}>
                <p className="abe-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="abe-closing">Selling books elsewhere too? See <Link href="/ebay-store-management/">eBay</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft abe-page">
        <div className="container">
          <div className="abe-head">
            <Pill icon="fa-solid fa-globe" center>Operations</Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Delisting discipline and dispatch speed are the two things that most often hold a bookseller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="abe-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to AbeBooks.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section abe-page">
        <div className="container">
          <div className="abe-head">
            <Pill icon="fa-solid fa-box-open" center>Catalog</Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because exact-title search and copy comparison both judge the data before the buyer does.</p>
          </div>
          <div className="abe-ops-grid">
            {catalogCards.map((c) => (
              <article className="abe-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="abe-closing">On the last few catalogues we took on, a large share of listings had no usable ISBN. Fixing that is usually free visibility.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft abe-page">
        <div className="container">
          <div className="abe-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>Organic</Pill>
            <h2>AbeBooks search &amp; organic visibility</h2>
            <p className="lead">AbeBooks discovery mixes exact-title search, subject browsing, want matches and seasonal demand. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="abe-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  abe-page">
        <div className="container">
          <div className="abe-head">
            <Pill icon="fa-solid fa-bullseye" center>Paid</Pill>
            <h2>AbeBooks advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around AbeBooks centre on pricing, featured visibility where eligible and seasonal demand. Timing them to term and gift calendars matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="abe-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft abe-page">
        <div className="container">
          <div className="abe-head">
            <Pill icon="fa-solid fa-camera" center>Creative</Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Photography is the proof of condition in copy comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="abe-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="abe-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="abe-bullets-card">
            <div className="abe-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="abe-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section abe-page abe-navy">
        <div className="container">
          <div className="abe-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Conversion</Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on AbeBooks, edition clarity, grading and postage do much of the selling.</p>
          </div>
          <div className="abe-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="abe-journey-item">
                <h4 className="abe-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right abe-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="abe-conv-grid">
            {conversionCards.map((c) => (
              <article className="abe-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list abe-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="abe-closing abe-closing-navy">A bookseller who grades generously once trains collectors to buy elsewhere. Honest condition notes are worth more than optimistic ones.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  abe-page">
        <div className="container">
          <div className="abe-head">
            <Pill icon="fa-solid fa-shield-halved" center>Health</Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, dispatch performance and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section abe-page">
        <div className="container">
          <div className="abe-head">
            <Pill icon="fa-solid fa-compass" center>Campaigns</Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The book calendar concentrates around academic terms, gift seasons and collector events. Planning stock and data around them decides a large share of the year.</p>
          </div>
          <div className="abe-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="abe-timeline-item">
                <h4 className="abe-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right abe-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="abe-ops-grid">
            {campaignCards.map((c) => (
              <article className="abe-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="abe-closing">Peak moments are won on catalogue and packing preparation, not last-minute price cuts. Treating term start as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft abe-page">
        <div className="container">
          <div className="abe-head">
            <Pill icon="fa-solid fa-diagram-project" center>How It Works</Pill>
            <h2>Our AbeBooks growth process</h2>
            <p className="lead">Six steps. Catalogue accuracy and grading sit at the front, because nothing else can start until copies are findable and trustworthy.</p>
          </div>
          <div className="abe-steps-grid">
            {steps.map((st) => (
              <article className="abe-step-card" key={st.num}>
                <p className="abe-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="abe-closing">Promoting a poorly described catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section abe-page">
        <div className="container">
          <div className="abe-head">
            <Pill icon="fa-solid fa-map-location-dot" center>Fit</Pill>
            <h2>AbeBooks services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="abe-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`abe-compare-row${i % 2 === 1 ? " abe-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft abe-page">
        <div className="container">
          <div className="abe-head">
            <Pill icon="fa-solid fa-award" center>Why Us</Pill>
            <h2>Why choose us for AbeBooks</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="abe-why-grid">
            {whyUs.map((w) => (
              <article className="abe-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section abe-page">
        <div className="container">
          <div className="abe-head">
            <Pill icon="fa-solid fa-chart-line" center>Proof</Pill>
            <h2>AbeBooks results &amp; case studies</h2>
            <p className="lead">Three booksellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="abe-case-grid">
            {cases.map((c) => (
              <article className="abe-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="abe-case-sub">{c.sub}</p>
                <Image className="abe-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="abe-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="abe-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="abe-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="abe-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="abe-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="abe-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="abe-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row abe-case-btns">
            <Link className="btn" href="/case-studies/">Read the full case studies</Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section abe-page">
        <div className="container">
          <div className="abe-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>AbeBooks FAQs</h2>
            <p className="lead">Eight questions that come up in most AbeBooks conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section abe-page final-cta-blue abe-cta">
        <div className="container">
          <h2>Find out what your catalogue could do on AbeBooks</h2>
          <p className="lead">Book an AbeBooks audit. We will review bibliographic data, grading, pricing, photography, shipping and ratings, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row abe-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a AbeBooks audit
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
