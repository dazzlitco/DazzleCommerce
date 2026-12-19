import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Bricomarché Marketplace Seller Management Agency | DIY & Garden France",
  description: "Bricomarché seller management in France: curated DIY and garden ranges, project and compatibility data, bulky and hazardous delivery, French content, VAT, EPR and GPSR.",
  alternates: { canonical: "https://dazzlecommerce.com/bricomarche-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/bricomarche-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Bricomarché Marketplace Seller Management Agency | DIY & Garden France",
    description: "Bricomarché seller management in France: curated DIY and garden ranges, project and compatibility data, bulky and hazardous delivery, French content, VAT, EPR and GPSR.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bricomarché Marketplace Seller Management Agency | DIY & Garden France",
    description: "Bricomarché seller management in France: curated DIY and garden ranges, project and compatibility data, bulky and hazardous delivery, French content, VAT, EPR and GPSR.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Bricomarché's marketplace open to everyone?",
    "a": "No. It is curated around DIY, garden and the home, and sellers are assessed on range fit, specifications, safety and delivery. We prepare the case; acceptance and timing are Bricomarché's decision and never guaranteed."
  },
  {
    "q": "How do bulky and hazardous lines ship?",
    "a": "Plan per product: palletised and long goods, tail-lift and access, and carrier restrictions for paint, solvents, gas and batteries. Those costs and rules belong in the listing and margin before launch."
  },
  {
    "q": "What makes DIY listings convert?",
    "a": "Coverage, dimensions, compatibility, power platform, preparation and safety detail, plus what else the job needs — in French."
  },
  {
    "q": "What compliance applies in France?",
    "a": "GPSR and an EU responsible person where required, PPE standards, chemical labelling and safety data where relevant, EPR/REP by stream, battery rules, French VAT and consumer law."
  },
  {
    "q": "How do fees generally work?",
    "a": "Typically category-dependent commission under your commercial terms, plus bulky freight, damage, returns and promotional investment. We model delivered margin, not headline rates."
  },
  {
    "q": "Do we need French content and advice?",
    "a": "Yes. Project vocabulary, manuals where required and customer questions will be in French, often mid-job."
  },
  {
    "q": "Who owns the account and catalogue?",
    "a": "Your business — relationship, catalogue and specification data included."
  },
  {
    "q": "Can you run Leroy Merlin, ManoMano and Castorama alongside?",
    "a": "Yes, from one governed catalogue, with delivery promises adapted honestly per channel."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-screwdriver-wrench",
    "value": "DIY & garden",
    "label": "Projects, not products"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Curated",
    "label": "Selected marketplace sellers"
  },
  {
    "icon": "fa-solid fa-ruler",
    "value": "Specifications",
    "label": "Sizes, power, coverage"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Bulky & hazardous",
    "label": "Planned, not discovered"
  }
];

