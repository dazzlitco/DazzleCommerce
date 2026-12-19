import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Back Market Seller Management Agency | Refurbished Tech Growth",
  description: "Back Market seller management for professional refurbishers: quality grading, battery and cosmetic standards, catalogue accuracy, returns and warranty operations, pricing and multi-country growth.",
  alternates: { canonical: "https://dazzlecommerce.com/back-market-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/back-market-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Back Market Seller Management Agency | Refurbished Tech Growth",
    description: "Back Market seller management for professional refurbishers: quality grading, battery and cosmetic standards, catalogue accuracy, returns and warranty operations, pricing and multi-country growth.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Back Market Seller Management Agency | Refurbished Tech Growth",
    description: "Back Market seller management for professional refurbishers: quality grading, battery and cosmetic standards, catalogue accuracy, returns and warranty operations, pricing and multi-country growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell on Back Market?",
    "a": "No. Back Market works with vetted professional refurbishers who can evidence restoration processes, quality control, warranty handling and service standards. We prepare your application and operations file, but acceptance sits entirely with Back Market."
  },
  {
    "q": "How does quality grading work?",
    "a": "Devices are listed by cosmetic condition grades — broadly from fair through good to excellent — with functional standards expected at every grade. The exact definitions are Back Market's and can be updated, so we grade against the current rules and photograph and describe to the grade, never above it."
  },
  {
    "q": "What about battery health?",
    "a": "Batteries are the trust issue in refurbished phones and laptops. Expect minimum battery-health expectations and buyers who check. We build testing, replacement thresholds and listing language that keep battery complaints and returns down."
  },
  {
    "q": "Who handles returns and warranty?",
    "a": "You do, to Back Market's standards: buyers get a return window and a warranty promise, and your response speed and resolution quality are measured. A refurbisher without a real after-sales operation will struggle here, whatever the prices."
  },
  {
    "q": "How do Back Market fees work?",
    "a": "Plan around category-dependent commission plus your refurbishment, shipping, returns and warranty costs. Rates vary by category and market, so we model net margin per model and grade on your actual terms before volume is committed."
  },
  {
    "q": "Which countries can we sell in?",
    "a": "Back Market operates across much of Europe and in markets beyond it, with local language, currency, VAT and consumer-law expectations in each. We sequence countries by demand, logistics and after-sales practicality rather than switching everything on at once."
  },
  {
    "q": "Who owns the Back Market account?",
    "a": "You do, always. The seller account, catalogue, ratings and trading history sit with your business. We operate with the access you grant, and documentation stays with you."
  },
  {
    "q": "Can you run Back Market alongside eBay and Amazon Renewed?",
    "a": "Yes. One graded inventory pool can serve several refurbished channels, with allocation and pricing planned so the best grades earn where they are valued most. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-rotate",
    "value": "Refurbished",
    "label": "Professionally restored"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Graded",
    "label": "Cosmetic condition"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Warrantied",
    "label": "After-sales promise"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "Multi-country",
    "label": "Europe and beyond"
  }
];

