import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Chairish Seller Management Agency | Vintage Furniture Growth",
  description: "Chairish seller management for vintage and designer furniture dealers: curated listing standards, condition and dimension detail, pricing, shipping and designer demand.",
  alternates: { canonical: "https://dazzlecommerce.com/chairish-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/chairish-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Chairish Seller Management Agency | Vintage Furniture Growth",
    description: "Chairish seller management for vintage and designer furniture dealers: curated listing standards, condition and dimension detail, pricing, shipping and designer demand.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chairish Seller Management Agency | Vintage Furniture Growth",
    description: "Chairish seller management for vintage and designer furniture dealers: curated listing standards, condition and dimension detail, pricing, shipping and designer demand.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell on Chairish?",
    "a": "Chairish curates its marketplace: sellers and listings are reviewed for quality, style and presentation, and acceptance sits with Chairish. We prepare your shop, inventory photography and condition standards so you present credibly, but we cannot guarantee acceptance."
  },
  {
    "q": "How do Chairish fees work?",
    "a": "Sellers generally pay commission on sales, with the rate depending on seller type and plan, and shipping arrangements on top. We model net margin per piece, including delivery and returns, before inventory is committed."
  },
  {
    "q": "What sells best on Chairish?",
    "a": "Vintage and antique furniture, designer pieces, decor, lighting and art with a recognisable style or era. One-of-a-kind stock with honest condition reporting outperforms generic used furniture."
  },
  {
    "q": "Why are our pieces listed but not selling?",
    "a": "Usually presentation: dark photography, missing dimensions, vague condition notes or delivery costs that surprise at checkout. Chairish shoppers compare similar pieces quickly and shortlist the clearest listing."
  },
  {
    "q": "Who handles shipping and returns?",
    "a": "You do, as the seller, often through furniture delivery services, within Chairish policies. We coordinate packing, delivery performance and returns so promises on the listing are kept."
  },
  {
    "q": "What standards does Chairish enforce?",
    "a": "Expect listing quality, condition disclosure, response times and fulfilment standards to be monitored. We map them for your inventory before applying rather than discovering gaps mid-process."
  },
  {
    "q": "Who owns the Chairish shop and listings?",
    "a": "You do, always. The shop, listings and ratings sit with your business. We operate with the access you grant, and documentation stays with you."
  },
  {
    "q": "Can you run Chairish alongside 1stDibs and our store?",
    "a": "Yes. One inventory can serve curated channels and your own store, with availability kept consistent so a unique piece is never sold twice. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-couch",
    "value": "Curated",
    "label": "Vintage & designer"
  },
  {
    "icon": "fa-solid fa-ruler",
    "value": "Exact",
    "label": "Dimensions & condition"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Specialist",
    "label": "Furniture delivery"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Trusted",
    "label": "Dealer ratings"
  }
];

