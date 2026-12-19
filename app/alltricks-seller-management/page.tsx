import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Alltricks Marketplace Seller Management Agency | Cycling & Outdoor France",
  description: "Alltricks seller management for cycling and outdoor brands: curated marketplace readiness, bike compatibility and safety data, French content, VAT, EPR and GPSR.",
  alternates: { canonical: "https://dazzlecommerce.com/alltricks-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/alltricks-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Alltricks Marketplace Seller Management Agency | Cycling & Outdoor France",
    description: "Alltricks seller management for cycling and outdoor brands: curated marketplace readiness, bike compatibility and safety data, French content, VAT, EPR and GPSR.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alltricks Marketplace Seller Management Agency | Cycling & Outdoor France",
    description: "Alltricks seller management for cycling and outdoor brands: curated marketplace readiness, bike compatibility and safety data, French content, VAT, EPR and GPSR.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Alltricks open to every seller?",
    "a": "No. It is a curated specialist marketplace, and sellers are assessed on range fit, technical data, safety and service. We prepare the case; acceptance, categories and timing are Alltricks' decision and never guaranteed."
  },
  {
    "q": "Why does compatibility data matter so much?",
    "a": "Because riders filter by standard. Wheel size, axle, speeds, freehub, brake mount and exclusions decide whether you appear at all, then whether the part comes back."
  },
  {
    "q": "Do we need French content?",
    "a": "Yes, proper French. Component terminology is precise, and machine translation that confuses parts costs trust with exactly the shoppers this channel attracts. European expansion may add languages later."
  },
  {
    "q": "What compliance applies in France?",
    "a": "It depends on the line: GPSR and an EU responsible person where required, helmet and PPE standards, e-bike and battery rules, French VAT, EPR/REP registration and identifiers, labelling and consumer law. Evidence before listing."
  },
  {
    "q": "How do fees generally work?",
    "a": "Typically category-dependent commission under your commercial terms, plus freight, returns and promotional investment. We model delivered margin by discipline rather than quoting headline rates we do not control."
  },
  {
    "q": "Who delivers bikes and batteries?",
    "a": "Work to your agreement and plan by product: bulky bikes, hazardous batteries, carrier restrictions and returns inspection for fitted or safety items."
  },
  {
    "q": "Who owns the account and compatibility data?",
    "a": "Your business — relationship, catalogue and standards data included. We document it so it stays an asset."
  },
  {
    "q": "Can you run Decathlon and Amazon France alongside?",
    "a": "Yes, from one governed catalogue and standards set, adapted per channel with consistent safety and pricing discipline."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-bicycle",
    "value": "Cycling & outdoor",
    "label": "Riders who check the spec"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Curated",
    "label": "Selected marketplace sellers"
  },
  {
    "icon": "fa-solid fa-gears",
    "value": "Compatibility",
    "label": "Standards as structured data"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Safety first",
    "label": "Helmets, brakes, batteries"
  }
];

