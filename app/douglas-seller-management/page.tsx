import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Douglas Marketplace Seller Management Agency | EU Beauty Growth",
  description: "Douglas marketplace seller management for beauty brands: curated partner application, premium catalogue content, EU cosmetics compliance, VAT, EPR, promotions and gifting peaks.",
  alternates: { canonical: "https://dazzlecommerce.com/douglas-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/douglas-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Douglas Marketplace Seller Management Agency | EU Beauty Growth",
    description: "Douglas marketplace seller management for beauty brands: curated partner application, premium catalogue content, EU cosmetics compliance, VAT, EPR, promotions and gifting peaks.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Douglas Marketplace Seller Management Agency | EU Beauty Growth",
    description: "Douglas marketplace seller management for beauty brands: curated partner application, premium catalogue content, EU cosmetics compliance, VAT, EPR, promotions and gifting peaks.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can any beauty brand sell on the Douglas marketplace?",
    "a": "No. Douglas curates its marketplace partners to protect a premium assortment, reviewing brand, range, pricing, service and compliance. We prepare a credible partner case and catalogue, but acceptance, categories and timing sit entirely with Douglas and are never guaranteed."
  },
  {
    "q": "What is the Douglas marketplace, exactly?",
    "a": "It is the third-party partner programme inside Douglas online shops in markets such as Germany, sitting beside Douglas' own premium beauty range. Approved partners extend the assortment in skincare, fragrance, make-up, hair and wellness, and typically fulfil their own orders to Douglas service standards."
  },
  {
    "q": "What EU cosmetics compliance do we need?",
    "a": "Expect an EU Responsible Person, product notification through the CPNP, a product information file and safety assessment, compliant labelling and language requirements, and claims you can substantiate. Add general product safety duties, packaging EPR registration such as LUCID in Germany, and battery or aerosol rules where relevant. We coordinate the checklist; your Responsible Person owns the legal file."
  },
  {
    "q": "How do VAT and cross-border sales work?",
    "a": "Selling to EU consumers generally means EU VAT, often through the One Stop Shop or local registrations depending on where stock sits, plus EORI and customs handling for non-EU stock. The right structure depends on your warehouse and entity, so we plan it with your tax adviser before launch, not after."
  },
  {
    "q": "What does selling on Douglas cost?",
    "a": "Plan around category-dependent commission under your partner terms, plus fulfilment, shipping, returns, samples and promotional funding. Rates are not one published tariff for everyone, so we model net margin per product on your actual terms before any range is committed."
  },
  {
    "q": "Who fulfils orders and handles returns?",
    "a": "Marketplace partners generally ship their own orders and handle returns to agreed service levels, with hygiene rules shaping what can be resold. Premium packaging, tracking and fast dispatch are part of the product here, not back-office detail."
  },
  {
    "q": "Who owns the Douglas account and catalogue?",
    "a": "You do, always. The partner account, catalogue, ratings and trading history sit with your business. We operate with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Douglas alongside Amazon, Zalando and our own shop?",
    "a": "Yes, with price and assortment discipline. Premium partners protect brand equity by planning which lines, sets and promotions appear where. One catalogue truth, channel roles clear. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gem",
    "value": "Premium",
    "label": "Curated beauty"
  },
  {
    "icon": "fa-solid fa-user-check",
    "value": "Partner-led",
    "label": "Approved brands"
  },
  {
    "icon": "fa-solid fa-flask",
    "value": "Compliant",
    "label": "EU cosmetics rules"
  },
  {
    "icon": "fa-solid fa-gift",
    "value": "Gifting",
    "label": "Seasonal peaks"
  }
];

