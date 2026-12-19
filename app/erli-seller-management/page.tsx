import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Erli Seller Management | Erli.pl Polish Marketplace Agency",
  description: "Erli.pl seller management for Poland: Polish listings, price competition beyond Allegro, parcel-locker delivery, PLN margins, VAT, EPR, GPSR and DAC7.",
  alternates: { canonical: "https://dazzlecommerce.com/erli-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/erli-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Erli Seller Management | Erli.pl Polish Marketplace Agency",
    description: "Erli.pl seller management for Poland: Polish listings, price competition beyond Allegro, parcel-locker delivery, PLN margins, VAT, EPR, GPSR and DAC7.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Erli Seller Management | Erli.pl Polish Marketplace Agency",
    description: "Erli.pl seller management for Poland: Polish listings, price competition beyond Allegro, parcel-locker delivery, PLN margins, VAT, EPR, GPSR and DAC7.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Why sell on Erli if Allegro is bigger?",
    "a": "Sometimes you shouldn't, and we will say so. The case is usually a second Polish channel with different competition, promotional dynamics or economics on particular lines, and less dependence on one marketplace. The case is never equal traffic — Allegro remains the giant in Poland."
  },
  {
    "q": "Do listings need to be in Polish?",
    "a": "Yes. Titles, parameters, warnings, invoices and customer replies in Polish, with sizes, plugs, ingredients and units a Polish household expects. English or machine-translated listings lose both search and trust."
  },
  {
    "q": "How do fees generally work?",
    "a": "Typically category-dependent commission and optional promotional or visibility costs under current terms, plus delivery, returns and any programme charges you join. We check the live seller terms rather than quoting a remembered percentage, then model net margin in PLN."
  },
  {
    "q": "How fierce is price competition?",
    "a": "Fierce, and transparent. Polish shoppers compare delivered prices across marketplaces and price-comparison habits are strong. If the same EAN is cheaper elsewhere with faster delivery, better copy alone will not save the offer."
  },
  {
    "q": "What delivery do Polish shoppers expect?",
    "a": "Fast, tracked and convenient — parcel lockers and pickup points are a national habit alongside couriers, and payment expectations are equally local. We check which options your account and categories can actually offer before promising them in copy."
  },
  {
    "q": "What about VAT, EPR, GPSR and DAC7?",
    "a": "Polish or EU VAT treatment depends on where stock and the seller sit; packaging and product EPR, GPSR traceability and Polish labelling apply to relevant goods; platforms may have DAC7 seller-information duties. We map the questions with qualified advisers before launch."
  },
  {
    "q": "Can we reuse our Allegro catalogue?",
    "a": "As raw material, yes; as a copy-paste, no. Categories, parameters, title habits, promotions and price positions differ, and stock must be governed centrally so two Polish marketplaces never sell the same last unit."
  },
  {
    "q": "Which ranges fit Erli best?",
    "a": "Price-competitive, easy-to-compare lines in home, electronics accessories, beauty, sport, garden and family categories tend to travel best. Premium storytelling and slow cross-border delivery usually belong elsewhere."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Poland",
    "label": "Polish copy, PLN margins"
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "value": "Challenger",
    "label": "Smaller than Allegro, on purpose"
  },
  {
    "icon": "fa-solid fa-tags",
    "value": "Price-led",
    "label": "Delivered price decides"
  },
  {
    "icon": "fa-solid fa-box",
    "value": "Locker habit",
    "label": "Delivery expectations are local"
  }
];