const heroChecks = [
  "Honest model first: Back Market vets its refurbishers and enforces grading and service standards — optimistic grades come back as returns, refunds and delisting risk",
  "Catalogue built device by device: exact model, storage, battery health approach, cosmetic grade and what is in the box, so buyers get what the page promised",
  "Pricing modelled after commission, refurbishment cost, warranty claims and returns, by grade and by model, not on hope"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Optimistic grading",
    "body": "Good devices listed as excellent, returning with angry reviews attached."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Battery surprises",
    "body": "Health untested or unstated, discovered by the buyer on day one."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Wrong model detail",
    "body": "Storage, region, SIM or keyboard layout wrong on the listing."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Stock-photo listings",
    "body": "Imagery that promises a new device the grade never claimed."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Warranty costs unpriced",
    "body": "Claims and replacements eating a margin set on sale price alone."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Slow after-sales",
    "body": "Returns and warranty messages answered late, ratings following."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak stock gaps",
    "body": "Back to school and Christmas arriving with the wrong models graded."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns not re-graded",
    "body": "Returned devices resold at the old grade without re-testing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Accessory confusion",
    "body": "Chargers and cables assumed, absent, and complained about."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Grade mix imbalance",
    "body": "Excellent stock sold cheap, fair stock sitting unsold."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Country sprawl",
    "body": "Ten markets switched on with no language, VAT or returns plan."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No claim-rate view",
    "body": "Failure rates by model never measured, so buying never improves."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Back Market Account Management",
    "body": "Application file, range planning and the weekly trading rhythm once accepted.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Model, grade, battery and box-content accuracy on every listing."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Back Market SEO & Discovery",
    "body": "Keyword and filter work for how buyers search refurbished models.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Paid Visibility",
    "body": "Campaigns and sponsored placement where eligible, by grade economics.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Back to school, Black Friday and Christmas stock graded and ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Honest grade imagery that sets expectations and cuts returns.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Grade pricing, accessories and warranty clarity that complete sales.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Country Expansion",
    "body": "Claim rates by model, plus a sequenced multi-country route.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Demand and price analysis by model, storage and grade",
      "Competitor grading and warranty positioning",
      "Category, compliance and country requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Exact model, storage, colour and region detail",
      "Cosmetic grade described the way the device actually looks",
      "Battery approach and testing stated plainly",
      "What is in the box — charger, cable, or neither"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Inventory structured by grade, not just by model",
      "Accessories and protection attached where allowed",
      "Country catalogues in local language and currency",
      "Core models versus seasonal and clearance grades"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Return and claim reasons feeding grading fixes",
      "Re-grading discipline on every returned device",
      "Price moves by grade as stock ages",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Seller account and standards compliance management",
    "Grading quality checks before listings go live",
    "Price monitoring across refurbished competitors"
  ],
  [
    "Dispatch, tracking and delivery performance",
    "Returns intake, re-testing and re-grading process",
    "Warranty claims handled inside Back Market standards"
  ],
  [
    "Customer messages answered fast and in local language",
    "Reporting on claim rate and net margin by model",
    "Weekly optimization ordered by returns prevented"
  ]
];

const organicLists: string[][] = [
  [
    "Model and storage terms buyers actually type",
    "Filter attributes completed — grade, storage, colour",
    "Grade honesty as a ratings and ranking input"
  ],
  [
    "Price position by grade against comparable devices",
    "Delivery speed and location signals",
    "Review volume on core models"
  ],
  [
    "Seasonal model pages refreshed ahead of peak",
    "Local-language listings per country",
    "Competitor tracking by model and grade"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign and sponsored visibility where eligible",
    "Spend behind grades with margin to carry it",
    "Back to school and Black Friday event planning"
  ],
  [
    "Discounts modelled after warranty and returns",
    "Accessory bundles that lift basket value",
    "Clearance of ageing grades, separated from core"
  ],
  [
    "Budget split across countries by proven demand",
    "Creative that sells trust, not just price",
    "Paid measured on net margin after claims"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and service-score monitoring",
    "Grading accuracy and return-reason tracking",
    "Battery complaint rate by model"
  ],
  [
    "Dispatch and delivery performance",
    "Warranty claim rate and resolution time",
    "Stock by grade and age"
  ],
  [
    "Listing compliance and policy flags",
    "Country-level VAT and consumer-law checks",
    "Exception reporting, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "Smartphones and mobile devices presented for buyers",
    "title": "Phones by grade"
  },
  {
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Laptops and computing devices on display",
    "title": "Laptops & tablets"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and speakers on wooden shelving",
    "title": "Audio & wearables"
  },
  {
    "img": "/images/marketplace-management-marketing-cadence-audio.webp",
    "alt": "Audio equipment presented in a product setting",
    "title": "Premium audio"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "Electronics through their lifecycle, from use to renewal",
    "title": "Testing & renewal"
  },
  {
    "img": "/images/elc-insight-conversion.webp",
    "alt": "Product performance data reviewed on screen",
    "title": "Grade pricing"
  },
  {
    "img": "/images/elc-insight-retention.webp",
    "alt": "Customer care and after-sales support in progress",
    "title": "Warranty & care"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A parcel being delivered to a customer",
    "title": "Tracked delivery"
  }
];