const heroChecks = [
  "Honest model first: Bricomarché curates its marketplace around DIY, garden and the home — project fit, safety and delivery capability decide acceptance, never guaranteed",
  "Listings built around the job: coverage, compatibility, power, dimensions and what else the project needs, in French",
  "Bulky and hazardous delivery, French VAT, EPR/REP, GPSR and chemical labelling costed before a line is listed"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Coverage never stated",
    "body": "Paint and flooring sold without square metres per unit."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Fittings by photograph",
    "body": "Threads, diameters and compatibility left to guesswork."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Hazardous goods surprised",
    "body": "Paint, solvents, gas and batteries stopped at dispatch."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Panels promised as parcels",
    "body": "Bulky, palletised lines priced without tail-lift reality."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Power source vague",
    "body": "Battery platform, voltage and charger inclusion unclear."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "English feed, French projects",
    "body": "Copy that cannot handle chevilles, lasure or parpaings."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Spring stock in April",
    "body": "Garden and terrace ranges committed after the first warm weekend."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Safety detail missing",
    "body": "PPE standards, chemical labelling and warnings incomplete."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Job quantities unhelped",
    "body": "No calculators, pack logic or waste allowance guidance."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Damage on long goods",
    "body": "Boards, rails and glass packaged like soft goods."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Consumables unattached",
    "body": "Screws, plugs, blades, brushes and sealant never sold with the job."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Advice gap ignored",
    "body": "No fitting, preparation or when-to-call-a-pro guidance."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Bricomarché Account Management",
    "body": "Readiness case, range planning by project and the weekly trading rhythm once Bricomarché approves you — acceptance is its decision, never guaranteed.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Specifications, coverage, compatibility, imagery and delivery detail in French for tools, garden, paint, flooring, heating and outdoor living."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Bricomarché SEO & Discovery",
    "body": "Research built on French project search, fittings, sizes, materials and power platforms.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Spring, renovation and sales campaigns where eligible, modelled after bulky freight.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Spring garden, summer outdoor, autumn insulation and heating, winter repairs and sales planned with capacity booked."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "In-situ, scale and fitting imagery that replaces the aisle and the adviser.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Project calculators, pack logic and consumable attachment that finish the job.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by project and season, plus a route across Leroy Merlin, ManoMano, Castorama, Amazon France and your own store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "French project and fitting keyword research",
      "Competitor analysis in French DIY and garden retail",
      "Compliance mapping: GPSR, PPE and chemical labelling, EPR/REP by stream, battery and hazardous rules, French VAT"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with product, size, material and use in French",
      "Coverage, dimensions, power, compatibility and exclusions",
      "Preparation, fitting, safety and delivery scope up front",
      "Copy written for a project, not a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped as shoppers filter — size, material, colour, pack, platform",
      "Category placement matched to Bricomarché project architecture",
      "Core repair lines separated from seasonal heroes",
      "Pack and pallet logic made explicit"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through by project, season and region",
      "Damage and returns causes feeding packaging fixes",
      "End-of-season markdown for garden and outdoor",
      "Specification updates as platforms and fittings change"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — readiness file, range by project, brand presentation",
    "Catalogue maintenance and seasonal refreshes",
    "Delivered-price monitoring across French DIY retail"
  ],
  [
    "Customer questions in French, project advice included",
    "Palletised, long-goods and hazardous dispatch rules that actually ship",
    "Damage claims and bulky returns tracked by product"
  ],
  [
    "Promotion maintenance around spring and renovation waves",
    "Reporting on sell-through, damage and net margin after freight",
    "Weekly optimisation queue, project-stoppers first"
  ]
];

const organicLists: string[][] = [
  [
    "French project, fitting and material search terms",
    "Size, coverage and platform in titles",
    "Attribute completeness for DIY filters"
  ],
  [
    "Project and category placement done properly",
    "In-situ imagery as a click-through factor",
    "Reviews written after the job is finished"
  ],
  [
    "Delivered price, pallet charges included in the comparison",
    "Content refreshed ahead of spring and heating season",
    "Competitor tracking across French DIY channels"
  ]
];

const paidLists: string[][] = [
  [
    "Offers built by margin, pack size and delivery capacity",
    "Sponsored placements where eligible, tested by project",
    "Job bundles: fixings, blades, brushes, sealant and PPE attached"
  ],
  [
    "Timing to spring garden, renovation, heating and sales",
    "Finished-job creative for every event",
    "Seasonal launches separated from evergreen repairs"
  ],
  [
    "Discount depth modelled with commission, VAT, pallet freight and damage",
    "Budget split across Bricomarché and adjacent channels",
    "Promotion judged after bulky returns"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, damage and compatibility complaints weekly",
    "Rejected, restricted or non-compliant listings",
    "Dispatch and appointment performance, weekends included"
  ],
  [
    "Returns by cause: wrong fitting, short quantity, damage, hazard",
    "Stock cover by project and season",
    "Delivered-price position in France"
  ],
  [
    "Compliance upkeep: GPSR, PPE, chemicals, EPR/REP, VAT",
    "Weather and renovation calendar awareness",
    "Exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/b2b-insight-growth.webp",
    "alt": "An orange forklift in a bright warehouse with pallet racking",
    "title": "Palletised ranges"
  },
  {
    "img": "/images/tvv-warehouse.webp",
    "alt": "A woman with a clipboard checking boxes beside warehouse shelving",
    "title": "Stock accuracy"
  },
  {
    "img": "/images/1688-tile-packaging.webp",
    "alt": "Dark warehouse racking stacked with shrink-wrapped cartons",
    "title": "Bulky storage"
  },
  {
    "img": "/images/b2b-capabilities.webp",
    "alt": "Cardboard boxes, flat packs and packaging rolls on pallets",
    "title": "Pack and pallet logic"
  },
  {
    "img": "/images/elc-insight-conversion.webp",
    "alt": "Shelves of boxed light bulbs and plugs in a store aisle",
    "title": "Electrical aisles"
  },
  {
    "img": "/images/squarespace-case-ora.webp",
    "alt": "Wooden shelving with plants and a tan leather armchair in a bright room",
    "title": "Finished rooms"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A man unloading boxed goods from a truck on a city street",
    "title": "Bulky delivery"
  },
  {
    "img": "/images/international-ecommerce-expansion-marketplace-eu-warehouse.webp",
    "alt": "A long warehouse aisle lined with boxed stock on tall racking",
    "title": "Seasonal depth"
  }
];