const heroChecks = [
  "The comparison made honestly: Erli.pl is a Polish challenger marketplace, materially smaller than Allegro — worth trading where fees, competition or range fit work, never sold to you as the same traffic",
  "Polish titles, specifications and customer care, with delivered price, parcel-locker and courier options and returns judged the way Polish shoppers judge them",
  "Margin modelled in PLN with commission, delivery subsidy, returns, VAT, EPR, GPSR product safety and DAC7 in it, before price competition does the modelling for you"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Allegro traffic expected",
    "body": "A challenger channel judged against the giant, then abandoned unfairly."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Catalogue copied across",
    "body": "Allegro titles and parameters pasted into a different marketplace."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "English or machine Polish",
    "body": "Search terms missed and trust lost in the first line."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Delivered price uncompetitive",
    "body": "Cheaper item, dearer delivery, invisible in comparison."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "No locker or pickup thinking",
    "body": "Courier-only offers for shoppers with a locker habit."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Parameters left incomplete",
    "body": "Filters cannot find what the data never said."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Same stock promised twice",
    "body": "Two Polish marketplaces, one last unit, one cancellation."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Promotions without margin",
    "body": "Discount plus delivery subsidy celebrated as growth."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Imported lines, no compliance",
    "body": "GPSR, Polish labels and EPR treated as later paperwork."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Returns routed expensively",
    "body": "Cross-border returns on low-value goods, margin gone."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Seasonal stock late",
    "body": "Garden, school and Christmas lines after Polish demand peaked."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Channel judged on revenue",
    "body": "Commission, returns and PLN conversion left out."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Erli Account & Channel Management",
    "body": "Seller setup, range selection against Allegro, and the trading rhythm of a deliberate second channel.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Polish titles, parameters, specifications, warnings and imagery built for Erli's own structure."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Erli SEO & Discovery",
    "body": "Research built on Polish search words, brands, models, parameters and seasonal needs.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaigns and visibility where eligible, modelled against net PLN margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Polish Management",
    "body": "Spring garden, summer, back to school, Black Week, Christmas and January planned backwards."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Product Photography & Creative",
    "body": "Clear, comparable imagery and parameter graphics that survive price comparison.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Delivered price, delivery options and bundles that make the offer the easy choice.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Net margin by line versus Allegro, plus a route across Polish and CEE channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Polish keyword research by product, brand, model and parameter",
      "Delivered-price comparison across Polish marketplaces",
      "Compliance mapping: GPSR, labelling, EPR, VAT and DAC7"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with the Polish noun, brand and key parameter up front",
      "Full specifications, compatibility and what's in the box",
      "Warnings, age limits and care detail in Polish",
      "Delivery and returns detail a shopper can verify"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way Erli filters expect",
      "Category placement checked, not inherited from another feed",
      "Repeatable lines separated from clearance",
      "EAN and brand data kept clean for comparison"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through, returns and cancellations by line",
      "Parameter gaps fixed where filters lost sales",
      "Price position rechecked before every campaign",
      "Stock governed centrally across Polish channels"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — range, promotions and channel role",
    "Catalogue and parameter maintenance included",
    "Delivered-price monitoring against Polish competitors"
  ],
  [
    "Polish customer care coordination with clear service levels",
    "Dispatch, locker and courier performance watched daily",
    "Returns handling with root-cause tracking"
  ],
  [
    "Campaign and seasonal maintenance",
    "Reporting on net PLN margin by line",
    "Weekly queue prioritised by stock and price position"
  ]
];

const organicLists: string[][] = [
  [
    "Polish product, brand and parameter search terms",
    "Titles written for Erli, not copied from Allegro",
    "Attribute completeness, which feeds filters"
  ],
  [
    "Category and variant structure done properly",
    "First image clear enough for price comparison",
    "Ratings handled without unlawful incentives"
  ],
  [
    "Delivered price against comparable Polish offers",
    "Seasonal wording refreshed ahead of demand",
    "Competitor tracking across Polish marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Offer construction by margin, stock and delivery cost",
    "Campaign placements where eligible, tested by category",
    "Bundles that lift baskets above delivery pain"
  ],
  [
    "Timing around paydays, school, Black Week and Christmas",
    "Polish creative for every event",
    "Clearance separated from repeatable hero lines"
  ],
  [
    "Discount depth modelled against commission and returns",
    "Budget split between Erli and Allegro by line, not loyalty",
    "Campaigns measured on net PLN margin"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, complaints and cancellation causes",
    "Listing status — rejected data or non-compliant lines",
    "Dispatch, tracking and locker delivery performance"
  ],
  [
    "Returns rate and cause analysis",
    "Stock cover shared honestly across channels",
    "Delivered-price monitoring in your categories"
  ],
  [
    "Compliance maintenance: GPSR, labels, EPR, VAT and DAC7",
    "Polish seasonal calendar awareness",
    "Exception reporting with decisions attached"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/can-ind-electronics.webp",
    "alt": "Headphones and round speakers on a wooden audio display in a bright shop",
    "title": "Electronics & audio"
  },
  {
    "img": "/images/can-ind-home.webp",
    "alt": "Pale sofa, dark bookshelves and garden-facing windows in a living room",
    "title": "Home & interior"
  },
  {
    "img": "/images/dub-ind-electronics.webp",
    "alt": "Colourful headphones and small speakers mounted on a wooden wall",
    "title": "Accessories & colour"
  },
  {
    "img": "/images/aus-ind-home.webp",
    "alt": "Grey sectional sofa and black coffee table in a bright modern room",
    "title": "Furniture & living"
  },
  {
    "img": "/images/sft-hero.webp",
    "alt": "People training with green resistance bands in a dark gym",
    "title": "Sport & fitness"
  },
  {
    "img": "/images/bty-conversion.webp",
    "alt": "Skincare tube, pink bottle, dropper bottle and jade roller on white",
    "title": "Beauty & care"
  },
  {
    "img": "/images/uk-europe-out.webp",
    "alt": "Yellow and red delivery vans on a wet European street with autumn trees",
    "title": "Delivery in Europe"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A smartphone, mouse, stylus and earbuds case on a desk",
    "title": "Gadgets & parameters"
  }
];