const creativeLists: string[][] = [
  [
    "Grade-accurate imagery, never new-device gloss",
    "Screen, casing and port close-ups by grade",
    "Battery and testing graphics buyers understand",
    "What's-in-the-box visuals on every listing"
  ],
  [
    "Size and model comparison images",
    "Refurbishment process photography that builds trust",
    "Seasonal campaign creative",
    "Short clips showing testing and quality control"
  ]
];

const journeyLabels = [
  "Model search",
  "Grade check",
  "Warranty check",
  "Next device"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price by grade, not by wishful thinking",
      "Best grades allocated where valued most",
      "Accessories attached honestly"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that matches the grade",
      "Battery and box contents unmistakable",
      "Delivery promises kept"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Warranty explained before purchase",
      "Ratings protected by fast after-sales",
      "Returns made simple"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Trade-in and upgrade reasons to return",
      "Household second-device ranges",
      "Trust that survives to the next phone"
    ]
  }
];

const campaignTimeline = [
  "Source",
  "Refurbish & grade",
  "Catalogue ready",
  "Season launch",
  "Peak",
  "Claims review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The Refurbished Calendar",
    "items": [
      "Back to school, Black Friday, Christmas and new-model launch effects",
      "Sourcing and grading planned against demand by model",
      "Courier and after-sales capacity for peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Grade-level discounts with modelled net margin",
      "Ageing stock cleared before value falls further",
      "Price monitoring across refurbished channels"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Trust-led creative refreshed ahead of peak",
      "Core models kept in stock at every grade"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak Truth",
    "items": [
      "Net margin after returns and warranty claims",
      "Claim rate by model and grade",
      "Buying list updated on evidence"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Grading accuracy, battery process, catalogue, pricing, returns and warranty capacity. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Model-level demand research and a margin model with claims and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan by model, grade and country, with named owners."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix grading, listings and after-sales before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns timed to back to school and peak, stock graded and ready."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Claims, returns and ratings monitored weekly, then new countries or channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Application readiness — process evidence, QC and after-sales file."
  },
  {
    "goal": "Cut returns",
    "fit": "Grading accuracy, battery thresholds and honest imagery."
  },
  {
    "goal": "Improve discovery",
    "fit": "Filter completeness and model-level SEO."
  },
  {
    "goal": "Price grades properly",
    "fit": "Grade economics with warranty and returns included."
  },
  {
    "goal": "Win back to school",
    "fit": "Laptop and tablet stock sourced, graded and listed early."
  },
  {
    "goal": "Fix after-sales scores",
    "fit": "Response times, warranty process and re-grading discipline."
  },
  {
    "goal": "Clear ageing stock",
    "fit": "Grade-level markdowns before device values fall."
  },
  {
    "goal": "Expand countries",
    "fit": "Sequenced launches with language, VAT and returns planned."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Refurbished-Buyer Focus",
    "body": "Buyers want a bargain without the gamble; we build listings for that."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Standards",
    "body": "Vetting and grading enforcement are real — we prepare you for both."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Model, grade and battery detail treated as returns prevention."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "After-sales speed monitored weekly, because Back Market measures it."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Back to school and peak planned around sourcing lead times."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Claim rate by model drives buying and pricing."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after warranty and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Back Market beside eBay and Amazon Renewed on one inventory pool."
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
    "name": "Phone Refurbisher",
    "sub": "Worked example — grading and returns",
    "img": "/images/cs-lumen-hero.webp",
    "alt": "A smartphone presented in a clean product setting",
    "gallery": "Grade-accurate listing rebuild",
    "challenge": "Excellent grades that were really good, battery complaints and a returns rate eating the margin.",
    "services": "Grading audit, battery thresholds and imagery.",
    "strategy": "Re-grade against current definitions, replace weak batteries, photograph to the grade.",
    "result": "The measure of success: returns and battery complaints down, ratings recovering, margin per device honest.",
    "metrics": [
      {
        "value": "Track",
        "label": "Returns"
      },
      {
        "value": "Track",
        "label": "Battery claims"
      },
      {
        "value": "Track",
        "label": "Rating"
      }
    ]
  },
  {
    "name": "Laptop Specialist",
    "sub": "Worked example — back to school",
    "img": "/images/elc-specification.webp",
    "alt": "A computing device shown with its key specifications",
    "gallery": "Seasonal model range plan",
    "challenge": "September demand met with the wrong models and keyboard layouts for the market.",
    "services": "Sourcing plan, catalogue and campaigns.",
    "strategy": "Model and layout planning by country, stock graded a quarter out, warranty capacity booked.",
    "result": "The measure of success: peak sell-through without an after-sales collapse in October.",
    "metrics": [
      {
        "value": "Track",
        "label": "Sell-through"
      },
      {
        "value": "Track",
        "label": "Claim rate"
      },
      {
        "value": "Track",
        "label": "Response time"
      }
    ]
  },
  {
    "name": "Multi-Country Seller",
    "sub": "Worked example — sequenced expansion",
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer",
    "gallery": "Country launch operations",
    "challenge": "Several countries switched on at once, with returns and language support improvised.",
    "services": "Country sequencing and operations.",
    "strategy": "One market at a time: local language, VAT, returns route and after-sales cover proven first.",
    "result": "The measure of success: each country profitable after claims before the next opens.",
    "metrics": [
      {
        "value": "Track",
        "label": "Margin by country"
      },
      {
        "value": "Track",
        "label": "Returns cost"
      },
      {
        "value": "Track",
        "label": "Service score"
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
    <div className="bkm-card-head">
      <span className="bkm-tile bkm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="bkm-list-card">
      <div className="bkm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BackMarketSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bkm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Back Market Seller Management</Pill>
              <h1>Back Market Seller Management for Professional Refurbishers</h1>
              <p className="lead">Back Market sells refurbished technology on a promise: professionally restored, honestly graded, warrantied devices that feel like a safe buy rather than a gamble. Sellers are vetted refurbishers, not casual listers, and the platform polices grading, delivery and after-sales hard. We help refurbishers meet that bar profitably — accurate grades, batteries buyers can trust, returns handled without drama, and pricing that survives warranty costs.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bkm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Back Market audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bkm-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/elc-hero.webp" alt="Headphones, speakers and consumer electronics arranged on display shelves" width={1920} height={1280} priority />
              </div>
              <div className="bkm-hero-stats">
                {heroStats.map((s) => (
                  <div className="bkm-hero-stat" key={s.label}>
                    <span className="bkm-hero-stat-icon">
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
      <section className="section bkm-page">
        <div className="container">
          <div className="bkm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
            <h2>Back Market seller challenges we solve</h2>
            <p className="lead">Back Market rewards refurbishers whose grades, batteries and after-sales match the promise on the page. Most stalled sellers have a grading or warranty problem long before price is the issue.</p>
          </div>
          <div className="bkm-prob-grid">
            {problems.map((pr) => (
              <article className="bkm-prob-card" key={pr.title}>
                <span className="bkm-tile bkm-tile-orange bkm-tile-lg">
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
      <section className="section section-soft bkm-page">
        <div className="container">
          <div className="bkm-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
            <h2>Our Back Market services</h2>
            <p className="lead">Eight services covering the whole Back Market operation. Vetting, grading accuracy and after-sales capacity gate everything else, so that is where the work starts.</p>
          </div>
          <div className="bkm-services-grid">
            {services.map((sv) => (
              <article className="bkm-service-card" key={sv.num}>
                <p className="bkm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="bkm-closing">Selling refurbished elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft bkm-page">
        <div className="container">
          <div className="bkm-head">
            <Pill icon="fa-solid fa-globe" center>Operations</Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Grading checks and warranty response times are the two things that most often hold a refurbisher back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="bkm-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to refurbished tech.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section bkm-page">
        <div className="container">
          <div className="bkm-head">
            <Pill icon="fa-solid fa-box-open" center>Catalog</Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is device-level, because buyers compare exact models and grades and return anything that surprises them.</p>
          </div>
          <div className="bkm-ops-grid">
            {catalogCards.map((c) => (
              <article className="bkm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bkm-closing">On the last few refurbished catalogues we reviewed, what was in the box was the single most argued-about detail. Stating it plainly is usually free rating protection.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft bkm-page">
        <div className="container">
          <div className="bkm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>Organic</Pill>
            <h2>Back Market search &amp; organic visibility</h2>
            <p className="lead">Back Market discovery mixes model search, filters, grade and price comparison and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="bkm-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  bkm-page">
        <div className="container">
          <div className="bkm-head">
            <Pill icon="fa-solid fa-bullseye" center>Paid</Pill>
            <h2>Back Market advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on campaigns, seasonal events and sponsored visibility where eligible. Grade economics matter more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="bkm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft bkm-page">
        <div className="container">
          <div className="bkm-head">
            <Pill icon="fa-solid fa-camera" center>Creative</Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation has to sell trust at a discount. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="bkm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="bkm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="bkm-bullets-card">
            <div className="bkm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="bkm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section bkm-page bkm-navy">
        <div className="container">
          <div className="bkm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Conversion</Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Back Market, grade honesty and warranty clarity do much of the selling.</p>
          </div>
          <div className="bkm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bkm-journey-item">
                <h4 className="bkm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bkm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bkm-conv-grid">
            {conversionCards.map((c) => (
              <article className="bkm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bkm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bkm-closing bkm-closing-navy">Grading a device one level too high buys one sale and one return. Honest grades, priced well, quietly win the year.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  bkm-page">
        <div className="container">
          <div className="bkm-head">
            <Pill icon="fa-solid fa-shield-halved" center>Health</Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Claim rates, returns and service scores affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section bkm-page">
        <div className="container">
          <div className="bkm-head">
            <Pill icon="fa-solid fa-compass" center>Campaigns</Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The refurbished calendar concentrates around back to school, Black Friday, Christmas and the price shifts that follow new-model launches.</p>
          </div>
          <div className="bkm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="bkm-timeline-item">
                <h4 className="bkm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bkm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bkm-ops-grid">
            {campaignCards.map((c) => (
              <article className="bkm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bkm-closing">Peak is won on sourcing and grading preparation, not last-minute price cuts on the wrong models.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft bkm-page">
        <div className="container">
          <div className="bkm-head">
            <Pill icon="fa-solid fa-diagram-project" center>How It Works</Pill>
            <h2>Our Back Market growth process</h2>
            <p className="lead">Six steps. Grading and after-sales sit at the front, because promotions only amplify whatever quality is already there.</p>
          </div>
          <div className="bkm-steps-grid">
            {steps.map((st) => (
              <article className="bkm-step-card" key={st.num}>
                <p className="bkm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="bkm-closing">Promoting inaccurate grades harder is the most expensive mistake on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section bkm-page">
        <div className="container">
          <div className="bkm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>Fit</Pill>
            <h2>Back Market services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most refurbishers need two of these, not eight.</p>
          </div>
          <div className="bkm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`bkm-compare-row${i % 2 === 1 ? " bkm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft bkm-page">
        <div className="container">
          <div className="bkm-head">
            <Pill icon="fa-solid fa-award" center>Why Us</Pill>
            <h2>Why choose us for Back Market</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="bkm-why-grid">
            {whyUs.map((w) => (
              <article className="bkm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section bkm-page">
        <div className="container">
          <div className="bkm-head">
            <Pill icon="fa-solid fa-chart-line" center>Proof</Pill>
            <h2>Back Market results &amp; case studies</h2>
            <p className="lead">Three worked examples showing how we approach refurbished operations and what we measure. They are illustrations of method, not claimed client results — full write-ups of client work sit on the case studies page.</p>
          </div>
          <div className="bkm-case-grid">
            {cases.map((c) => (
              <article className="bkm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="bkm-case-sub">{c.sub}</p>
                <Image className="bkm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="bkm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="bkm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bkm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bkm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bkm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bkm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bkm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bkm-case-btns">
            <Link className="btn" href="/case-studies/">Read the full case studies</Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section bkm-page">
        <div className="container">
          <div className="bkm-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>Back Market FAQs</h2>
            <p className="lead">Eight questions that come up in most Back Market conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section bkm-page final-cta-blue bkm-cta">
        <div className="container">
          <h2>Find out what your refurbished range could do on Back Market</h2>
          <p className="lead">Book a Back Market audit. We will review grading accuracy, battery process, catalogue, pricing, returns and warranty capacity, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row bkm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Back Market audit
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
