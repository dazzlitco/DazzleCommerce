import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Manor Seller Management Agency | Swiss Department Store Marketplace",
  description: "Manor marketplace seller management in Switzerland: curated fashion, beauty and home ranges, CHF pricing, Swiss VAT and customs, German, French and Italian content.",
  alternates: { canonical: "https://dazzlecommerce.com/manor-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/manor-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Manor Seller Management Agency | Swiss Department Store Marketplace",
    description: "Manor marketplace seller management in Switzerland: curated fashion, beauty and home ranges, CHF pricing, Swiss VAT and customs, German, French and Italian content.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Manor Seller Management Agency | Swiss Department Store Marketplace",
    description: "Manor marketplace seller management in Switzerland: curated fashion, beauty and home ranges, CHF pricing, Swiss VAT and customs, German, French and Italian content.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Manor marketplace open to every seller?",
    "a": "No. It is curated around a department-store assortment, and brands are assessed on fit, quality, data and service. We prepare the case; acceptance, categories and timing are Manor's decision and never guaranteed."
  },
  {
    "q": "Is Switzerland just another EU market?",
    "a": "No. Switzerland is outside the EU customs and VAT area, so Swiss VAT registration or collection, import duties, origin and returns handling need their own model. Prices should be clear in CHF, with no surprise charges."
  },
  {
    "q": "Which languages do we need?",
    "a": "German is usually the largest audience, French matters greatly in Romandie, and Italian serves Ticino. What the marketplace requires can vary; we prioritise complete, correct content over thin translation everywhere."
  },
  {
    "q": "Where should stock and returns sit?",
    "a": "Swiss fulfilment or a well-run cross-border model can both work, but delivery times, duty handling and a painless returns route decide reviews. Bulky home lines need separate planning."
  },
  {
    "q": "How do fees generally work?",
    "a": "Commission and any service or campaign costs depend on category and agreement, on top of Swiss VAT, customs, freight and returns. We model CHF margin per line rather than quoting a headline rate."
  },
  {
    "q": "What compliance applies?",
    "a": "Swiss product safety, labelling, textiles, cosmetics, electrical and packaging rules can differ from the EU, and language requirements matter. We map your lines early and flag where Swiss specialist advice is needed."
  },
  {
    "q": "Can we use our EU prices converted to CHF?",
    "a": "Rarely well. Swiss costs, competitor prices and price points differ, and converted prices look accidental. Build a CHF architecture deliberately."
  },
  {
    "q": "Who owns the account and content?",
    "a": "Your business — brand relationship, trilingual catalogue and imagery included, documented for reuse across Swiss channels."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-bag-shopping",
    "value": "Department store",
    "label": "Curated Swiss range"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Selected",
    "label": "Brands, not listings"
  },
  {
    "icon": "fa-solid fa-franc-sign",
    "value": "CHF",
    "label": "Swiss VAT & customs"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "3 languages",
    "label": "German, French, Italian"
  }
];