const heroChecks = [
  "Honest model first: Chairish curates its sellers and listings — we build the shop, inventory case and standards file, and Chairish decides what is accepted",
  "Listings written for design lovers comparing style, condition and dimensions, with flaws photographed rather than hidden",
  "Pricing modelled after commission and furniture shipping, so a statement piece is not undone by delivery"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No curation strategy",
    "body": "Applying with unstyled inventory and no shop identity, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Dark, cluttered photography",
    "body": "Pieces shot in storage beside room-styled rival listings."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Missing dimensions",
    "body": "Buyers unable to check fit, enquiries dying at the first question."
  },
  {
    "icon": "fa-solid fa-pen",
    "title": "Vague condition notes",
    "body": "\"Vintage wear\" with no specifics beside flaw-by-flaw rival reports."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing by guesswork",
    "body": "Designer pieces underpriced, ordinary pieces stranded above comparables."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery cost surprises",
    "body": "Shipping revealed late, baskets abandoned at checkout."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Packing that damages pieces",
    "body": "Corners and veneer hurt in transit, ratings paying for it."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns on undisclosed flaws",
    "body": "Wear and repairs discovered on arrival, coming back at seller expense."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Missing era, style and maker terms design lovers actually type."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Refresh-season moments missed",
    "body": "Spring and autumn home seasons arriving with no featured stock ready."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow pieces never re-styled or repriced, cash stuck in storage."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow buyer replies",
    "body": "Questions about condition answered after a similar piece sells."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Chairish Account Management",
    "body": "Shop setup, curation readiness and the weekly trading rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Style, era, dimensions and condition completed piece by piece."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Chairish SEO & Discovery",
    "body": "Keyword research for how design lovers search style, era and maker.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Featured Placement",
    "body": "Sale events and featured visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Home Season Management",
    "body": "Spring refresh, autumn nesting and gift seasons planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Room-styled imagery and flaw photography that proves condition.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Dimension clarity, delivery transparency and trust signals that complete orders.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by style and price band, plus routes across design channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from style and era search behaviour",
      "Comparable price and condition analysis per category",
      "Curation and listing-standard requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with style, era and maker clear",
      "Full dimensions, materials and condition detail",
      "Flaws, repairs and restoration stated plainly",
      "Copy written for shoppers comparing similar pieces"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Inventory grouped by room, style and era",
      "Category placement matched to Chairish architecture",
      "Imagery standards for room comparison",
      "Core versus featured inventory architecture"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by style, era and price band",
      "Returns-reason analysis feeding condition-report fixes",
      "Slow piece re-styling and repricing cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — shop profile, policies and curation standards",
    "Listing maintenance, dimensions and seasonal refreshes included",
    "Pricing and comparable monitoring across design marketplaces"
  ],
  [
    "Buyer message coordination within response expectations",
    "Operational monitoring — delivery performance and ratings",
    "Returns handling and root-cause tracking by piece"
  ],
  [
    "Sale event and featured placement maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from style and era search behaviour",
    "Title optimization with maker, style and form up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and collection structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Seller ratings as a standing visibility input"
  ],
  [
    "Price position against comparable vintage pieces",
    "Seasonal content refreshed ahead of home seasons",
    "Competitor tracking across curated design marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Offer construction by margin and stock age",
    "Featured placements where eligible, tested by category",
    "Room-set pricing that sells pairs and groups"
  ],
  [
    "Campaign timing built around refresh and gift seasons",
    "Room-styled creative and copy for every event",
    "New-inventory support separated from evergreen trading"
  ],
  [
    "Discount depth modelled against delivery and returns",
    "Channel-level budget split across Chairish and other channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and buyer-message monitoring",
    "Listing status — flagged or non-compliant pieces",
    "Response time and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by piece",
    "Stock and sell-through monitoring by style and era",
    "Pricing monitoring against comparable sellers"
  ],
  [
    "Condition-disclosure and dimension maintenance",
    "Home-season calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-hero.webp",
    "alt": "A grey sectional sofa in a bright living room with garden views",
    "title": "Room-styled presentation"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A white curved sofa and sculptural chairs in a bright minimal room",
    "title": "Designer piece styling"
  },
  {
    "img": "/images/fur-acquisition.webp",
    "alt": "An elegant living room with a sofa, sculptural chairs and a gilt-framed portrait",
    "title": "Vintage room schemes"
  },
  {
    "img": "/images/fur-insight-conversion.webp",
    "alt": "Folded fabric swatches in bright colours arranged in rows",
    "title": "Upholstery & fabric detail"
  },
  {
    "img": "/images/etsy-tile-scale.webp",
    "alt": "A yellow tape measure extended on a white background",
    "title": "Dimension accuracy"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A removal truck being loaded with boxed furniture on a city street",
    "title": "Furniture delivery"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "A grey sofa and shelving in a bright living room with garden views",
    "title": "Home lifestyle imagery"
  },
  {
    "img": "/images/usa-ind-home.webp",
    "alt": "A grey sofa beside floor-to-ceiling windows overlooking a city",
    "title": "Apartment room schemes"
  }
];

const creativeLists: string[][] = [
  [
    "Room-styled hero imagery, not storage shots",
    "Flaw and wear close-ups that prevent returns",
    "Scale references beside doors and sofas",
    "Maker labels and stamps photographed"
  ],
  [
    "Colour-accurate imagery across every piece",
    "Seasonal campaign and sale-event creative",
    "Shop presentation maintained to curation standard",
    "Short walkaround clips for statement pieces"
  ]
];