const creativeLists: string[][] = [
  [
    "Clean hero shots that survive side-by-side price comparison",
    "Parameter and dimension graphics in Polish",
    "What's-in-the-box and compatibility visuals",
    "Scale references for home and garden lines"
  ],
  [
    "Colour and variant accuracy across the range",
    "Seasonal campaign creative without fake urgency",
    "Bundle layouts that show the saving honestly",
    "Short demonstration clips where the format allows"
  ]
];

const journeyLabels = [
  "Polish search",
  "Price comparison",
  "Delivery check",
  "Locker or courier"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Delivered price that wins or justifies itself",
      "Bundles priced to carry delivery",
      "Promotions planned by line, not blanket discount"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Complete parameters above the fold",
      "Imagery comparable at a glance",
      "Stock honesty across both Polish channels"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Polish labels, warnings and invoices",
      "Returns terms a shopper can find",
      "Ratings earned by dispatch speed"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal reasons to come back",
      "Hero lines that stay in stock",
      "A second channel that feels first-class"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Price check",
  "Catalogue ready",
  "Campaign launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The Polish Calendar",
    "items": [
      "Spring and garden, summer holiday, back to school, autumn home, Black Week, Christmas and January sales",
      "Payday and school timing built into stock plans",
      "Carrier and locker capacity planned against peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offers with net PLN margin modelled",
      "Prior prices verified under EU and Polish rules",
      "Markdown cadence by line and stock age"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for price-competitive lines",
      "Polish imagery and copy refreshed ahead of peak",
      "New lines tested where Allegro competition is thinnest"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after commission, delivery and returns",
      "Channel comparison line by line",
      "Learnings fed into the next Polish season"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Range fit versus Allegro, price position, delivery and compliance. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Polish demand and comparables, plus a PLN margin model with returns inside it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A deliberate second-channel plan — which lines here, which stay elsewhere."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Polish catalogue, parameters and stock governance fixed first."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns where delivered price can actually win."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Price, stock and delivery watched weekly, then more categories."
  }
];