const heroChecks = [
  "Curated, not open: brand and category fit decide Manor acceptance, and it is never guaranteed",
  "Switzerland treated properly — CHF, Swiss VAT, customs and returns, not an EU copy-paste",
  "German, French and Italian content planned by category and customer, with sizing and safety detail intact"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "EU plan, Swiss flag",
    "body": "VAT, customs and returns assumed away until parcels stop."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Curation underestimated",
    "body": "A marketplace feed sent where a brand case was needed."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "CHF by currency converter",
    "body": "Accidental price points and vanished margin."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "German only, Romandie ignored",
    "body": "French-speaking shoppers left to guess sizing."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Machine-translated care labels",
    "body": "Fabric, ingredients and safety detail mangled."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Returns stranded at border",
    "body": "Buyers asked to solve your customs problem."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Delivery promises borrowed",
    "body": "EU lead times quoted into Switzerland."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Size systems unexplained",
    "body": "Swiss, EU and brand sizing collapsed into one column."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Beauty rules assumed",
    "body": "Cosmetics labelling and claims unchecked for Switzerland."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Home lines, parcel thinking",
    "body": "Furniture and lighting priced without bulky delivery."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Sale calendar copied",
    "body": "Swiss seasons and holidays missed by an EU plan."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Editorial standard missed",
    "body": "Supplier packshots beside department-store imagery."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Manor Account Management",
    "body": "Brand case, category fit and the seasonal trading rhythm if accepted.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Trilingual Catalogue Management",
    "body": "Fashion, beauty and home data complete in the languages you serve."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Manor Discovery",
    "body": "Search and category work in German, French and Italian terms.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Campaigns Where Eligible",
    "body": "Agreed promotions and visibility modelled on CHF margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Swiss Season Planning",
    "body": "Winter sport to Christmas gifting, with cantonal rhythm in mind."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Editorial Photography",
    "body": "Department-store imagery for fabric, finish and scale.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Work",
    "body": "Size confidence, gift readiness and considered attachments.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Swiss Expansion",
    "body": "Language and canton insight, plus Galaxus, ricardo and your own store where fit.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Category and brand-gap analysis against Manor's own range",
      "Swiss competitor and CHF price-point research",
      "Compliance mapping: Swiss safety, labelling, textiles, cosmetics and VAT"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles and attributes natural in each language offered",
      "Size, fit, fabric, ingredients, dimensions and care in full",
      "Delivery, returns and warranty explained without border surprises",
      "Gift, occasion and seasonal context where it helps"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants by size, colour and finish as shoppers filter",
      "Category placement matched to department-store architecture",
      "Core lines separated from seasonal and sale depth",
      "Home dimensions and assembly needs structured, not buried"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through by language, size and price point",
      "Returns reasons feeding size and content fixes",
      "End-of-season markdown with brand equity intact",
      "Translation quality reviewed, not assumed"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Brand relationship, range reviews and seasonal submissions",
    "Availability and Swiss delivery promises kept current",
    "CHF pricing watched against Swiss rivals"
  ],
  [
    "Customer care in the shopper's language where possible",
    "Customs-aware dispatch and bulky-line rules",
    "Returns inside a route buyers actually trust"
  ],
  [
    "Campaign and sale maintenance",
    "Reporting on sell-through, returns and CHF margin",
    "Weekly exceptions: sizes stocking out first"
  ]
];

const organicLists: string[][] = [
  [
    "German, French and Italian search terms researched separately",
    "Attributes complete enough for every filter",
    "Seasonal and occasion language refreshed early"
  ],
  [
    "Correct department and category placement",
    "Editorial imagery earning the click",
    "Ratings protected by size accuracy"
  ],
  [
    "CHF price position, delivery included",
    "Sale and gift moments prepared in advance",
    "Swiss rivals tracked, not EU proxies"
  ]
];

const paidLists: string[][] = [
  [
    "Offers built by margin and stock, not blanket sales",
    "Visibility only where agreement and eligibility allow",
    "Gift bundles and considered attachments"
  ],
  [
    "Timing around Swiss seasons and holidays",
    "Creative localised, not merely translated",
    "New collections launched into editorial moments"
  ],
  [
    "Discount modelled after commission, VAT, customs and returns",
    "Budget split across Manor and Swiss channels",
    "Promotion judged on kept CHF margin"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings and language-specific complaints monitored",
    "Rejected lines investigated by data or compliance cause",
    "Cross-border delivery and customs delays"
  ],
  [
    "Returns by size, language and reason",
    "Seasonal stock age and size curves",
    "CHF and competitor price drift"
  ],
  [
    "Swiss labelling and VAT duties current",
    "Cantonal holiday and peak awareness",
    "Exception reporting a brand team can use"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "A folded shirt with a wallet, glasses, watch and shoe",
    "title": "Fashion detail"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves of blue and white skincare bottles and tubes",
    "title": "Beauty ranges"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tubes, a jar and a patterned perfume bottle from above",
    "title": "Beauty texture"
  },
  {
    "img": "/images/fur-hero.webp",
    "alt": "A grey sectional sofa in a bright room with garden windows",
    "title": "Home & living"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A pale sculptural sofa and chairs in a minimal room",
    "title": "Furniture finish"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold bracelets and rings displayed on stands in a boutique",
    "title": "Jewellery & gifts"
  },
  {
    "img": "/images/jwl-gifting.webp",
    "alt": "A necklace on a bust beside rings in a dark display case",
    "title": "Gift presentation"
  },
  {
    "img": "/images/fsh-conversion.webp",
    "alt": "Two women looking at a phone and card over iced coffee",
    "title": "Swiss shoppers"
  }
];