const heroChecks = [
  "Honest model first: the Douglas marketplace is curated — brand fit, premium presentation and EU compliance decide who trades, and Douglas makes that call",
  "Cosmetics compliance treated as launch work: Responsible Person, CPNP notification, labelling, claims, VAT and packaging EPR in place before stock moves",
  "Catalogue, shade and routine content built for premium beauty shoppers, priced after commission, shipping, samples and returns"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No partner strategy",
    "body": "Applying with a generic deck and no premium fit, compliance or service case."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance discovered late",
    "body": "Responsible Person, CPNP or labelling gaps found after stock is made."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Claims that cannot be proven",
    "body": "Miracle copy that EU cosmetics rules and Douglas will not accept."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Shade and size chaos",
    "body": "Foundations, scents and sizes structured so shoppers cannot choose."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Imagery below premium",
    "body": "Packshots that look discount beside Douglas' own brands."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Ingredients and routines missing",
    "body": "No INCI clarity, skin type or routine guidance where shoppers need it."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Price architecture damage",
    "body": "Marketplace prices undercutting your own shop and retail partners."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Gifting peaks missed",
    "body": "Mother's Day, Christmas and Advent arriving with no sets or stock."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Returns and hygiene unplanned",
    "body": "Opened cosmetics, aerosols and fragile glass with no process."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "EPR and VAT afterthoughts",
    "body": "Packaging registration and tax structure chased after launch."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Samples with no strategy",
    "body": "Sampling spend that never turns into repeat full-size sales."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "No repeat view",
    "body": "No idea which products start routines and which never reorder."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Douglas Partner Management",
    "body": "Application case, range planning and the weekly trading rhythm once approved.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalogue & Content Management",
    "body": "Premium titles, shades, ingredients, routines and imagery to Douglas standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Douglas SEO & Discovery",
    "body": "How beauty shoppers search by concern, ingredient, brand and shade.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaigns and visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Gifting & Season Management",
    "body": "Advent, Christmas, Valentine's and Mother's Day planned with sets ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Premium product, texture, shade and routine creative.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Routine Optimization",
    "body": "Shade clarity, bundles, samples and replenishment that complete routines.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Repeat rate and margin by line, plus a route across EU beauty channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research by concern, ingredient and routine",
      "Competitor range and price analysis in premium beauty",
      "Category, attribute and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Brand, product, size and shade clear in every title",
      "Ingredients, skin or hair type, use and warnings complete",
      "Claims substantiated and labelling language correct",
      "Routine position explained — cleanse, treat, moisturise, protect"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Shades and sizes grouped the way shoppers filter",
      "Sets and refills structured beside single products",
      "Category placement matched to Douglas beauty architecture",
      "Seasonal sets separated from core replenishment lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through and repeat rate by line and shade",
      "Returns-reason analysis feeding content fixes",
      "End-of-season set and stock cadence",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Partner management — application file, range and brand presentation",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing monitoring across EU premium beauty"
  ],
  [
    "Customer service coordination to Douglas standards",
    "Dispatch, tracking and delivery monitoring",
    "Returns and hygiene-process tracking by product"
  ],
  [
    "Promotion and campaign maintenance",
    "Reporting on sell-through, repeat and net margin",
    "Optimization queued weekly by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research by concern and ingredient",
    "Titles with brand, product and size up front",
    "Attributes completed so filters find the product"
  ],
  [
    "Category and shade structure done properly",
    "Imagery quality as the click factor in premium grids",
    "Ratings and reviews as standing trust inputs"
  ],
  [
    "Price position against comparable premium ranges",
    "Seasonal content refreshed before gifting peaks",
    "Competitor tracking across EU beauty retail"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign offers built by margin and stock position",
    "Sponsored visibility where eligible, tested by category",
    "Set and bundle pricing that protects single-line equity"
  ],
  [
    "Timing around Advent, Christmas and Mother's Day",
    "Premium creative for every campaign",
    "Launch support separated from replenishment activity"
  ],
  [
    "Discount depth modelled against commission and returns",
    "Budget split across Douglas and other EU channels",
    "Promotion measured on net margin and repeat, not revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and service-level monitoring",
    "Listing status — rejected, flagged or non-compliant",
    "Dispatch, tracking and delivery performance"
  ],
  [
    "Returns and hygiene outcomes by product",
    "Stock, expiry and batch awareness",
    "Pricing monitoring across premium competitors"
  ],
  [
    "Compliance, labelling and claims maintenance",
    "Gifting and seasonal calendar awareness",
    "Reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "A skincare flat lay with a tube, jade roller, jars and a patterned bottle",
    "title": "Skincare routines"
  },
  {
    "img": "/images/bty-acquisition.webp",
    "alt": "Hands holding an open powder compact with a mirror",
    "title": "Make-up & complexion"
  },
  {
    "img": "/images/bty-conversion.webp",
    "alt": "A pale beauty flat lay with a tube, compact, dropper and jade roller",
    "title": "Texture & tools"
  },
  {
    "img": "/images/jwl-acquisition.webp",
    "alt": "A pearl necklace on a black display bust beside a perfume bottle",
    "title": "Fragrance presentation"
  },
  {
    "img": "/images/bty-insight-conversion.webp",
    "alt": "Dark shelves lined with amber bottles and white tubes",
    "title": "Premium shelf presence"
  },
  {
    "img": "/images/bty-insight-seo.webp",
    "alt": "Skincare bottles on small round tables against a pale wall",
    "title": "Minimal product staging"
  },
  {
    "img": "/images/bty-socialproof.webp",
    "alt": "A woman applying make-up in front of a ring light",
    "title": "Creator & tutorial content"
  },
  {
    "img": "/images/bty-insight-retention.webp",
    "alt": "A beauty gift box with lipstick, nail polish and sachets",
    "title": "Gifting sets"
  }
];