const creativeLists: string[][] = [
  [
    "Finished-job and in-situ imagery, not only packshots",
    "Coverage, dimension and fitting graphics",
    "What's-in-the-box, charger and fixings included or not",
    "Scale references for panels, boards and machines"
  ],
  [
    "French annotations on technical graphics",
    "Preparation and fitting sequences",
    "Safety and PPE shown, not just mentioned",
    "Seasonal creative for garden, terrace and heating"
  ]
];

const journeyLabels = [
  "Project planned",
  "Quantity calculated",
  "Delivery before the weekend",
  "Next job"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Delivered price including pallet charges",
      "Repair core beside seasonal heroes",
      "Promotion depth planned with capacity"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "In-situ imagery and clear specifications",
      "Coverage, fitting and platform clarity",
      "Stock honesty in spring"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Safety, labelling and warranty stated",
      "Delivery scope and access explained",
      "Bulky returns route visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Projects customers come back for",
      "Fixings, blades, brushes and PPE attached",
      "Trust built on finished jobs"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Spring launch",
  "Project peak",
  "Heating season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "French DIY Calendar",
    "items": [
      "Spring garden, summer outdoor, autumn insulation and heating, winter repairs, sales",
      "Ranges committed ahead of weather",
      "Pallet and hazardous capacity booked against peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offers with margin after bulky freight and damage",
      "Markdown by project and pack, not blanket cuts",
      "Delivered-price monitoring during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for project windows",
      "Titles and imagery refreshed before spring",
      "New platforms supported inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after commission, VAT, freight and returns",
      "Damage and wrong-fitting rates by product",
      "Learnings fed into the next season"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Category fit, specifications, French content, hazardous and bulky rules, pricing and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "French project research, competitor analysis and a margin model with pallet freight, damage and returns."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around garden, outdoor, insulation, heating and sales, with named owners."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix coverage, compatibility and delivery information before promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns timed to weather and weekends, within real capacity."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Damage, complaints and returns watched weekly, then adjacent DIY channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Readiness case and compliance file: GPSR, PPE and chemical labelling, EPR/REP, French VAT. Acceptance never guaranteed."
  },
  {
    "goal": "Stop wrong-fitting returns",
    "fit": "Threads, diameters, platforms and exclusions as data."
  },
  {
    "goal": "Sell the whole project",
    "fit": "Coverage logic plus fixings, consumables and PPE attached."
  },
  {
    "goal": "Ship bulky profitably",
    "fit": "Pallet, long-goods and hazardous models costed per line."
  },
  {
    "goal": "Win spring",
    "fit": "Garden stock and capacity committed in winter."
  },
  {
    "goal": "Protect ratings",
    "fit": "Project deadlines kept, damage handled fast."
  },
  {
    "goal": "Clear seasonal stock",
    "fit": "Garden and outdoor markdowns by pack and region."
  },
  {
    "goal": "Expand in France",
    "fit": "Bricomarché alongside Leroy Merlin, ManoMano, Castorama and Amazon France."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Projects, Not Products",
    "body": "Bricomarché shoppers finish terraces and repairs; we build listings around the job."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Curated acceptance, hazardous and bulky rules are real gates; we say so first."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Specification Discipline",
    "body": "Coverage, fittings and platforms treated as conversion work."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Damage and missed weekends monitored like sales."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Spring planned in winter, heating in summer."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, damage and return causes drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after pallet freight, damage and returns."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "One governed DIY catalogue across French channels."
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
    "name": "Garden and terrace brand",
    "sub": "Bricomarché — garden",
    "img": "/images/ecommerce-management-hero.webp",
    "alt": "A dark warehouse aisle of tall racking and boxed stock",
    "gallery": "Spring capacity reset",
    "challenge": "Garden lines stocked after the first warm weekend, pallets unbooked.",
    "services": "Forecasting, fulfilment and campaign planning.",
    "strategy": "Stock and bulky capacity committed in winter, coverage data completed.",
    "result": "Availability when projects actually started.",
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
        "value": "Higher",
        "label": "Conversion"
      }
    ]
  },
  {
    "name": "Tools and fixings seller",
    "sub": "Bricomarché — tools",
    "img": "/images/ind-ind-home.webp",
    "alt": "A cream sofa and armchair in a bright living room with large windows",
    "gallery": "Compatibility rebuild",
    "challenge": "Battery platforms and fittings left to photographs.",
    "services": "Catalogue, specifications and French content.",
    "strategy": "Platforms, threads and exclusions as data, consumables attached.",
    "result": "Fewer wrong-fitting returns and larger job baskets.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Wrong-fitting returns"
      },
      {
        "value": "Larger",
        "label": "Job baskets"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Paint and home improvement range",
    "sub": "Bricomarché — renovation",
    "img": "/images/ind-journey-deliver.webp",
    "alt": "A courier handing stacked parcels to a customer at her front door",
    "gallery": "Hazardous delivery model",
    "challenge": "Paint and solvents stopped at dispatch, coverage never stated.",
    "services": "Compliance, fulfilment and product data.",
    "strategy": "Hazardous carrier rules, labelling and square-metre logic on every line.",
    "result": "Orders that shipped legally and finished the room.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Dispatch failures"
      },
      {
        "value": "Clearer",
        "label": "Coverage"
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
    <div className="brm-card-head">
      <span className="brm-tile brm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="brm-list-card">
      <div className="brm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BricomarcheSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero brm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Bricomarché Seller Management</Pill>
              <h1>Bricomarché Marketplace Seller Management for DIY &amp; Garden Brands</h1>
              <p className="lead">Nobody buys a tin of paint, a drill bit or a fence panel for its own sake. Bricomarché shoppers, often outside the big cities and mid-project, are buying a finished terrace, a repaired shutter or a garden ready for summer — and they need coverage, compatibility and honest delivery dates more than adjectives. We build the project-led French catalogue, the bulky and hazardous fulfilment behind it, and the season around renovation and the garden.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row brm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Bricomarché audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="brm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/alibaba-tile-quality.webp"
                  alt="A man with a clipboard checking stocked warehouse shelving"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="brm-hero-stats">
                {heroStats.map((s) => (
                  <div className="brm-hero-stat" key={s.label}>
                    <span className="brm-hero-stat-icon">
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
      <section className="section brm-page">
        <div className="container">
          <div className="brm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Bricomarché seller challenges we solve</h2>
            <p className="lead">DIY sellers rarely lose on the product. They lose on missing coverage, the wrong fitting, paint that cannot ship by parcel, or panels promised like envelopes.</p>
          </div>
          <div className="brm-prob-grid">
            {problems.map((pr) => (
              <article className="brm-prob-card" key={pr.title}>
                <span className="brm-tile brm-tile-orange brm-tile-lg">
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
      <section className="section section-soft brm-page">
        <div className="container">
          <div className="brm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Bricomarché services</h2>
            <p className="lead">Eight services for project retail: acceptance, specification data, bulky and hazardous delivery and the French renovation calendar.</p>
          </div>
          <div className="brm-services-grid">
            {services.map((sv) => (
              <article className="brm-service-card" key={sv.num}>
                <p className="brm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="brm-closing">Selling elsewhere in France too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft brm-page">
        <div className="container">
          <div className="brm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">Operations are project deadlines. A late or damaged delivery does not just annoy a customer, it stops a weekend's work and earns the review that says so.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="brm-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Bricomarché.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section brm-page">
        <div className="container">
          <div className="brm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is front-loaded because Bricomarché standards and a shopper calculating square metres both judge the listing before price.</p>
          </div>
          <div className="brm-ops-grid">
            {catalogCards.map((c) => (
              <article className="brm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="brm-closing">On many DIY ranges we review, listings never state coverage, compatibility, power source or what else the job needs. Fixing that sells the project and prevents returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft brm-page">
        <div className="container">
          <div className="brm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Bricomarché search &amp; organic visibility</h2>
            <p className="lead">Discovery is job-led French search plus filters for size, material, power and use. Keywords alone will not help someone who needs a specific fitting.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="brm-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  brm-page">
        <div className="container">
          <div className="brm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Bricomarché advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on spring garden, renovation events, sales periods and sponsored visibility where eligible. Weather and weekends matter more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="brm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft brm-page">
        <div className="container">
          <div className="brm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">The listing has to replace the aisle and the adviser: scale, finish, fitting and the finished job. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="brm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="brm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="brm-bullets-card">
            <div className="brm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="brm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section brm-page brm-navy">
        <div className="container">
          <div className="brm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so conversion is project confidence — enough of it, compatible, safe, and delivered before the weekend it is needed.</p>
          </div>
          <div className="brm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="brm-journey-item">
                <h4 className="brm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right brm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="brm-conv-grid">
            {conversionCards.map((c) => (
              <article className="brm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list brm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="brm-closing brm-closing-navy">Discounting materials without project clarity just buys half-finished jobs and returns. Being the listing that calculates the job correctly is worth more than the deepest cut.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  brm-page">
        <div className="container">
          <div className="brm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">Ratings in DIY are written after the project, by people who know exactly what went wrong. We watch damage, hazardous-goods issues and compatibility complaints weekly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section brm-page">
        <div className="container">
          <div className="brm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar runs through spring garden and terrace season, summer outdoor living, autumn insulation and heating, winter repairs and sales periods. Stock, pallet capacity and content move ahead of the weather.</p>
          </div>
          <div className="brm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="brm-timeline-item">
                <h4 className="brm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right brm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="brm-ops-grid">
            {campaignCards.map((c) => (
              <article className="brm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="brm-closing">Spring is won in winter, when garden stock and bulky capacity are committed. Last-minute discounts cannot deliver fence panels that were never booked.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft brm-page">
        <div className="container">
          <div className="brm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Bricomarché growth process</h2>
            <p className="lead">Six steps, with acceptance, specifications and delivery rules first — nothing trades until it can ship legally and arrive intact.</p>
          </div>
          <div className="brm-steps-grid">
            {steps.map((st) => (
              <article className="brm-step-card" key={st.num}>
                <p className="brm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="brm-closing">Promoting products shoppers cannot calculate is buying returns. Coverage, compatibility and delivery come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section brm-page">
        <div className="container">
          <div className="brm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Bricomarché services by business goal</h2>
            <p className="lead">Start from the outcome: fewer wrong-fitting returns, a credible launch, or a spring with pallet capacity still available.</p>
          </div>
          <div className="brm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`brm-compare-row${i % 2 === 1 ? " brm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft brm-page">
        <div className="container">
          <div className="brm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Bricomarché</h2>
            <p className="lead">Eight reasons you can check rather than take on trust, starting with whether we ask how paint and panels actually ship.</p>
          </div>
          <div className="brm-why-grid">
            {whyUs.map((w) => (
              <article className="brm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section brm-page">
        <div className="container">
          <div className="brm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Bricomarché results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for garden, tools and home improvement in France — directional outcomes, not guaranteed results, and not named client claims. Full write-ups on the case studies page.</p>
          </div>
          <div className="brm-case-grid">
            {cases.map((c) => (
              <article className="brm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="brm-case-sub">{c.sub}</p>
                <Image className="brm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="brm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="brm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="brm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="brm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="brm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="brm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="brm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row brm-case-btns">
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
      <section className="section brm-page">
        <div className="container">
          <div className="brm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Bricomarché FAQs</h2>
            <p className="lead">Eight questions that come up in most Bricomarché conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section brm-page final-cta-blue brm-cta">
        <div className="container">
          <h2>Find out what your brand could do on Bricomarché</h2>
          <p className="lead">Book a Bricomarché audit. We will review category fit, specification data, French content, bulky and hazardous delivery, pricing and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row brm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Bricomarché audit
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