const creativeLists: string[][] = [
  [
    "Fabric, finish and scale before lifestyle gloss",
    "Size and fit graphics in each language",
    "Ingredients, care and contents visuals",
    "Room-scale imagery for home lines"
  ],
  [
    "Gift and seasonal editorial sets",
    "Colour accuracy across variants",
    "Department-store presentation standards",
    "Short clips for movement, texture and assembly"
  ]
];

const journeyLabels = [
  "Occasion",
  "Range browsed",
  "Size & delivery checked",
  "Next season"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Deliberate CHF price points",
      "Core lines beside seasonal heroes",
      "Sales planned, brand intact"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Editorial imagery and true colour",
      "Size, fabric and dimensions clear",
      "Honest Swiss availability"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "No surprise duties or charges",
      "Returns buyers can actually use",
      "Care in their language"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Collections shoppers return for",
      "Beauty replenishment and home additions",
      "Gifting remembered next year"
    ]
  }
];

const campaignTimeline = [
  "Brand case",
  "Swiss structure",
  "Catalogue ready",
  "Season launch",
  "Peak & sale",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Swiss Calendar",
    "items": [
      "Winter sport, Easter, summer, school, Black Friday and Christmas",
      "Cantonal holidays and delivery cut-offs noted",
      "Stock committed before gift demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Offer Mechanics",
    "items": [
      "Sale depth by line and size curve",
      "Gift bundles with CHF margin inside",
      "Swiss price watching during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Catalogue complete before visibility",
      "Editorial refresh in every language served",
      "New collections inside seasonal moments"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Kept margin after returns and customs",
      "Size-curve quality of sale buyers",
      "Lessons into the next collection"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Fit Audit",
    "body": "Category, brand, CHF margin and Swiss structure reviewed honestly."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Swiss rivals, price points and language demand, with VAT and customs modelled."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "Seasons, languages and fulfilment sequenced with named owners."
  },
  {
    "num": "04",
    "title": "Localise & List",
    "body": "Catalogue, imagery and compliance completed properly."
  },
  {
    "num": "05",
    "title": "Trade the Seasons",
    "body": "Collections and eligible campaigns timed to Switzerland."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Returns and language insight weekly, then more categories or Swiss channels."
  }
];

const fitRows = [
  {
    "goal": "Get curated and launch",
    "fit": "Brand case and Swiss readiness — acceptance never guaranteed."
  },
  {
    "goal": "Fix Swiss delivery",
    "fit": "VAT, customs, fulfilment and returns model rebuilt."
  },
  {
    "goal": "Reach Romandie",
    "fit": "French catalogue and care done properly, Italian where it pays."
  },
  {
    "goal": "Improve full-price sales",
    "fit": "Editorial content, size confidence and CHF architecture."
  },
  {
    "goal": "Win Christmas gifting",
    "fit": "Range, stock and gift content committed in autumn."
  },
  {
    "goal": "Protect ratings",
    "fit": "Delivery promises and returns buyers trust."
  },
  {
    "goal": "Clear seasonal stock",
    "fit": "Sale cadence by size curve, brand equity intact."
  },
  {
    "goal": "Expand in Switzerland",
    "fit": "Manor alongside other Swiss channels on one catalogue."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Switzerland, Specifically",
    "body": "Borders, CHF and languages planned, not assumed away."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "If the brand case is weak, we say so first."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Trilingual Care",
    "body": "Localisation reviewed by meaning, not word count."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Department-Store Standard",
    "body": "Imagery and data that belong beside Manor's range."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Season Discipline",
    "body": "Collections and sales planned on the Swiss year."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Returns Realism",
    "body": "A route buyers trust, costed into margin."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Kept CHF margin by language and line."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Swiss Multi-Channel",
    "body": "One catalogue reusable beyond Manor."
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
    "name": "Fashion brand, illustrative",
    "sub": "Manor — fashion",
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Patterned dresses on rails beneath fashion sketches in a store",
    "gallery": "Size and language reset",
    "challenge": "German-only sizing returning from French-speaking shoppers.",
    "services": "Localisation, catalogue and returns work.",
    "strategy": "French content, size guidance and a trusted returns route.",
    "result": "Fewer size returns in this pattern.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Size returns"
      },
      {
        "value": "Wider",
        "label": "Language reach"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Beauty range, illustrative",
    "sub": "Manor — beauty",
    "img": "/images/uk-ind-beauty.webp",
    "alt": "White and blue skincare bottles on bathroom shelves",
    "gallery": "Swiss-ready beauty",
    "challenge": "EU labels and claims assumed to travel unchanged.",
    "services": "Compliance, content and CHF pricing.",
    "strategy": "Swiss labelling checked, ingredients clear, gift sets built.",
    "result": "Cleaner launch and gift-season sales.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Compliance"
      },
      {
        "value": "Larger",
        "label": "Gift baskets"
      },
      {
        "value": "Healthier",
        "label": "CHF margin"
      }
    ]
  },
  {
    "name": "Home brand, illustrative",
    "sub": "Manor — home",
    "img": "/images/aus-ind-home.webp",
    "alt": "A grey sofa and black coffee table in a sunlit living room",
    "gallery": "Bulky delivery planned",
    "challenge": "Furniture promised like parcels across the border.",
    "services": "Fulfilment, dimensions and seasonal planning.",
    "strategy": "Swiss delivery rules, room-scale imagery, stock before peak.",
    "result": "Fewer delivery complaints in this pattern.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Complaints"
      },
      {
        "value": "Clearer",
        "label": "Lead times"
      },
      {
        "value": "Steadier",
        "label": "Sell-through"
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
    <div className="mnr-card-head">
      <span className="mnr-tile mnr-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mnr-list-card">
      <div className="mnr-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ManorSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mnr-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Manor Seller Management</Pill>
              <h1>Manor Marketplace Seller Management for Brands Entering Switzerland</h1>
              <p className="lead">Manor is a Swiss department-store name, and its marketplace extends that curated world of fashion, beauty, home, sport and gifts rather than opening the doors to everyone. Switzerland is not an EU checkout with a different flag: CHF pricing, Swiss VAT, customs, delivery expectations and German, French and Italian shoppers all need their own plan. We prepare brands for that bar, then trade seasons the way a department store does.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mnr-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Manor audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mnr-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Colourful clothing rails beneath a mezzanine in a fashion store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mnr-hero-stats">
                {heroStats.map((s) => (
                  <div className="mnr-hero-stat" key={s.label}>
                    <span className="mnr-hero-stat-icon">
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
      <section className="section mnr-page">
        <div className="container">
          <div className="mnr-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Manor challenges we solve for curated brands</h2>
            <p className="lead">A range that works in Germany can stall at the Swiss border on duties, language or a delivery promise nobody believes. Most Manor problems begin before the first listing.</p>
          </div>
          <div className="mnr-prob-grid">
            {problems.map((pr) => (
              <article className="mnr-prob-card" key={pr.title}>
                <span className="mnr-tile mnr-tile-orange mnr-tile-lg">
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
      <section className="section section-soft mnr-page">
        <div className="container">
          <div className="mnr-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Manor services</h2>
            <p className="lead">Eight services for a curated Swiss launch: brand case, trilingual catalogue, customs-aware fulfilment and seasonal merchandising.</p>
          </div>
          <div className="mnr-services-grid">
            {services.map((sv) => (
              <article className="mnr-service-card" key={sv.num}>
                <p className="mnr-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mnr-closing">Planning Galaxus, ricardo or your own Swiss store too? See <Link href="/platforms/">all platforms we support</Link> before duplicating work.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mnr-page">
        <div className="container">
          <div className="mnr-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Swiss marketplace account management</h2>
            <p className="lead">Availability, dispatch, returns inside Switzerland and customer care in the shopper's language, run to department-store standards.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mnr-closing">The same discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to Swiss borders and languages.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mnr-page">
        <div className="container">
          <div className="mnr-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Department-store catalogue optimization</h2>
            <p className="lead">Your line sits beside Manor's own buyers' choices. Sizing, fabric, ingredients and dimensions must be complete in every language offered.</p>
          </div>
          <div className="mnr-ops-grid">
            {catalogCards.map((c) => (
              <article className="mnr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mnr-closing">Machine-translated size guidance is a returns policy, not a localisation strategy.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mnr-page">
        <div className="container">
          <div className="mnr-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Manor search &amp; seasonal visibility</h2>
            <p className="lead">Discovery mixes search, category browsing, editorial moments and the sale calendar. Keywords in one language address a fraction of it.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mnr-closing">Marketplace search and Swiss Google differ by language; our web method is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mnr-page">
        <div className="container">
          <div className="mnr-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Manor campaigns &amp; paid growth</h2>
            <p className="lead">Campaign and retail-media options depend on eligibility and agreement. Where available, we time them to Swiss seasons rather than copying an EU plan.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mnr-closing">Our wider paid methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mnr-page">
        <div className="container">
          <div className="mnr-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Editorial content &amp; product creative</h2>
            <p className="lead">Department-store shoppers compare finish and feel. Eight asset types below, in the order fashion, beauty and home buyers use them.</p>
          </div>
          <div className="mnr-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mnr-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mnr-bullets-card">
            <div className="mnr-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mnr-closing">Editorial and packshot standards are covered on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mnr-page mnr-navy">
        <div className="container">
          <div className="mnr-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion beside a department-store range</h2>
            <p className="lead">You do not control checkout, so conversion is price in CHF, delivery clarity, size confidence and trust borrowed carefully from the Manor name.</p>
          </div>
          <div className="mnr-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mnr-journey-item">
                <h4 className="mnr-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mnr-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mnr-conv-grid">
            {conversionCards.map((c) => (
              <article className="mnr-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mnr-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mnr-closing mnr-closing-navy">Swiss shoppers pay for certainty. A clear CHF price and a kept delivery date beat a cheaper parcel stuck in customs.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  mnr-page">
        <div className="container">
          <div className="mnr-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Service, returns &amp; seller performance</h2>
            <p className="lead">Late cross-border parcels and returns that strand at customs damage standing quickly. This layer watches service before reviews do.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section mnr-page">
        <div className="container">
          <div className="mnr-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Swiss seasons, sales &amp; gift peaks</h2>
            <p className="lead">Winter sport, carnival and Easter, summer lakes, back-to-school, Black Friday and Christmas gifting — with cantonal holidays in between.</p>
          </div>
          <div className="mnr-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mnr-timeline-item">
                <h4 className="mnr-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mnr-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mnr-ops-grid">
            {campaignCards.map((c) => (
              <article className="mnr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mnr-closing">Christmas gifting is won in autumn range and stock decisions, not December discounts.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mnr-page">
        <div className="container">
          <div className="mnr-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Manor growth process</h2>
            <p className="lead">Six steps, curation and Swiss structure first. Translating a catalogue before the VAT and returns model works is backwards.</p>
          </div>
          <div className="mnr-steps-grid">
            {steps.map((st) => (
              <article className="mnr-step-card" key={st.num}>
                <p className="mnr-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mnr-closing">Structure first, seasons second. No campaign fixes a returns address buyers do not trust.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mnr-page">
        <div className="container">
          <div className="mnr-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Manor services by business goal</h2>
            <p className="lead">Start from the constraint: acceptance, Swiss fulfilment, language or margin in CHF. Most brands need two of these.</p>
          </div>
          <div className="mnr-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mnr-compare-row${i % 2 === 1 ? " mnr-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mnr-page">
        <div className="container">
          <div className="mnr-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Manor</h2>
            <p className="lead">Eight reasons grounded in Switzerland, not generic marketplace talk. Ask us to show the working.</p>
          </div>
          <div className="mnr-why-grid">
            {whyUs.map((w) => (
              <article className="mnr-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mnr-page">
        <div className="container">
          <div className="mnr-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Manor results &amp; case patterns</h2>
            <p className="lead">Three illustrative engagement patterns for fashion, beauty and home brands — directional outcomes, never guaranteed acceptance or results.</p>
          </div>
          <div className="mnr-case-grid">
            {cases.map((c) => (
              <article className="mnr-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mnr-case-sub">{c.sub}</p>
                <Image className="mnr-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mnr-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mnr-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mnr-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mnr-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mnr-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mnr-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mnr-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mnr-case-btns">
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
      <section className="section mnr-page">
        <div className="container">
          <div className="mnr-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Manor FAQs</h2>
            <p className="lead">Eight questions brands ask about Manor and Switzerland. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mnr-page final-cta-blue mnr-cta">
        <div className="container">
          <h2>Check whether your brand belongs on Manor</h2>
          <p className="lead">Book a Manor audit. We will review category fit, Swiss VAT and customs model, CHF margin, language readiness and returns, and tell you plainly whether Manor should be your first Swiss move.</p>
          <div className="btn-row mnr-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Manor audit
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