const creativeLists: string[][] = [
  [
    "Premium hero imagery, not just packshots",
    "Texture, swatch and shade-true colour",
    "Size and refill clarity that prevents returns",
    "Routine visuals showing product order"
  ],
  [
    "Ingredient and concern graphics with proven claims",
    "Advent and Christmas gifting creative",
    "Brand presentation held to Douglas premium standard",
    "Short application clips for hero lines"
  ]
];

const journeyLabels = [
  "Concern search",
  "Shade & routine",
  "First purchase",
  "Replenishment"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable premium ranges",
      "Sets and refills that protect equity",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that belongs in premium company",
      "Shade, size and ingredient clarity",
      "Availability honest through gifting peaks"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Compliant claims and labelling",
      "Ratings and responsive service",
      "Returns and hygiene process made clear"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Routines shoppers reorder on cycle",
      "Samples that lead to full-size sales",
      "Seasonal sets that recruit new customers"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Compliance & range",
  "Catalogue ready",
  "Season launch",
  "Gifting peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Beauty Calendar",
    "items": [
      "Valentine's, Mother's Day, summer, Advent and Christmas",
      "Sets built around gifting occasions",
      "Stock and expiry planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Set-led value instead of blanket discounts",
      "Price monitoring across EU channels"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for gifting windows",
      "Imagery and routine content refreshed ahead",
      "New lines introduced inside peak traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after commission, samples and returns",
      "Repeat quality from gifting buyers",
      "Learnings into the next season's range"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Partner readiness, compliance, catalogue, pricing, imagery and fulfilment. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Beauty keyword and competitor research, plus margin models with commission, shipping, samples and returns."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around gifting and replenishment, with named owners."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix compliance, catalogue and creative before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to beauty peaks."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, service and repeat weekly, then more categories or EU channels."
  }
];

