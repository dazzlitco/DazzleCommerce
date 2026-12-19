import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Altex Seller Management | Romanian Electronics Retail Partner",
  description: "Altex seller and partner management in Romania: curated retailer-first route, Romanian electronics catalogue, RON pricing, VAT, EPR, WEEE, warranty and service.",
  alternates: { canonical: "https://dazzlecommerce.com/altex-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/altex-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Altex Seller Management | Romanian Electronics Retail Partner",
    description: "Altex seller and partner management in Romania: curated retailer-first route, Romanian electronics catalogue, RON pricing, VAT, EPR, WEEE, warranty and service.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Altex Seller Management | Romanian Electronics Retail Partner",
    description: "Altex seller and partner management in Romania: curated retailer-first route, Romanian electronics catalogue, RON pricing, VAT, EPR, WEEE, warranty and service.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Altex an open marketplace anyone can join?",
    "a": "Do not assume so. Altex is a retailer first, with stores, its own buying and a curated range; any marketplace or partner route, category access and terms must be verified against its current programme before you build a catalogue or commit stock."
  },
  {
    "q": "What if there is no suitable partner route?",
    "a": "Then we say so and route the range to CEL.ro, eMAG or your own Romanian store instead. Preparing an Altex-grade catalogue still helps, but we will not sell you access we cannot confirm."
  },
  {
    "q": "What does a retailer like Altex judge?",
    "a": "Range fit against what it already stocks, brand strength, Romanian warranty and service, supply reliability, margin, promotional support and returns handling. A long tail of unbranded lines is a harder pitch than a tight, serviced range."
  },
  {
    "q": "How do commercial terms generally work?",
    "a": "They may involve wholesale margin, commission, listing or promotional investment and service obligations depending on the route. We model total cost in RON — freight, returns, warranty, VAT and EPR included — rather than quoting invented rates."
  },
  {
    "q": "Do we need Romanian packaging and manuals?",
    "a": "Expect Romanian instructions, correct plugs, safety and energy labelling where applicable, GPSR information and a named responsible party. Retail shelves and retail websites are unforgiving about grey-import boxes."
  },
  {
    "q": "Who handles warranty and repairs?",
    "a": "That must be agreed before launch: legal guarantee, service centres, spare parts, turnaround and who pays freight. Electronics without a Romanian service story struggle with retailers and customers alike."
  },
  {
    "q": "What about cash on delivery and instalments?",
    "a": "Romanian shoppers value familiar payment, delivery and financing options where offered. Which options apply to partner ranges depends on the route; refusals and returns still belong in your model."
  },
  {
    "q": "Can you prepare us for Altex and marketplaces together?",
    "a": "Yes. One governed Romanian catalogue, with a retailer presentation for Altex and trading rules for open marketplaces, so the work is never wasted."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Retailer first",
    "label": "Stores, buying, curated range"
  },
  {
    "icon": "fa-solid fa-clipboard-check",
    "value": "Verify route",
    "label": "Partner access is not assumed"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Romanian",
    "label": "Manuals, service and care"
  },
  {
    "icon": "fa-solid fa-screwdriver-wrench",
    "value": "Warranty",
    "label": "Repairs decide credibility"
  }
];