const journeyLabels = [
  "Style search",
  "Piece page",
  "Condition check",
  "Repeat buyer"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable style and era pieces",
      "Rarity and maker stated with evidence",
      "Featured stock beside evergreen inventory"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Dimension and condition clarity",
      "Delivery cost and time kept honest"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive buyer care",
      "Packing that protects fragile finishes",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "New-arrival drops design lovers return for",
      "Style specialisms buyers follow",
      "Condition honesty that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Curation & standards",
  "Catalogue ready",
  "Season launch",
  "Sale event",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Home Calendar",
    "items": [
      "Spring refresh, autumn nesting and gift seasons planned ahead",
      "Inventory built around seasonal room demand",
      "Delivery capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Markdown cadence by piece, not blanket cuts",
      "Price monitoring across design channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for season and sale windows",
      "Imagery and title refresh ahead of peak",
      "New-inventory support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Net margin after commission, delivery and returns",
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
    "body": "Curation readiness, inventory fit, listing quality, pricing, imagery and delivery. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Style keyword research, comparable analysis, plus a margin model with commission and delivery in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around home seasons, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix dimensions, condition reports and photography before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Sale events and featured visibility timed to seasons, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent design channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Curation readiness — shop identity, inventory case and standards file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — dimensions, condition, imagery and titles."
  },
  {
    "goal": "Improve discovery",
    "fit": "Chairish SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win home-refresh season",
    "fit": "Stock, content and sale planning for spring and autumn peaks."
  },
  {
    "goal": "Protect ratings",
    "fit": "Buyer care, packing discipline and delivery promises kept."
  },
  {
    "goal": "Clear slow pieces",
    "fit": "Re-styling, repricing and room-set offers for aged stock."
  },
  {
    "goal": "Expand across design channels",
    "fit": "Multi-channel strategy across Chairish, 1stDibs and your store on one inventory plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-couch",
    "title": "Vintage Design Focus",
    "body": "Shoppers compare style, condition and dimensions, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Chairish; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Dimension Discipline",
    "body": "Measurements and condition treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Season Calendar Discipline",
    "body": "Refresh seasons planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission and delivery — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Chairish alongside 1stDibs and your store, with inventory kept in harmony."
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
    "name": "Juniper Vintage Co.",
    "sub": "Chairish — mid-century furniture",
    "img": "/images/fur-insight-seo.webp",
    "alt": "A spacious living room at dusk with mountain artwork on the wall",
    "gallery": "Juniper room-set rebuild",
    "challenge": "Fine pieces shot in storage, no dimensions, buyers choosing styled rival listings.",
    "services": "Catalogue, imagery and season planning.",
    "strategy": "Room-styled photography, full dimensions and flaw reporting, then featured ahead of spring refresh.",
    "result": "Conversion up, returns down on core lines.",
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
    "name": "Hartwell Antiques",
    "sub": "Chairish — antique decor",
    "img": "/images/jwl-gifting.webp",
    "alt": "Rings and a necklace in a lit glass display case at night",
    "gallery": "Hartwell condition standard",
    "challenge": "Loose condition notes driving returns on antique decor.",
    "services": "Condition reporting, pricing and fulfilment.",
    "strategy": "Standardised flaw photography and grading language, comparable-led repricing.",
    "result": "Returns fell and margin per piece improved.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Higher",
        "label": "Margin/piece"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Studio Fern",
    "sub": "Chairish — designer lighting",
    "img": "/images/fur-acquisition-2.webp",
    "alt": "Fabric and material samples in red, teal and houndstooth",
    "gallery": "Fern seasonal edit",
    "challenge": "Refresh seasons missed because featured stock was never ready.",
    "services": "Campaigns, availability and promotions.",
    "strategy": "Seasonal inventory planning, sale-event timing and delivery transparency.",
    "result": "Steadier seasonal sales and larger baskets.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Season sales"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Higher",
        "label": "Featured sell-through"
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
    <div className="chr-card-head">
      <span className="chr-tile chr-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="chr-list-card">
      <div className="chr-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ChairishSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero chr-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-couch">Chairish Seller Management</Pill>
              <h1>Chairish Seller Management for Vintage &amp; Designer Furniture</h1>
              <p className="lead">Chairish is where vintage, antique and designer furniture finds its next room: a curated marketplace of dealers and design lovers trading one-of-a-kind pieces, decor and art. Shoppers browse by style and era, then interrogate condition, dimensions and delivery. We run dealer shops to that standard — honest condition reporting, room-ready photography and shipping that survives a staircase.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row chr-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Chairish audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="chr-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/fur-insight-retention.webp" alt="An orange sectional sofa in a living room with botanical wallpaper and cushions" width={1920} height={1280} priority />
              </div>
              <div className="chr-hero-stats">
                {heroStats.map((s) => (
                  <div className="chr-hero-stat" key={s.label}>
                    <span className="chr-hero-stat-icon">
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
      <section className="section chr-page">
        <div className="container">
          <div className="chr-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
            <h2>Chairish seller challenges we solve</h2>
            <p className="lead">Chairish rewards curated shops that present pieces like rooms, not storage. Most stalled sellers have a photography, dimension or delivery problem long before price is the issue.</p>
          </div>
          <div className="chr-prob-grid">
            {problems.map((pr) => (
              <article className="chr-prob-card" key={pr.title}>
                <span className="chr-tile chr-tile-orange chr-tile-lg">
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
      <section className="section section-soft chr-page">
        <div className="container">
          <div className="chr-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
            <h2>Our Chairish services</h2>
            <p className="lead">Eight services covering the whole dealer operation. On Chairish, curation, condition honesty and presentation gate everything else, so that is where the work starts.</p>
          </div>
          <div className="chr-services-grid">
            {services.map((sv) => (
              <article className="chr-service-card" key={sv.num}>
                <p className="chr-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="chr-closing">Selling curated design elsewhere too? See <Link href="/1stdibs-seller-management/">1stDibs</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft chr-page">
        <div className="container">
          <div className="chr-head">
            <Pill icon="fa-solid fa-globe" center>Operations</Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Delivery reliability and buyer response speed are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="chr-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Chairish.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section chr-page">
        <div className="container">
          <div className="chr-head">
            <Pill icon="fa-solid fa-box-open" center>Catalog</Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curation review and piece comparison both judge the listing before the buyer does.</p>
          </div>
          <div className="chr-ops-grid">
            {catalogCards.map((c) => (
              <article className="chr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="chr-closing">On the last few shops we took on, most listings had no dimensions. Adding them is usually free enquiries.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft chr-page">
        <div className="container">
          <div className="chr-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>Organic</Pill>
            <h2>Chairish search &amp; organic visibility</h2>
            <p className="lead">Chairish discovery mixes style search, category browsing, featured placement and seasonal demand. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="chr-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  chr-page">
        <div className="container">
          <div className="chr-head">
            <Pill icon="fa-solid fa-bullseye" center>Paid</Pill>
            <h2>Chairish advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Chairish centre on sale events, featured visibility where eligible and seasonal demand. Timing them to home seasons matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="chr-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft chr-page">
        <div className="container">
          <div className="chr-head">
            <Pill icon="fa-solid fa-camera" center>Creative</Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the showroom in vintage comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="chr-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="chr-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="chr-bullets-card">
            <div className="chr-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="chr-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section chr-page chr-navy">
        <div className="container">
          <div className="chr-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Conversion</Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Chairish, condition, dimensions and delivery do much of the selling.</p>
          </div>
          <div className="chr-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="chr-journey-item">
                <h4 className="chr-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right chr-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="chr-conv-grid">
            {conversionCards.map((c) => (
              <article className="chr-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list chr-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="chr-closing chr-closing-navy">A seller who hides flaws once trains design lovers to buy elsewhere. Honest condition reports are worth more than optimistic ones.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  chr-page">
        <div className="container">
          <div className="chr-head">
            <Pill icon="fa-solid fa-shield-halved" center>Health</Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section chr-page">
        <div className="container">
          <div className="chr-head">
            <Pill icon="fa-solid fa-compass" center>Campaigns</Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The home calendar concentrates around spring refresh, autumn nesting and gift seasons. Planning inventory around them decides a large share of the year.</p>
          </div>
          <div className="chr-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="chr-timeline-item">
                <h4 className="chr-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right chr-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="chr-ops-grid">
            {campaignCards.map((c) => (
              <article className="chr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="chr-closing">Peak moments are won on catalogue and delivery preparation, not last-minute price cuts. Treating refresh season as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft chr-page">
        <div className="container">
          <div className="chr-head">
            <Pill icon="fa-solid fa-diagram-project" center>How It Works</Pill>
            <h2>Our Chairish growth process</h2>
            <p className="lead">Six steps. Curation readiness and listing quality sit at the front, because nothing else can start until the shop is accepted and pieces are shoppable.</p>
          </div>
          <div className="chr-steps-grid">
            {steps.map((st) => (
              <article className="chr-step-card" key={st.num}>
                <p className="chr-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="chr-closing">Promoting poorly photographed pieces harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section chr-page">
        <div className="container">
          <div className="chr-head">
            <Pill icon="fa-solid fa-map-location-dot" center>Fit</Pill>
            <h2>Chairish services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="chr-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`chr-compare-row${i % 2 === 1 ? " chr-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft chr-page">
        <div className="container">
          <div className="chr-head">
            <Pill icon="fa-solid fa-award" center>Why Us</Pill>
            <h2>Why choose us for Chairish</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="chr-why-grid">
            {whyUs.map((w) => (
              <article className="chr-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section chr-page">
        <div className="container">
          <div className="chr-head">
            <Pill icon="fa-solid fa-chart-line" center>Proof</Pill>
            <h2>Chairish results &amp; case studies</h2>
            <p className="lead">Three dealers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="chr-case-grid">
            {cases.map((c) => (
              <article className="chr-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="chr-case-sub">{c.sub}</p>
                <Image className="chr-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="chr-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="chr-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="chr-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="chr-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="chr-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="chr-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="chr-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row chr-case-btns">
            <Link className="btn" href="/case-studies/">Read the full case studies</Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section chr-page">
        <div className="container">
          <div className="chr-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>Chairish FAQs</h2>
            <p className="lead">Eight questions that come up in most Chairish conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section chr-page final-cta-blue chr-cta">
        <div className="container">
          <h2>Find out what your inventory could do on Chairish</h2>
          <p className="lead">Book a Chairish audit. We will review curation readiness, listing quality, pricing, imagery, condition reporting and delivery, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row chr-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Chairish audit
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