const fitRows = [
  {
    "goal": "Get approved as a partner",
    "fit": "Brand-fit case, compliance file and premium catalogue."
  },
  {
    "goal": "Fix compliance before launch",
    "fit": "Responsible Person, CPNP, labelling, VAT and EPR checklist."
  },
  {
    "goal": "Improve discovery",
    "fit": "Douglas SEO by concern and ingredient, attributes complete."
  },
  {
    "goal": "Sell shades without returns",
    "fit": "Shade-true creative and structure shoppers can use."
  },
  {
    "goal": "Win gifting peaks",
    "fit": "Sets, stock and campaigns for Advent and Christmas."
  },
  {
    "goal": "Protect brand equity",
    "fit": "Price and assortment discipline across channels."
  },
  {
    "goal": "Build repeat purchase",
    "fit": "Routines, refills and samples with a job to do."
  },
  {
    "goal": "Expand in EU beauty",
    "fit": "Douglas beside other premium channels on one catalogue."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-globe",
    "title": "Premium Beauty Focus",
    "body": "We build for concern-led, brand-led shoppers, not discount traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Douglas; we prepare you properly and say so first."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Compliance First",
    "body": "Cosmetics, VAT and EPR handled as launch work, not surprises."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, dispatch and returns monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Gifting Calendar Discipline",
    "body": "Advent and Christmas planned quarters ahead."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Repeat rate, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, samples and returns."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Douglas alongside EU beauty and marketplace channels, equity intact."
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
    "name": "Lumière Skin",
    "sub": "Douglas marketplace — skincare",
    "img": "/images/uk-ind-beauty.webp",
    "alt": "Blue and white skincare bottles and jars on bathroom shelves",
    "gallery": "Lumière Skin routine rebuild",
    "challenge": "Strong formulas, unproven claims, no routine content and shades of confusion in sizes.",
    "services": "Compliance, catalogue and creative.",
    "strategy": "Substantiated claims, routine-led listings and premium texture photography.",
    "result": "Conversion and repeat up, with fewer returns.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      }
    ]
  },
  {
    "name": "Atelier Noir",
    "sub": "Douglas marketplace — fragrance & gifting",
    "img": "/images/aus-ind-beauty.webp",
    "alt": "Shelves of blue and white beauty bottles in a bright store",
    "gallery": "Atelier Noir Advent sets",
    "challenge": "Gifting moments missed because sets were never ready in time.",
    "services": "Seasonal range and campaigns.",
    "strategy": "Advent sets planned a quarter out, samples tied to full-size offers.",
    "result": "Gifting sales up without discounting core lines.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Peak sales"
      },
      {
        "value": "Protected",
        "label": "Price equity"
      },
      {
        "value": "More",
        "label": "New customers"
      }
    ]
  },
  {
    "name": "Verde Hair Lab",
    "sub": "Douglas marketplace — haircare",
    "img": "/images/can-ind-beauty.webp",
    "alt": "White shelves stocked with blue and white hair and beauty bottles",
    "gallery": "Verde Hair Lab replenishment",
    "challenge": "One-off purchases, no refills and sampling spend with no follow-through.",
    "services": "Routines, analytics and operations.",
    "strategy": "Hair-type routines, refill structure and sample-to-full-size tracking.",
    "result": "Steadier replenishment and better margin per customer.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Replenishment"
      },
      {
        "value": "Higher",
        "label": "Margin/customer"
      },
      {
        "value": "Lower",
        "label": "Stock age"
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
    <div className="dgl-card-head">
      <span className="dgl-tile dgl-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="dgl-list-card">
      <div className="dgl-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function DouglasSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero dgl-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-wand-magic-sparkles">Douglas Marketplace Seller Management</Pill>
              <h1>Douglas Marketplace Seller Management for Beauty Brands</h1>
              <p className="lead">Douglas is Europe's premium beauty destination, and its marketplace lets approved partners trade inside that trust — beside the brands shoppers already buy for skincare, fragrance, make-up and gifting. It is curated, compliance-heavy and presentation-led: EU cosmetics rules, VAT and packaging duties come before the first order, and premium content decides who sells. We prepare brands for that bar and run the catalogue like a proper beauty concession.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row dgl-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Douglas audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="dgl-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/bty-hero.webp"
                  alt="Blue and white skincare tubes, pumps and dropper bottles on white shelves"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="dgl-hero-stats">
                {heroStats.map((s) => (
                  <div className="dgl-hero-stat" key={s.label}>
                    <span className="dgl-hero-stat-icon">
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
      <section className="section dgl-page">
        <div className="container">
          <div className="dgl-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Douglas marketplace seller challenges we solve</h2>
            <p className="lead">Douglas rewards brands that protect premium equity and arrive compliant. Most stalled partners have a compliance, content or price-architecture problem long before demand is the issue.</p>
          </div>
          <div className="dgl-prob-grid">
            {problems.map((pr) => (
              <article className="dgl-prob-card" key={pr.title}>
                <span className="dgl-tile dgl-tile-orange dgl-tile-lg">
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
      <section className="section section-soft dgl-page">
        <div className="container">
          <div className="dgl-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Douglas marketplace services</h2>
            <p className="lead">Eight services covering the whole partner operation. Approval, compliance and catalogue depth gate everything else, so that is where the work starts.</p>
          </div>
          <div className="dgl-services-grid">
            {services.map((sv) => (
              <article className="dgl-service-card" key={sv.num}>
                <p className="dgl-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="dgl-closing">Selling beauty elsewhere in Europe too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft dgl-page">
        <div className="container">
          <div className="dgl-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in gifting peaks and dispatch reliability are what most often hold a partner back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="dgl-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Douglas.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section dgl-page">
        <div className="container">
          <div className="dgl-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is front-loaded, because curated approval, cosmetics compliance and premium comparison all judge the listing before the shopper does.</p>
          </div>
          <div className="dgl-ops-grid">
            {catalogCards.map((c) => (
              <article className="dgl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dgl-closing">On the last few beauty brands we took on, most listings never explained routine order or skin type. Fixing that is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft dgl-page">
        <div className="container">
          <div className="dgl-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Douglas search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes concern and ingredient search, category browsing, campaigns and gifting edits. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="dgl-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  dgl-page">
        <div className="container">
          <div className="dgl-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Douglas advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on campaigns, gifting edits and sponsored visibility where eligible. Protecting equity matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="dgl-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft dgl-page">
        <div className="container">
          <div className="dgl-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside the world's beauty houses. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="dgl-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="dgl-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="dgl-bullets-card">
            <div className="dgl-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="dgl-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section dgl-page dgl-navy">
        <div className="container">
          <div className="dgl-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means shade clarity, routine guidance, trust and replenishment.</p>
          </div>
          <div className="dgl-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="dgl-journey-item">
                <h4 className="dgl-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dgl-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dgl-conv-grid">
            {conversionCards.map((c) => (
              <article className="dgl-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list dgl-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="dgl-closing dgl-closing-navy">A brand that only trades on discount quietly leaves the premium shelf. Sets, samples and routines are often worth more than deeper cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  dgl-page">
        <div className="container">
          <div className="dgl-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, service levels, expiry and compliance affect trust and partner standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section dgl-page">
        <div className="container">
          <div className="dgl-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Beauty concentrates around Valentine's, Mother's Day, summer, Advent and Christmas. Planning sets and stock around them decides much of the year.</p>
          </div>
          <div className="dgl-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="dgl-timeline-item">
                <h4 className="dgl-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dgl-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dgl-ops-grid">
            {campaignCards.map((c) => (
              <article className="dgl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dgl-closing">Gifting peaks are won quarters ahead, not with last-minute price cuts in December.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft dgl-page">
        <div className="container">
          <div className="dgl-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Douglas marketplace growth process</h2>
            <p className="lead">Six steps. Approval, compliance and catalogue quality first, because nothing starts until Douglas accepts the brand and products are legal to sell.</p>
          </div>
          <div className="dgl-steps-grid">
            {steps.map((st) => (
              <article className="dgl-step-card" key={st.num}>
                <p className="dgl-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="dgl-closing">Promoting a non-compliant or thin catalogue harder is the most common wasted effort here. Foundations first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section dgl-page">
        <div className="container">
          <div className="dgl-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Douglas marketplace services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="dgl-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`dgl-compare-row${i % 2 === 1 ? " dgl-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft dgl-page">
        <div className="container">
          <div className="dgl-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Douglas</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="dgl-why-grid">
            {whyUs.map((w) => (
              <article className="dgl-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section dgl-page">
        <div className="container">
          <div className="dgl-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Douglas marketplace results &amp; case studies</h2>
            <p className="lead">Three beauty brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="dgl-case-grid">
            {cases.map((c) => (
              <article className="dgl-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="dgl-case-sub">{c.sub}</p>
                <Image className="dgl-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="dgl-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="dgl-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="dgl-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="dgl-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="dgl-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="dgl-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="dgl-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row dgl-case-btns">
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
      <section className="section dgl-page">
        <div className="container">
          <div className="dgl-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Douglas Marketplace FAQs</h2>
            <p className="lead">Eight questions that come up in most Douglas conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section dgl-page final-cta-blue dgl-cta">
        <div className="container">
          <h2>Find out what your brand could do on Douglas</h2>
          <p className="lead">Book a Douglas audit. We will review partner readiness, compliance, catalogue quality, pricing, imagery and fulfilment, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row dgl-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Douglas audit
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