const heroChecks = [
  "The honest starting point: Altex is curated and retailer-first, so we verify the current partner or supplier route and category fit before promising any listing",
  "A retailer-grade Romanian range — tight assortment, exact specs, energy and safety labels, warranty and spare-parts story, priced in RON",
  "Supply, promotional and service obligations modelled in full: VAT, EPR, WEEE, GPSR, freight, returns and repair turnaround"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Assuming open marketplace access",
    "body": "Catalogue built before anyone checked whether the route exists."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Pitching a long tail",
    "body": "Hundreds of unbranded lines where a buyer wanted twelve serviced ones."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "No Romanian service story",
    "body": "Warranty answered with an email address abroad."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Grey-import boxes",
    "body": "Wrong plugs, missing manuals and labels a retailer cannot accept."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Range that duplicates the shelf",
    "body": "Same models, no reason for Altex to add another supplier."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Margin without promotions",
    "body": "Black Friday and campaign support missing from the model."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Supply by hope",
    "body": "Peak volumes promised on supplier lead times nobody tested."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Energy labels as afterthoughts",
    "body": "Appliances and screens without the labels shoppers compare."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Spare parts forgotten",
    "body": "Repairs stalling because screens, batteries or boards are unavailable."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Price conflicts online",
    "body": "Your marketplace price undercutting the retailer you are pitching."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Installation ignored",
    "body": "Large appliances sold without delivery, fitting or old-unit removal clarity."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Returns ungraded",
    "body": "Opened electronics piling up with no testing or resale policy."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Altex Route & Partner Management",
    "body": "Verification of the current partner or supplier route, category fit and presentation.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Range & Catalog Management",
    "body": "A tight Romanian assortment with specs, labels, manuals and service data."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Altex Discovery & Content",
    "body": "Romanian search and category content built on model and use case.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaign support where the route allows it, modelled against RON margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Launch Management",
    "body": "Black Friday, school, summer cooling and model launches planned with supply."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Product Photography & Creative",
    "body": "Retail-grade imagery, dimensions, installation and box contents.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Attachment",
    "body": "Right model, clear warranty and accessories that genuinely fit.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Romanian Expansion",
    "body": "Sell-through and repairs by model, plus open marketplaces if Altex is not the fit.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Range-gap analysis against what Romanian electronics retailers already stock",
      "Romanian demand by model, screen size, capacity and energy class",
      "Regulatory mapping: VAT, GPSR, EPR, WEEE, energy labelling and manuals"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, exact model and deciding specification",
      "Full specs, dimensions, installation needs and box contents",
      "Warranty, service centres and spare-parts clarity",
      "Romanian copy written for a retail product page"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Good-better-best ladders a buyer can defend",
      "Variants by size, storage or colour without duplication",
      "Accessories and installation attached where relevant",
      "Outgoing models separated from the current range"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through, repairs and returns tracked by model",
      "Return causes feeding content and packaging fixes",
      "Price architecture checked across Romanian channels",
      "Range pruned before it becomes clearance"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Partner management — route, file and buyer-ready presentation",
    "Catalogue, label and manual maintenance included",
    "Price-architecture monitoring across Romania"
  ],
  [
    "Romanian service and customer-care coordination",
    "Supply, delivery and installation monitoring",
    "Returns and repair intake with turnaround tracking"
  ],
  [
    "Promotion and launch maintenance",
    "Reporting on sell-through, repairs and RON margin",
    "Optimization queued by retail risk as well as revenue"
  ]
];

const organicLists: string[][] = [
  [
    "Romanian model and use-case terms shoppers actually type",
    "Specifications up front, slogans behind them",
    "Attribute completeness for retail filters"
  ],
  [
    "Category placement matched to how Altex shoppers browse",
    "Retail-grade main imagery",
    "Reviews handled within platform and consumer rules"
  ],
  [
    "Total price, delivery and warranty kept coherent",
    "Seasonal content ahead of cooling and school",
    "Competitor tracking across Romanian electronics retail"
  ]
];

const paidLists: string[][] = [
  [
    "Promotional support planned with the retailer, not around it",
    "Campaign visibility only where the route offers it",
    "Bundles with installation, cases or extended care where lawful"
  ],
  [
    "Timing around Black Friday, launches and summer cooling",
    "Romanian creative checked against exact specs",
    "Launch investment separated from clearance"
  ],
  [
    "Discounts modelled against terms, VAT, freight and repairs",
    "Budget split between retail and open channels",
    "Promotion measured on sell-through and kept orders"
  ]
];