const fitRows = [
  {
    "goal": "Reduce dependence on Allegro",
    "fit": "A governed second Polish channel, line by line."
  },
  {
    "goal": "Win price-competitive categories",
    "fit": "Delivered-price work, not just discounting."
  },
  {
    "goal": "Enter Poland at lower risk",
    "fit": "Polish copy, VAT, EPR and GPSR handled properly."
  },
  {
    "goal": "Move clearance and overstock",
    "fit": "Separated ranges and lawful prior prices."
  },
  {
    "goal": "Fix cancellations",
    "fit": "One stock truth across Polish marketplaces."
  },
  {
    "goal": "Improve filter visibility",
    "fit": "Complete Polish parameters and categories."
  },
  {
    "goal": "Build bigger baskets",
    "fit": "Bundles and delivery thresholds that make sense in PLN."
  },
  {
    "goal": "Expand across CEE",
    "fit": "Poland proven first, neighbours sequenced after."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Challenger-First Thinking",
    "body": "We find the lines where smaller can be more profitable."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Allegro",
    "body": "Erli is not the same traffic, and we never price a plan as if it were."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Polish parameters treated as selling copy."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Dispatch, cancellations and returns monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Polish seasons planned while stock can still arrive."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Line-by-line channel comparison drives the range."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net PLN margin after delivery and returns."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Erli, Allegro and your store from one stock record."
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
    "name": "Home and garden seller",
    "sub": "Erli — home",
    "img": "/images/tvv-warehouse.webp",
    "alt": "A woman with a clipboard checking stock among warehouse boxes",
    "gallery": "Second-channel range",
    "challenge": "Every Allegro line copied across, including the ones that could never win on price.",
    "services": "Range selection, Polish catalogue and pricing.",
    "strategy": "Competitive lines only, complete parameters and locker-friendly delivery.",
    "result": "A smaller Erli range that earned its warehouse space.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Dead listings"
      },
      {
        "value": "Clearer",
        "label": "Price position"
      },
      {
        "value": "Healthier",
        "label": "Net margin"
      }
    ]
  },
  {
    "name": "Electronics accessories range",
    "sub": "Erli — electronics",
    "img": "/images/ecommerce-management-hero.webp",
    "alt": "A long dark warehouse aisle stacked with boxes and pallets",
    "gallery": "Stock truth across channels",
    "challenge": "Two Polish marketplaces cancelling orders for the same last units.",
    "services": "Stock governance, parameters and campaigns.",
    "strategy": "Central availability, honest delivery promises and seasonal deals.",
    "result": "Fewer cancellations and steadier ratings.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Cancellations"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      },
      {
        "value": "Better",
        "label": "Stock cover"
      }
    ]
  },
  {
    "name": "Sport and fitness brand",
    "sub": "Erli — sport",
    "img": "/images/can-ind-sports.webp",
    "alt": "A woman lifting a green resistance band in a dark fitness class",
    "gallery": "Seasonal Polish timing",
    "challenge": "January fitness stock arriving after Polish resolutions had peaked.",
    "services": "Calendar planning, bundles and Polish content.",
    "strategy": "Stock committed in autumn, bundles priced in PLN and school-season follow-through.",
    "result": "Availability when demand actually existed.",
    "metrics": [
      {
        "value": "Earlier",
        "label": "Season readiness"
      },
      {
        "value": "Larger",
        "label": "Baskets"
      },
      {
        "value": "Fewer",
        "label": "Stockouts"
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
    <div className="erl-card-head">
      <span className="erl-tile erl-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="erl-list-card">
      <div className="erl-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ErliSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero erl-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Erli Seller Management</Pill>
              <h1>Erli Seller Management for Poland Beyond Allegro</h1>
              <p className="lead">Erli.pl will not give you Allegro's traffic, and any agency that implies otherwise is selling you a map, not a channel. What a Polish challenger marketplace can give you is different competition, a second route to price-sensitive shoppers and profitable room on lines the giant has made expensive — if your Polish catalogue, delivered price and locker-era delivery are right. We build Erli as a deliberate channel, line by line, and tell you plainly where Allegro should keep the sale.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row erl-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Erli audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="erl-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-area-warehouse.webp"
                  alt="A warehouse worker in a yellow vest reaching for a box on tall shelving"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="erl-hero-stats">
                {heroStats.map((s) => (
                  <div className="erl-hero-stat" key={s.label}>
                    <span className="erl-hero-stat-icon">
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
      <section className="section erl-page">
        <div className="container">
          <div className="erl-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Erli seller challenges we solve</h2>
            <p className="lead">Most weak Erli results come from copying Allegro and expecting Allegro. The catalogue, price position and channel role all need their own decisions.</p>
          </div>
          <div className="erl-prob-grid">
            {problems.map((pr) => (
              <article className="erl-prob-card" key={pr.title}>
                <span className="erl-tile erl-tile-orange erl-tile-lg">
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
      <section className="section section-soft erl-page">
        <div className="container">
          <div className="erl-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Erli services</h2>
            <p className="lead">Eight services in the order a challenger marketplace rewards: range selection, Polish catalogue, then discovery, campaigns and delivered price.</p>
          </div>
          <div className="erl-services-grid">
            {services.map((sv) => (
              <article className="erl-service-card" key={sv.num}>
                <p className="erl-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="erl-closing">Selling through Allegro and other CEE marketplaces too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft erl-page">
        <div className="container">
          <div className="erl-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Polish marketplace account management</h2>
            <p className="lead">Daily operations under Polish expectations — fast dispatch, locker and courier convenience, Polish care and one stock truth across channels.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="erl-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with channel roles decided line by line.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section erl-page">
        <div className="container">
          <div className="erl-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Parameters, compatibility and what's in the box are the listing. In a price-comparison culture, missing data does not look premium; it looks risky.</p>
          </div>
          <div className="erl-ops-grid">
            {catalogCards.map((c) => (
              <article className="erl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="erl-closing">On many Polish ranges we review, the parameters filters need are buried in a paragraph. Structuring them is the cheapest visibility on the platform.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft erl-page">
        <div className="container">
          <div className="erl-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Erli search &amp; organic visibility</h2>
            <p className="lead">Discovery is Polish keywords, filters and price position. Shoppers compare delivered prices across marketplaces without leaving the sofa.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="erl-closing">Marketplace search and web search are different disciplines, and Polish wording binds both. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  erl-page">
        <div className="container">
          <div className="erl-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Erli advertising &amp; paid growth</h2>
            <p className="lead">Campaigns and visibility work where the line can win on delivered price. Spending behind an uncompetitive EAN only advertises somebody else's offer.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="erl-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page, always modelled in net PLN.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft erl-page">
        <div className="container">
          <div className="erl-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Clean, comparable and exactly what ships. Eight asset types below, in the order they usually matter to a Polish marketplace shopper.</p>
          </div>
          <div className="erl-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="erl-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="erl-bullets-card">
            <div className="erl-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="erl-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section erl-page erl-navy">
        <div className="container">
          <div className="erl-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; basket performance optimization</h2>
            <p className="lead">You do not control the marketplace checkout, so conversion is upstream: delivered price, complete parameters, honest stock and delivery a locker habit respects.</p>
          </div>
          <div className="erl-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="erl-journey-item">
                <h4 className="erl-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right erl-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="erl-conv-grid">
            {conversionCards.map((c) => (
              <article className="erl-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list erl-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="erl-closing erl-closing-navy">A slightly dearer item delivered tomorrow to a locker often beats a bargain arriving next week. Delivered price includes time.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  erl-page">
        <div className="container">
          <div className="erl-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations, delivery &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Cancellations, dispatch speed, returns and price position affect standing far more than a star rating alone.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section erl-page">
        <div className="container">
          <div className="erl-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, seasons &amp; Polish peaks</h2>
            <p className="lead">The calendar runs on spring garden, summer, back to school, autumn home, Black Week, Christmas and January sales — with Polish paydays and school dates built in.</p>
          </div>
          <div className="erl-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="erl-timeline-item">
                <h4 className="erl-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right erl-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="erl-ops-grid">
            {campaignCards.map((c) => (
              <article className="erl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="erl-closing">Black Week is won on stock, parameters and honest prior prices prepared months earlier, not on discounts invented during the peak.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft erl-page">
        <div className="container">
          <div className="erl-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Erli growth process</h2>
            <p className="lead">Six steps, with price position and compliance deliberately first. Translating a catalogue that cannot win on delivered price is money spent in the wrong order.</p>
          </div>
          <div className="erl-steps-grid">
            {steps.map((st) => (
              <article className="erl-step-card" key={st.num}>
                <p className="erl-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="erl-closing">Copying more listings harder only multiplies uncompetitive offers. Choose the lines first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section erl-page">
        <div className="container">
          <div className="erl-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Erli services by business goal</h2>
            <p className="lead">Start from the outcome: less dependence on one giant, a profitable second channel, or clearance that does not poison your main listings.</p>
          </div>
          <div className="erl-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`erl-compare-row${i % 2 === 1 ? " erl-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft erl-page">
        <div className="container">
          <div className="erl-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Erli</h2>
            <p className="lead">Eight reasons you can check. Ask us which of your lines should stay off Erli entirely — that answer tells you more than a growth forecast.</p>
          </div>
          <div className="erl-why-grid">
            {whyUs.map((w) => (
              <article className="erl-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section erl-page">
        <div className="container">
          <div className="erl-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Erli results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for home, electronics and sport in Poland — directional outcomes only, never guaranteed traffic, sales or margins. Full write-ups on the case studies page.</p>
          </div>
          <div className="erl-case-grid">
            {cases.map((c) => (
              <article className="erl-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="erl-case-sub">{c.sub}</p>
                <Image className="erl-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="erl-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="erl-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="erl-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="erl-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="erl-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="erl-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="erl-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row erl-case-btns">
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
      <section className="section erl-page">
        <div className="container">
          <div className="erl-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Erli FAQs</h2>
            <p className="lead">Eight questions that come up in most Erli conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section erl-page final-cta-blue erl-cta">
        <div className="container">
          <h2>Find the lines where a challenger channel pays</h2>
          <p className="lead">Book an Erli audit. We will compare your lines against Polish delivered prices, review catalogue, delivery, stock governance and compliance, and tell you what belongs here, what belongs on Allegro and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row erl-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Erli audit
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