const heroChecks = [
  "Honest model first: Alltricks is a specialist cycling and outdoor retailer with a curated marketplace — range fit and technical credibility decide acceptance, never guaranteed",
  "Compatibility built as data: wheel size, axle and bottom-bracket standards, drivetrain speeds, brake mounts and exclusions, in French",
  "Safety, VAT, EPR/REP and GPSR groundwork evidenced before helmets, brakes or e-bike parts are listed"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Compatibility by adjective",
    "body": "'Universal fit' where riders need axle, mount, speeds and freehub standards."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Exclusions left out",
    "body": "The model years and groupsets a part does not fit, discovered in the workshop."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Helmet standards missing",
    "body": "Certification, size range and retention detail unavailable when asked."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "English feed, French riders",
    "body": "Machine-translated copy that mangles derailleur, cassette and tyre terminology."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Model codes buried",
    "body": "Manufacturer references absent from titles, where specialist search starts."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "E-bike battery surprises",
    "body": "Hazardous-goods, carrier and returns rules found at dispatch, not at listing."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Spring stock in May",
    "body": "Chains, pads and tyres committed after the servicing rush has passed."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Sizing silence",
    "body": "Frame, shoe and clothing sizing without rider measurements or between-size advice."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "No fitting story",
    "body": "Tools, torque, bleed kits or workshop fitting never mentioned."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Returns of fitted parts",
    "body": "No inspection route for brakes and drivetrain parts that have been installed."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Consumables unattached",
    "body": "Tubeless sealant, valves, cables and lube never sold with the main job."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Price against generalists",
    "body": "Competing with general marketplaces instead of on certainty and speed."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Alltricks Account Management",
    "body": "Readiness case, range planning by discipline and the weekly trading rhythm once Alltricks approves you — acceptance is its decision, never guaranteed.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Standards, sizes, model codes, imagery and French descriptions completed for bikes, components, clothing, helmets, nutrition and outdoor kit."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Alltricks SEO & Discovery",
    "body": "Research built on discipline, wheel size, speeds, standards, model codes and French rider vocabulary.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Seasonal campaigns and sponsored visibility where eligible, modelled against margin after returns.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Spring servicing, summer touring, autumn gravel, winter indoor training, sales periods and Christmas planned with stock committed early."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Detail imagery riders can zoom into: tread, mounts, connectors, scale and what is in the box.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Fitment confidence, attachment of consumables and honest availability that complete the job basket.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by discipline and season, plus a route across Decathlon, Amazon France, other cycling retail and your own store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from discipline, wheel size, drivetrain speeds, standards and model codes, in French",
      "Competitor range and price analysis against specialist cycling retail",
      "Compliance mapping: GPSR, helmet and PPE standards where relevant, battery rules, French VAT, EPR/REP identifiers and consumer law"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, model, discipline and the deciding standard up front",
      "Full dimensions, weights, materials, compatibility and exclusions",
      "Fitting requirements, tools, torque and when a workshop is the sensible answer",
      "French copy written by someone who knows a freehub from a freewheel"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped as riders filter — size, width, speeds, colour, left or right",
      "Category placement matched to Alltricks discipline architecture",
      "Wear parts separated from upgrades and complete bikes",
      "Seasonal architecture: core servicing lines versus campaign heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through by discipline, size curve and price band",
      "Returns reasons read as data errors and fed back into attributes",
      "End-of-season markdown and re-presentation for clothing and tyres",
      "Compatibility updates as new model years land"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — readiness file, range by discipline, brand presentation",
    "Catalogue maintenance as standards and model years change",
    "Pricing monitoring against French and European cycling specialists"
  ],
  [
    "Customer questions answered in French, including fitment queries",
    "Pick accuracy on near-identical small parts, battery and bulky-bike dispatch rules",
    "Returns inspection for fitted and safety items, root cause by product"
  ],
  [
    "Promotion and campaign maintenance around the riding season",
    "Reporting on sell-through, wrong-part returns and net margin",
    "Weekly optimisation queue, prioritised by revenue and returns impact"
  ]
];

const organicLists: string[][] = [
  [
    "French search terms for components, standards and disciplines",
    "Model codes and deciding specifications in titles",
    "Attribute completeness, because filters are the shop window"
  ],
  [
    "Correct discipline and category placement",
    "Detail imagery as a click-through factor in technical grids",
    "Reviews from riders who fitted the part"
  ],
  [
    "Delivered price against specialist competitors, not generalists",
    "Content refreshed ahead of spring and indoor season",
    "Competitor tracking across European cycling channels"
  ]
];

const paidLists: string[][] = [
  [
    "Offers built by margin, size curve and stock position",
    "Sponsored placements where eligible, tested by discipline",
    "Job bundles: tyre with sealant and valves, chain with cassette and lube"
  ],
  [
    "Timing to servicing season, summer, sales periods and Christmas",
    "Creative that shows the standard, not just the product",
    "New-season launches separated from evergreen wear parts"
  ],
  [
    "Discount depth modelled with commission, VAT, freight and returns",
    "Budget split across Alltricks and adjacent channels",
    "Promotion judged on net margin and return rate together"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings and fitment complaints monitored weekly",
    "Rejected, flagged or non-compliant listings cleared fast",
    "Dispatch and delivery performance, weekend deadlines included"
  ],
  [
    "Returns by cause: wrong standard, wrong size, damaged, changed mind",
    "Stock cover on wear parts by season",
    "Price position against European specialists"
  ],
  [
    "Compliance upkeep: GPSR, PPE and helmet evidence, battery rules, VAT, EPR/REP",
    "Race, weather and sales calendar awareness",
    "Exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/sft-acquisition.webp",
    "alt": "A grey running shoe striking asphalt beside a yellow road line",
    "title": "Footwear in use"
  },
  {
    "img": "/images/sft-acquisition-2.webp",
    "alt": "A pair of blue and grey trainers with orange soles on a white background",
    "title": "Clean product pairs"
  },
  {
    "img": "/images/sft-insight-retention.webp",
    "alt": "Runners in colourful kit training together in a sunlit hall",
    "title": "Kit on real athletes"
  },
  {
    "img": "/images/sft-community.webp",
    "alt": "Five women lifting small dumbbells overhead in a bright gym",
    "title": "Training ranges"
  },
  {
    "img": "/images/sft-merchandising.webp",
    "alt": "Black dumbbells and an orange resistance band laid on weathered wood",
    "title": "Accessories flat lays"
  },
  {
    "img": "/images/portfolio-fitness-gear.webp",
    "alt": "Hands gripping hexagonal dumbbells on a rack",
    "title": "Detail riders zoom into"
  },
  {
    "img": "/images/sft-insight-conversion.webp",
    "alt": "Weight plates and dumbbells on a red gym floor",
    "title": "Indoor season"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a white van",
    "title": "Delivery & returns"
  }
];