const healthLists: string[][] = [
  [
    "Sell-through, complaints and repair monitoring",
    "Listing and label compliance status",
    "Delivery, installation and turnaround performance"
  ],
  [
    "Returns grading and warranty cause analysis",
    "Supply reliability and spare-parts monitoring",
    "RON price monitoring across channels"
  ],
  [
    "Compliance: GPSR, EPR, WEEE, VAT and energy labels",
    "Peak capacity and courier awareness",
    "Exception reporting a buyer would recognise"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/can-ind-electronics.webp",
    "alt": "Headphones and round speakers on wooden shelves in an audio store",
    "title": "Audio ranges"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "Minimal shelves displaying headphones, earbuds and round speakers",
    "title": "Retail presentation"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and coloured speakers on a slatted wooden wall",
    "title": "Headphones & speakers"
  },
  {
    "img": "/images/cs-vac-hero.webp",
    "alt": "Woman holding a white canister vacuum cleaner in a living room",
    "title": "Floor care"
  },
  {
    "img": "/images/ecommerce-creative-content-kitchenary.webp",
    "alt": "Black frying pans and lidded pots on a kitchen counter",
    "title": "Kitchen ranges"
  },
  {
    "img": "/images/can-ind-home.webp",
    "alt": "Pale sofa, round table and bookshelves beside garden windows",
    "title": "Home & living"
  },
  {
    "img": "/images/dub-ind-sports.webp",
    "alt": "Group exercising with resistance bands under gym lights",
    "title": "Fitness tech context"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "Open delivery truck loaded with boxes on a city street",
    "title": "Large-item delivery"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade images of the exact model that ships",
    "Dimension and installation graphics in Romanian",
    "Energy and safety labels kept legible",
    "Box contents, cables and plugs included"
  ],
  [
    "In-home scale for televisions and appliances",
    "Black Friday and launch campaign creative",
    "Consistent brand presentation across the ladder",
    "Setup and care clips that cut repair calls"
  ]
];

const journeyLabels = [
  "Retail trust",
  "Model comparison",
  "Warranty check",
  "Delivery & setup"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "A ladder with a reason for every rung",
      "RON price coherent across Romanian channels",
      "Promotions planned with stock behind them"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery and specs at retail standard",
      "Dimensions and installation in plain sight",
      "Energy class where shoppers compare it"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Romanian warranty and service centres",
      "Correct plugs, manuals and labels",
      "Clear delivery and old-unit options"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Consumables, parts and accessories that fit",
      "Upgrade paths as models change",
      "Service that earns the next purchase"
    ]
  }
];

const campaignTimeline = [
  "Verify route",
  "Range pitch",
  "Compliance",
  "Launch",
  "Peak",
  "Review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Romanian Electronics Calendar",
    "items": [
      "Black Friday, back to school, Christmas, summer cooling and launches",
      "Ranges agreed while supply can still be secured",
      "Delivery and installation capacity planned"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Support modelled with terms and repair exposure",
      "Markdown by model age, not panic",
      "Price coherence across channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility where the partner route allows it",
      "Romanian creative refreshed ahead of peak",
      "New models launched inside seasonal demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Sell-through and margin after returns and repairs",
      "Service turnaround under peak load",
      "Range decisions for the next season"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Route, range fit, service, compliance and supply. If Altex is not the fit, we say so."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Romanian demand, shelf gaps and a RON model with promotions and repairs in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A buyer-ready range and twelve-month calendar."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Catalogue, labels, manuals and service data fixed first."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Launches and campaigns within the agreed route."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Sell-through, repairs and delivery weekly, then wider Romania."
  }
];

const fitRows = [
  {
    "goal": "Check if a route exists",
    "fit": "Current partner or supplier options verified before spend."
  },
  {
    "goal": "Pitch a tight range",
    "fit": "Shelf-gap analysis and a defensible ladder."
  },
  {
    "goal": "Fix service credibility",
    "fit": "Warranty, parts and Romanian repair route."
  },
  {
    "goal": "Launch electronics lawfully",
    "fit": "GPSR, WEEE, EPR, labels and manuals."
  },
  {
    "goal": "Win a Romanian peak",
    "fit": "Supply, promotion and delivery agreed early."
  },
  {
    "goal": "Protect the relationship",
    "fit": "Sell-through, repairs and price coherence monitored."
  },
  {
    "goal": "Reduce returns",
    "fit": "Dimensions, installation and setup content."
  },
  {
    "goal": "Expand if Altex says no",
    "fit": "The same catalogue routed to open Romanian channels."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Retailer-First Thinking",
    "body": "We pitch ranges buyers can defend, not feeds."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Access",
    "body": "Curated means curated; acceptance is Altex's call."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Service Before Slogans",
    "body": "Warranty and parts treated as selling points."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Repairs, supply and price coherence weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Peak agreed while factories can still deliver."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through and repair causes drive range calls."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "RON margin after promotions, returns and repairs."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Retail, marketplaces and your store from one catalogue."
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
    "name": "Audio brand",
    "sub": "Altex route — headphones",
    "img": "/images/case-vac-vacuums.webp",
    "alt": "Black over-ear headphones against a yellow background",
    "gallery": "Range ladder",
    "challenge": "Dozens of similar headphones with no service story or ladder.",
    "services": "Range strategy, Romanian catalogue and warranty planning.",
    "strategy": "Twelve models, clear rungs, parts and repair route documented.",
    "result": "A buyer-ready pitch instead of a feed.",
    "metrics": [
      {
        "value": "Tighter",
        "label": "Range"
      },
      {
        "value": "Clearer",
        "label": "Warranty"
      },
      {
        "value": "Stronger",
        "label": "Pitch"
      }
    ]
  },
  {
    "name": "Appliance range",
    "sub": "Romania — delivery",
    "img": "/images/aus-journey-delivery.webp",
    "alt": "Courier handing a cardboard parcel to a woman at her door",
    "gallery": "Installation clarity",
    "challenge": "Large appliances listed without dimensions or fitting detail.",
    "services": "Product data, delivery and installation content.",
    "strategy": "Romanian measurement guides and old-unit options stated.",
    "result": "Fewer failed deliveries and returns.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Failed deliveries"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Camera accessories",
    "sub": "Romanian retail — specs",
    "img": "/images/usa-ind-electronics.webp",
    "alt": "Dark shelves of cameras, lenses and headphones in a store",
    "gallery": "Compliance file",
    "challenge": "Grey-import boxes, missing manuals and vague compatibility.",
    "services": "Compliance, manuals and compatibility data.",
    "strategy": "Correct plugs, GPSR information and exact device fit.",
    "result": "Retail-acceptable stock and cleaner conversion.",
    "metrics": [
      {
        "value": "Cleaner",
        "label": "Compliance"
      },
      {
        "value": "Clearer",
        "label": "Compatibility"
      },
      {
        "value": "Healthier",
        "label": "Margin"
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
    <div className="atx-card-head">
      <span className="atx-tile atx-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="atx-list-card">
      <div className="atx-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function AltexSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero atx-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Altex Seller Management</Pill>
              <h1>Altex Seller Management for Electronics &amp; Appliance Brands in Romania</h1>
              <p className="lead">Altex is one of Romania's best-known electronics and appliance retailers — stores, buying teams and a curated range, not an open bazaar where any feed goes live. That distinction decides the whole job: first verify the current partner or supplier route and category fit, then present a tight, serviced Romanian range a buyer can defend. We do that work honestly, and route you to open marketplaces if Altex is not the fit.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row atx-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Altex audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="atx-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ind-ind-electronics.webp"
                  alt="Electronics store display of headphones, speakers and boxed audio products"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="atx-hero-stats">
                {heroStats.map((s) => (
                  <div className="atx-hero-stat" key={s.label}>
                    <span className="atx-hero-stat-icon">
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
      <section className="section atx-page">
        <div className="container">
          <div className="atx-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Altex partner challenges we solve</h2>
            <p className="lead">Most failed retail pitches are access, range or service problems dressed up as marketing ones. A buyer asks about repairs before reach.</p>
          </div>
          <div className="atx-prob-grid">
            {problems.map((pr) => (
              <article className="atx-prob-card" key={pr.title}>
                <span className="atx-tile atx-tile-orange atx-tile-lg">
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
      <section className="section section-soft atx-page">
        <div className="container">
          <div className="atx-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Altex services</h2>
            <p className="lead">Eight services in retailer order: verify the route, tighten the range, prove service, then content, campaigns and sell-through.</p>
          </div>
          <div className="atx-services-grid">
            {services.map((sv) => (
              <article className="atx-service-card" key={sv.num}>
                <p className="atx-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="atx-closing">Comparing Romanian routes? See <Link href="/platforms/">all platforms we support</Link>, including open marketplaces.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft atx-page">
        <div className="container">
          <div className="atx-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Curated retailer account management</h2>
            <p className="lead">Operations under retail expectations — supply reliability, Romanian service, price coherence and promotions agreed rather than improvised.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="atx-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a buyer in the room.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section atx-page">
        <div className="container">
          <div className="atx-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Range, listings &amp; catalog optimization</h2>
            <p className="lead">Exact specs, energy labels, dimensions, manuals and warranty are the listing. In retail, missing data stops the pitch before shoppers ever see it.</p>
          </div>
          <div className="atx-ops-grid">
            {catalogCards.map((c) => (
              <article className="atx-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="atx-closing">On many ranges we review, the repair route lives in nobody's document. Writing it down is often the highest-value page in the pitch.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft atx-page">
        <div className="container">
          <div className="atx-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Altex search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes model search, retail categories, filters and campaign pages. Content must match how Romanian shoppers compare screens, capacity and energy class.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="atx-closing">Retail search and web search differ. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  atx-page">
        <div className="container">
          <div className="atx-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Altex promotions &amp; paid growth</h2>
            <p className="lead">Promotional levers depend entirely on the agreed route. Planned support with stock behind it beats discounting around the retailer.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="atx-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page, modelled in RON here.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft atx-page">
        <div className="container">
          <div className="atx-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; retail creative</h2>
            <p className="lead">Imagery at shelf standard: exact model, scale, installation and labels. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="atx-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="atx-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="atx-bullets-card">
            <div className="atx-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="atx-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section atx-page atx-navy">
        <div className="container">
          <div className="atx-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; attachment optimization</h2>
            <p className="lead">Conversion is upstream of checkout: the right rung on the ladder, clear warranty, workable delivery and accessories that fit.</p>
          </div>
          <div className="atx-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="atx-journey-item">
                <h4 className="atx-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right atx-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="atx-conv-grid">
            {conversionCards.map((c) => (
              <article className="atx-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list atx-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="atx-closing atx-closing-navy">A serviced model sold at a coherent price out-earns a cheaper grey import returned in a month.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  atx-page">
        <div className="container">
          <div className="atx-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations, service &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Sell-through, repair turnaround, supply and price coherence decide whether a range keeps its place.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section atx-page">
        <div className="container">
          <div className="atx-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, seasons &amp; Romanian peaks</h2>
            <p className="lead">Black Friday, school, Christmas, summer cooling and model launches — agreed while supply and installation capacity still exist.</p>
          </div>
          <div className="atx-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="atx-timeline-item">
                <h4 className="atx-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right atx-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="atx-ops-grid">
            {campaignCards.map((c) => (
              <article className="atx-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="atx-closing">Retail peaks are won in purchase orders months earlier, not in discounts during the event.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft atx-page">
        <div className="container">
          <div className="atx-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Altex growth process</h2>
            <p className="lead">Six steps, with route verification deliberately first. Building a catalogue for a door that may not be open is money in the wrong order.</p>
          </div>
          <div className="atx-steps-grid">
            {steps.map((st) => (
              <article className="atx-step-card" key={st.num}>
                <p className="atx-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="atx-closing">Promoting an unserviced range harder only creates repairs faster. Access and service come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section atx-page">
        <div className="container">
          <div className="atx-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Altex services by business goal</h2>
            <p className="lead">Start from the outcome: a verified route, a buyer-ready range, or an honest alternative channel.</p>
          </div>
          <div className="atx-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`atx-compare-row${i % 2 === 1 ? " atx-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft atx-page">
        <div className="container">
          <div className="atx-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Altex</h2>
            <p className="lead">Eight reasons you can check. Ask us what we would cut from your range, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="atx-why-grid">
            {whyUs.map((w) => (
              <article className="atx-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section atx-page">
        <div className="container">
          <div className="atx-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Altex results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for audio, appliances and accessories in Romania — directional outcomes only, never guaranteed acceptance or results. Full write-ups on the case studies page.</p>
          </div>
          <div className="atx-case-grid">
            {cases.map((c) => (
              <article className="atx-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="atx-case-sub">{c.sub}</p>
                <Image className="atx-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="atx-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="atx-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="atx-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="atx-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="atx-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="atx-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="atx-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row atx-case-btns">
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
      <section className="section atx-page">
        <div className="container">
          <div className="atx-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Altex FAQs</h2>
            <p className="lead">Eight questions that come up in most Altex conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section atx-page final-cta-blue atx-cta">
        <div className="container">
          <h2>Find out if your range belongs on a Romanian retail shelf</h2>
          <p className="lead">Book an Altex audit. We will verify the route, review range fit, service, labels, GPSR and WEEE exposure and RON margin, and tell you plainly whether to pitch Altex or trade elsewhere first.</p>
          <div className="btn-row atx-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Altex audit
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