const creativeLists: string[][] = [
  [
    "Mount, connector, tread and sidewall close-ups, not only hero shots",
    "Size and standard graphics that prevent wrong-part returns",
    "What's-in-the-box visuals for kits and groupsets",
    "Scale references for small parts riders cannot judge"
  ],
  [
    "Colour-accurate clothing and frame imagery",
    "French annotations on technical graphics",
    "Seasonal creative for spring, summer and indoor training",
    "Short fitting clips where installation decides the sale"
  ]
];

const journeyLabels = [
  "Broken or worn part",
  "Standard check",
  "Delivery before the ride",
  "Next service"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Delivered price against specialist ranges",
      "Wear parts, upgrades and heroes given distinct roles",
      "Sales depth planned around season, not panic"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives a rider zooming in",
      "Standards, sizes and exclusions above the fold",
      "Stock honesty on fast-moving consumables"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Safety standards and warranty stated plainly",
      "Fitting difficulty told straight, workshop included",
      "Returns route visible before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Servicing intervals customers return for",
      "Chains, pads, sealant, lube and cables attached",
      "Habit built on availability and certainty"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Spring launch",
  "Peak season",
  "Indoor winter"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Cycling Calendar",
    "items": [
      "Spring servicing, summer touring, autumn gravel, winter indoor, sales and Christmas",
      "Ranges committed a season ahead of riders",
      "Carrier capacity for bikes and batteries planned, not assumed"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offers with modelled net margin by discipline",
      "Markdown by size curve, not blanket cuts",
      "Price monitoring across European specialists during sales"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for servicing and event windows",
      "Titles and imagery refreshed before spring",
      "New model years supported inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after commission, VAT, freight and returns",
      "Wrong-part return rate by category",
      "Learnings fed into next season's size curves"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Category fit, standards data, French content, safety evidence, pricing and fulfilment. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Rider search research, specialist competitor analysis and a margin model with commission, VAT, freight, batteries and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around servicing, summer, gravel, indoor training and sales periods, with named owners."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix compatibility, French copy and imagery before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns timed to weather and season, scaled into real demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Fitment complaints, delivery and returns watched weekly, then more disciplines or adjacent European channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Readiness case and compliance file: GPSR, helmet and PPE evidence, battery rules, French VAT and EPR/REP. Acceptance never guaranteed."
  },
  {
    "goal": "Stop wrong-part returns",
    "fit": "Structured standards, exclusions and fitting notes in French."
  },
  {
    "goal": "Be findable by specification",
    "fit": "Alltricks SEO, model codes and complete filter attributes."
  },
  {
    "goal": "Sell the whole job",
    "fit": "Consumables and tools attached to tyres, brakes and drivetrain."
  },
  {
    "goal": "Win spring",
    "fit": "Wear-parts stock and content committed in winter."
  },
  {
    "goal": "Protect specialist ratings",
    "fit": "Fast French answers, pick accuracy and honest lead times."
  },
  {
    "goal": "Clear last season",
    "fit": "Size-curve markdowns for clothing, shoes and tyres."
  },
  {
    "goal": "Expand in Europe",
    "fit": "Alltricks alongside Decathlon, Amazon France, cycling specialists and your own store on one catalogue."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Riders, Not Traffic",
    "body": "Alltricks customers arrive with a bike and a standard; we build listings that answer both."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Curated acceptance and safety evidence are real gates; we say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Standards Discipline",
    "body": "Compatibility treated as structured data with exclusions, not marketing copy."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Fitment complaints are read weekly and fixed at the attribute, not apologised for."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Season Discipline",
    "body": "Spring is planned in winter, indoor season in summer."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, size curves and return causes drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, VAT, freight and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Specialist and generalist channels run from one governed catalogue, adapted per channel."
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
    "name": "Components brand",
    "sub": "Alltricks — drivetrain & braking",
    "img": "/images/sft-hero.webp",
    "alt": "A group exercise class holding green resistance bands overhead in a dark gym",
    "gallery": "Compatibility rebuild",
    "challenge": "Good parts returned because speeds, freehub and mounts lived in a vague description.",
    "services": "Catalogue, standards data and French content.",
    "strategy": "Structured compatibility, exclusions stated, consumables attached to each job.",
    "result": "Fewer wrong-part returns and larger servicing baskets.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Wrong-part returns"
      },
      {
        "value": "Larger",
        "label": "Job baskets"
      },
      {
        "value": "Higher",
        "label": "Conversion"
      }
    ]
  },
  {
    "name": "Cycling clothing seller",
    "sub": "Alltricks — apparel & shoes",
    "img": "/images/ind-ind-sports.webp",
    "alt": "A group training with dumbbells on mats in a bright gym",
    "gallery": "Sizing and season reset",
    "challenge": "Sizing copied from a generalist feed, stock arriving after spring.",
    "services": "Product data, size guidance and seasonal planning.",
    "strategy": "Rider measurements, between-size advice and stock committed in winter.",
    "result": "Steadier sell-through and fewer size returns.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Size returns"
      },
      {
        "value": "Earlier",
        "label": "Season readiness"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Outdoor and training range",
    "sub": "Alltricks — outdoor & indoor",
    "img": "/images/tvv-warehouse.webp",
    "alt": "A woman with a clipboard checking boxes beside warehouse shelving",
    "gallery": "Winter readiness",
    "challenge": "Indoor training treated as an afterthought once summer ended.",
    "services": "Forecasting, fulfilment and campaign planning.",
    "strategy": "Indoor range, content and carrier rules ready before the weather turned.",
    "result": "Availability when riders moved indoors.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Stockouts"
      },
      {
        "value": "Clearer",
        "label": "Lead times"
      },
      {
        "value": "Healthier",
        "label": "Net margin"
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
    <div className="alt-card-head">
      <span className="alt-tile alt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="alt-list-card">
      <div className="alt-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function AlltricksSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero alt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Alltricks Seller Management</Pill>
              <h1>Alltricks Marketplace Seller Management for Cycling &amp; Outdoor Brands</h1>
              <p className="lead">Alltricks shoppers are not browsing for a generic bike part. They know their wheel size, their groupset and probably their hub standard, and they came to a French cycling and outdoor specialist because a generalist marketplace could not answer the question. That makes your product data the sales pitch: the right standard, stated plainly, in French, with the exclusions as clear as the fit. We build that catalogue, the compliance file behind it and the season around it.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row alt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Alltricks audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="alt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/sft-insight-seo.webp"
                  alt="A man in grey sportswear running along a city street past stone buildings"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="alt-hero-stats">
                {heroStats.map((s) => (
                  <div className="alt-hero-stat" key={s.label}>
                    <span className="alt-hero-stat-icon">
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
      <section className="section alt-page">
        <div className="container">
          <div className="alt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Alltricks seller challenges we solve</h2>
            <p className="lead">On Alltricks the expensive mistake is technical, not commercial. A cassette with the wrong freehub, a helmet without its standard, or a tyre listed without width and casing will be found out by riders long before a discount can save it.</p>
          </div>
          <div className="alt-prob-grid">
            {problems.map((pr) => (
              <article className="alt-prob-card" key={pr.title}>
                <span className="alt-tile alt-tile-orange alt-tile-lg">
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
      <section className="section section-soft alt-page">
        <div className="container">
          <div className="alt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Alltricks services</h2>
            <p className="lead">Eight services for a specialist channel: getting accepted, getting the standards right, and then trading the cycling season rather than the retail calendar.</p>
          </div>
          <div className="alt-services-grid">
            {services.map((sv) => (
              <article className="alt-service-card" key={sv.num}>
                <p className="alt-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="alt-closing">Selling elsewhere in France and Europe too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft alt-page">
        <div className="container">
          <div className="alt-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">Cycling operations run on small, urgent, easy-to-confuse parts. Pick accuracy, honest stock on wear items and fast answers in French matter more than a polished storefront.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="alt-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Alltricks.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section alt-page">
        <div className="container">
          <div className="alt-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">The catalogue is where Alltricks is won. Riders filter by discipline, size and standard, so a missing attribute does not lower your ranking — it removes you from the shortlist entirely.</p>
          </div>
          <div className="alt-ops-grid">
            {catalogCards.map((c) => (
              <article className="alt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="alt-closing">Most cycling feeds we review describe the product and skip the bike it fits. Adding standards, exclusions and fitting notes in French is usually the cheapest conversion work available.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft alt-page">
        <div className="container">
          <div className="alt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Alltricks search &amp; organic visibility</h2>
            <p className="lead">Discovery here is specification-led: discipline, wheel size, speeds, brand and model codes. We write for how riders search, including the French terms they actually type.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="alt-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  alt-page">
        <div className="container">
          <div className="alt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Alltricks advertising &amp; paid growth</h2>
            <p className="lead">Promotional levers centre on seasonal events, sale periods and sponsored visibility where eligible. In cycling, timing to weather and race season beats spending into January.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="alt-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft alt-page">
        <div className="container">
          <div className="alt-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Riders zoom in. Tread, sidewall, mount, connector and scale have to survive inspection beside specialist ranges. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="alt-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="alt-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="alt-bullets-card">
            <div className="alt-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="alt-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section alt-page alt-navy">
        <div className="container">
          <div className="alt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so conversion is confidence: this fits my bike, it is safe, it arrives before the weekend, and I can return it if my standard was wrong.</p>
          </div>
          <div className="alt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="alt-journey-item">
                <h4 className="alt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right alt-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="alt-conv-grid">
            {conversionCards.map((c) => (
              <article className="alt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list alt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="alt-closing alt-closing-navy">Discounting wear parts all year teaches riders to stockpile in sales. Being the listing that is unambiguously right, in stock and quick is worth more than being cheapest on a part nobody is sure about.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  alt-page">
        <div className="container">
          <div className="alt-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">Ratings on a specialist site are written by people who fitted the part themselves. We watch fitment complaints, dispatch and returns weekly, because one wrong-standard review outweighs ten happy ones.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section alt-page">
        <div className="container">
          <div className="alt-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The year runs from spring servicing and the first long rides through summer touring, autumn gravel and mud, winter indoor training and Christmas. Stock and content have to move a season ahead of the rider.</p>
          </div>
          <div className="alt-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="alt-timeline-item">
                <h4 className="alt-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right alt-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="alt-ops-grid">
            {campaignCards.map((c) => (
              <article className="alt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="alt-closing">Spring is lost in February, when chains, cassettes, tyres and brake pads should already be committed. Last-minute price cuts cannot fix an empty wear-parts shelf.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft alt-page">
        <div className="container">
          <div className="alt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Alltricks growth process</h2>
            <p className="lead">Six steps, with acceptance, standards data and safety evidence first — nothing trades until the range is approved, compliant and findable by specification.</p>
          </div>
          <div className="alt-steps-grid">
            {steps.map((st) => (
              <article className="alt-step-card" key={st.num}>
                <p className="alt-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="alt-closing">Promoting a catalogue riders cannot filter is wasted spend. Standards, French copy and stock come before campaigns.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section alt-page">
        <div className="container">
          <div className="alt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Alltricks services by business goal</h2>
            <p className="lead">Start from the outcome: fewer wrong-part returns, a credible launch, or a season that does not stock out in April.</p>
          </div>
          <div className="alt-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`alt-compare-row${i % 2 === 1 ? " alt-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft alt-page">
        <div className="container">
          <div className="alt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Alltricks</h2>
            <p className="lead">Eight reasons you can check rather than take on trust, starting with whether we can read a compatibility chart.</p>
          </div>
          <div className="alt-why-grid">
            {whyUs.map((w) => (
              <article className="alt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section alt-page">
        <div className="container">
          <div className="alt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Alltricks results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for components, clothing and outdoor kit in France and Europe — directional outcomes, not guaranteed results, and not named client claims. Full write-ups on the case studies page.</p>
          </div>
          <div className="alt-case-grid">
            {cases.map((c) => (
              <article className="alt-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="alt-case-sub">{c.sub}</p>
                <Image className="alt-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="alt-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="alt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="alt-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="alt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="alt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="alt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="alt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row alt-case-btns">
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
      <section className="section alt-page">
        <div className="container">
          <div className="alt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Alltricks FAQs</h2>
            <p className="lead">Eight questions that come up in most Alltricks conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section alt-page final-cta-blue alt-cta">
        <div className="container">
          <h2>Find out what your brand could do on Alltricks</h2>
          <p className="lead">Book an Alltricks audit. We will review category fit, compatibility data, French content, safety evidence, pricing and fulfilment, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row alt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Alltricks audit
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
