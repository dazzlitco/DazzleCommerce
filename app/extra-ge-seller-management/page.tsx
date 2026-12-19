import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Extra.ge Seller Management | Georgia Marketplace",
  description: "Extra.ge seller management for Georgia: Georgian listings, curated seller onboarding to verify, lari pricing and tax, Tbilisi delivery, returns, and small-market marketplace economics.",
  alternates: { canonical: "https://dazzlecommerce.com/extra-ge-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/extra-ge-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Extra.ge Seller Management | Georgia Marketplace",
    description: "Extra.ge seller management for Georgia: Georgian listings, curated seller onboarding to verify, lari pricing and tax, Tbilisi delivery, returns, and small-market marketplace economics.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Extra.ge Seller Management | Georgia Marketplace",
    description: "Extra.ge seller management for Georgia: Georgian listings, curated seller onboarding to verify, lari pricing and tax, Tbilisi delivery, returns, and small-market marketplace economics.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Extra.ge, exactly?",
    "a": "A Georgian online shopping platform selling across categories such as electronics, home, beauty and more, with the checkout, payment and delivery expectations of retail rather than classifieds. Assortment and partner arrangements evolve, so current categories and terms should be checked directly before planning."
  },
  {
    "q": "Can any seller simply open an account?",
    "a": "Do not assume so. Curated platforms often onboard partners by category, documentation and commercial fit rather than open self-service registration. Our first step is verifying the current seller or supplier route, requirements and timelines — and telling you plainly if your lines do not fit."
  },
  {
    "q": "Do listings need to be in Georgian?",
    "a": "Yes, properly. Georgian is the shopping language, in its own script, and search behaves accordingly. English or Russian leftovers, or machine translation with wrong product terms, read as a foreign seller who will also mishandle returns. We write catalogue content for Georgian shoppers."
  },
  {
    "q": "How big is Georgia as a market?",
    "a": "Small and Tbilisi-centred, with growing online habits and strong comparison against Turkish, Chinese and global sites plus freight forwarders. Curated local retail wins on speed, lari payment, warranty and easy returns. Assortment breadth must be disciplined; slow lines tie up cash quickly here."
  },
  {
    "q": "How do fees generally work?",
    "a": "Expect commercial terms such as commission or margin arrangements, possible marketing or placement costs and delivery or returns responsibilities, negotiated or set by category under current agreements. We model lari net after fees, tax, delivery, returns and promotions before recommending a single price."
  },
  {
    "q": "What about tax and documentation?",
    "a": "Commercial selling in Georgia needs the correct local entity or partner structure, VAT and invoicing treatment, and product documentation where categories require it. We flag the questions early and work with your local advisers; tax discovered after launch is the expensive kind."
  },
  {
    "q": "How do delivery and returns work?",
    "a": "To the platform's current delivery network and promises, fastest in Tbilisi and more variable in the regions, with consumer returns and warranty expectations of proper retail. Stock accuracy and dispatch discipline matter more than campaign cleverness in a market this size."
  },
  {
    "q": "Extra.ge or our own store?",
    "a": "Usually both, in sequence. A curated platform lends traffic and trust; your store keeps margin, data and repeat buyers. Classifieds can clear odd lines. We route assortment by net margin and service burden rather than loyalty to any channel."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "value": "Online retail",
    "label": "Basket & delivery"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Georgian",
    "label": "Local-language first"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Tbilisi-first",
    "label": "Regions promised honestly"
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "value": "Lari & tax",
    "label": "Margin after everything"
  }
];

const heroChecks = [
  "Seller route verified first — curated onboarding, category fit and current terms checked before catalogue work begins",
  "Georgian-language listings, lari pricing and tax position done properly, never translated leftovers from another market",
  "Tbilisi delivery speed without overpromising the regions, plus returns and warranty handled to retail standard"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Seller route assumed",
    "body": "Catalogue built before onboarding fit is verified."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Translated leftovers",
    "body": "Georgian shoppers handed another market's words."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Tax discovered late",
    "body": "VAT, entity and invoicing treated as paperwork."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Lari price, foreign maths",
    "body": "Fees, delivery and returns missing from margin."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock that is not there",
    "body": "Cancellations teaching shoppers not to return."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Tbilisi promise, regional reality",
    "body": "Delivery times the regions cannot keep."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns as an argument",
    "body": "Retail expectations met with classifieds manners."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Forwarder prices ignored",
    "body": "Turkish and global comparisons unanswered."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Assortment too wide",
    "body": "Cash asleep in slow lines across every category."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Supplier images only",
    "body": "No scale, detail or reason to trust the listing."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Campaigns without stock",
    "body": "Peaks promoted after inventory has thinned."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Big-market targets",
    "body": "Georgia judged by a plan written for elsewhere."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Extra.ge Onboarding & Account Management",
    "href": "/ecommerce-management/",
    "body": "Seller or partner route, category fit, documentation and current terms verified first."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Georgian Catalogue & Content",
    "body": "Titles, attributes and descriptions written in Georgian for local search."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Extra.ge Search & Category Placement",
    "href": "/ecommerce-seo/",
    "body": "Category structure and terms Georgian shoppers actually use."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Lari Pricing & Promotion",
    "href": "/ecommerce-ppc/",
    "body": "Margin after fees, tax, delivery and returns; promotions with floors."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Campaign Timing",
    "body": "New Year, school, summer, harvest season and platform peaks planned with stock."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Retail Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Clean mains, scale and detail that justify buying locally."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Service Standards",
    "href": "/conversion-rate-optimization/",
    "body": "Stock accuracy, dispatch, warranty and returns that earn repeat orders."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "href": "/ecommerce-marketing/",
    "body": "Net per line, routed between Extra.ge, your store and clearance."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Category demand for electronics, home, beauty and everyday retail in Georgia",
      "Current rules, fees and commercial terms verified live",
      "Seasonal timing around New Year, school start, summer and platform sale peaks"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Exact models, attributes and specifications",
      "Georgian titles and descriptions shoppers search",
      "Location and delivery basis clear from Tbilisi outward",
      "Warranty or inspection position in plain words"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Proven lines deep, slow lines removed",
      "Stock located so dispatch or handover is fast",
      "Tbilisi and regional offers separated where terms differ",
      "Dead listings repriced or taken down"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through, cancellations and returns by line",
      "Prices reviewed as seasons and exchange rates move",
      "Weak listings rewritten before they are promoted",
      "Errors traced to content, stock or service and fixed"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Stock accurate and located in Georgia",
    "Georgian lari pricing with fees and service time included",
    "Listings current; sold or unavailable items removed"
  ],
  [
    "Dispatch inside the promised window",
    "Returns and warranty processed to retail standard",
    "Valuable items documented before dispatch"
  ],
  [
    "Fees, promotion, delivery and losses reconciled",
    "Reporting on net per line and cancellations",
    "Exceptions — disputes, scams, no-shows — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Exact model, category and attribute terms",
    "Local-language keywords buyers genuinely type",
    "Seasonal words matched to real demand"
  ],
  [
    "Price positioned against local and imported alternatives",
    "Fresh, available stock before the season turns",
    "Honest location and delivery basis"
  ],
  [
    "Competing sellers tracked category by category",
    "Season and currency shifts watched",
    "No keyword stuffing, duplicates or bait prices"
  ]
];

const paidLists: string[][] = [
  [
    "Placement and promotion only where margin allows",
    "Price and content fixed before visibility, always",
    "Seasonal demand met with stock, not adverts alone"
  ],
  [
    "Campaigns around New Year, school start, summer and platform sale peaks",
    "Strong lines featured honestly",
    "Slow stock repriced or removed, not promoted"
  ],
  [
    "Fees, delivery, time and losses in the Georgian lari model",
    "Budget kept honest against Georgia's scale",
    "Measured on net per line, never on impressions"
  ]
];

const healthLists: string[][] = [
  [
    "Cancellations, returns and late dispatch monitored",
    "Condition or specification claims logged by category",
    "Counterfeit or undocumented stock refused, never listed"
  ],
  [
    "Stock accuracy checked before every campaign",
    "Warranty and returns handled without argument",
    "Valuable shipments and handovers documented"
  ],
  [
    "Tax and invoicing position kept correct in Georgia",
    "Fee and policy changes reviewed as they land",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/can-ind-electronics.webp",
    "alt": "Headphones and speakers on shelves in an audio store",
    "title": "Electronics & audio"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A pale curved sofa and chairs in a bright minimalist room",
    "title": "Home & furniture"
  },
  {
    "img": "/images/ebay-tile-lifestyle.webp",
    "alt": "Two pump bottles on stacked books beside a vase of blossom",
    "title": "Beauty & care"
  },
  {
    "img": "/images/trk-desk.webp",
    "alt": "A calculator, glasses and notebook on a white desk",
    "title": "Lari margin"
  },
  {
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful garments in a fashion boutique with a staircase",
    "title": "Fashion lines"
  },
  {
    "img": "/images/aus-journey-delivery.webp",
    "alt": "A courier handing a parcel to a customer at her front door",
    "title": "Doorstep delivery"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A hand holding a phone showing a fashion shopping app",
    "title": "Mobile shoppers"
  },
  {
    "img": "/images/ecommerce-audit-marketplace.webp",
    "alt": "A warehouse worker sealing a cardboard parcel with tape",
    "title": "Warehouse dispatch"
  }
];

const creativeLists: string[][] = [
  [
    "Clean main image of the actual offer",
    "Detail, labels and specifications close up",
    "Scale and dimensions shown, not implied",
    "Colour kept truthful on a phone screen"
  ],
  [
    "In-use context where it genuinely helps",
    "Accessories and what is included made explicit",
    "No stock image standing in for condition",
    "Consistent set across the whole account"
  ]
];

const journeyLabels = [
  "Georgian search",
  "Product page",
  "Checkout",
  "Delivered & kept"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against local and imported alternatives, with a floor",
      "Promotions planned, not panicked",
      "Categories Georgia buyers are actually hunting"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Specifications complete in Georgian",
      "Real dimensions and included items",
      "Descriptions that answer the first questions"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Stock and delivery promises kept",
      "Warranty or inspection terms in plain words",
      "Disputes met with records, not memory"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Fast dispatch or handover from Tbilisi",
      "Items exactly as described",
      "Reputation protected sale by sale"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Secure stock",
  "List in Georgian",
  "Sale peak",
  "Returns & review",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Local Calendar",
    "items": [
      "New Year, school start, summer and platform sale peaks",
      "Stock ready before demand, not during it",
      "Photography and staffing capacity planned"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Georgian lari pricing with fee and delivery floors",
      "Promotion rules and seasonal markdowns",
      "Bundles or clearance for lines that stop moving"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Demand & Traffic",
    "items": [
      "Proven categories leading",
      "Availability advertised only when real",
      "No bait prices or phantom stock"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net after fees, delivery, time and losses",
      "Sell-through and returns by line",
      "Learnings fed into the next season"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Seller route, terms, catalogue, tax and net reviewed. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Category demand in Georgia and a model with fees, delivery and time in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A seasonal calendar, with Extra.ge, direct and other channels decided per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Georgian catalogue, stock and service standards fixed before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal selling at Georgia's honest scale, visibility only where it pays."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Performance, disputes and net monitored weekly, then more stock only where the model works."
  }
];

const fitRows = [
  {
    "goal": "Check you can sell here",
    "fit": "Curated route and category fit verified before spend."
  },
  {
    "goal": "Sound Georgian",
    "fit": "Catalogue written for local search and trust."
  },
  {
    "goal": "Price in real lari",
    "fit": "Fees, tax, delivery and returns in every margin."
  },
  {
    "goal": "Keep delivery promises",
    "fit": "Tbilisi speed, regional honesty."
  },
  {
    "goal": "Handle returns like retail",
    "fit": "Warranty and exchanges without arguments."
  },
  {
    "goal": "Answer forwarder prices",
    "fit": "Speed, lari payment and service made explicit."
  },
  {
    "goal": "Discipline the assortment",
    "fit": "Proven lines deep, slow lines out."
  },
  {
    "goal": "Sequence your channels",
    "fit": "Platform trust, own store margin, clearance last."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Retail-First Thinking",
    "body": "We run Extra.ge as curated Georgian retail, not as a noticeboard."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Scale",
    "body": "No big-market promises for Georgia; we say the ceiling plainly."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Georgian content and stock accuracy treated as the product."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Reputation",
    "body": "Disputes, scams and service failures monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Seasons planned while stock can still be secured."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net per line drives decisions, not impressions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after fees, delivery and time in Georgian lari — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Extra.ge, your own store and regional channels, each used for what it is good at."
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
    "name": "Electronics retailer",
    "sub": "Extra.ge — curated retail",
    "img": "/images/aus-ind-electronics.webp",
    "alt": "Headphones and small speakers on slatted wooden retail shelves",
    "gallery": "Fit verified first",
    "challenge": "A foreign catalogue and prices that ignored fees, tax and returns.",
    "services": "Onboarding fit checked, Georgian listings and lari net model.",
    "strategy": "Narrower assortment, stock discipline, warranty stated clearly.",
    "result": "Cleaner margin and fewer cancellations.",
    "metrics": [
      {
        "value": "Cleaner",
        "label": "Margin"
      },
      {
        "value": "Fewer",
        "label": "Cancellations"
      },
      {
        "value": "Better",
        "label": "Availability"
      }
    ]
  },
  {
    "name": "Home and beauty brand",
    "sub": "Extra.ge — home & beauty",
    "img": "/images/fur-hero.webp",
    "alt": "A grey sectional sofa in a living room with large garden windows",
    "gallery": "Georgian, not translated",
    "challenge": "Machine-translated listings shoppers could not search or trust.",
    "services": "Georgian content, attributes and retail photography.",
    "strategy": "Category placement fixed; delivery promises split Tbilisi and regions.",
    "result": "Better discovery and calmer returns.",
    "metrics": [
      {
        "value": "Better",
        "label": "Discovery"
      },
      {
        "value": "Calmer",
        "label": "Returns"
      },
      {
        "value": "Clearer",
        "label": "Promises"
      }
    ]
  },
  {
    "name": "Local retailer adding a platform",
    "sub": "Extra.ge — multi-category",
    "img": "/images/trk-team.webp",
    "alt": "Colleagues reviewing charts together in an office",
    "gallery": "Assortment with discipline",
    "challenge": "Every line listed, cash asleep in slow stock, campaigns unstocked.",
    "services": "Net-per-line review, seasonal planning and channel routing.",
    "strategy": "Platform for proven lines, store for repeat buyers, clearance for the rest.",
    "result": "Healthier stock and honest growth.",
    "metrics": [
      {
        "value": "Healthier",
        "label": "Stock"
      },
      {
        "value": "Honest",
        "label": "Growth"
      },
      {
        "value": "Less",
        "label": "Dead cash"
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
    <div className="exg-card-head">
      <span className="exg-tile exg-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="exg-list-card">
      <div className="exg-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ExtraGeSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero exg-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Extra.ge Seller Management</Pill>
              <h1>Extra.ge Seller Management for Online Retail in Georgia</h1>
              <p className="lead">Extra.ge is Georgian online retail, not a noticeboard: a curated storefront where shoppers expect a basket, payment, delivery and returns, in Georgian, priced in lari, with Tbilisi setting the pace. That makes the first question different from classifieds — whether your business and categories fit its current seller or partner route at all, and on what terms. We verify that route before building anything, then run the unglamorous machinery properly: Georgian catalogue, stock accuracy, lari margin after fees and tax, delivery promises the regions can keep, and returns handled like a retailer.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row exg-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Extra.ge audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="exg-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-ind-electronics.webp"
                  alt="Colourful headphones displayed on a slatted wooden wall"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="exg-hero-stats">
                {heroStats.map((s) => (
                  <div className="exg-hero-stat" key={s.label}>
                    <span className="exg-hero-stat-icon">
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
      <section className="section exg-page">
        <div className="container">
          <div className="exg-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Extra.ge seller challenges we solve</h2>
            <p className="lead">Extra.ge disappointments usually start before launch: assuming open registration, importing a foreign catalogue, and pricing in lari without fees, tax or returns anywhere in the sheet.</p>
          </div>
          <div className="exg-prob-grid">
            {problems.map((pr) => (
              <article className="exg-prob-card" key={pr.title}>
                <span className="exg-tile exg-tile-orange exg-tile-lg">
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
      <section className="section section-soft exg-page">
        <div className="container">
          <div className="exg-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Extra.ge services</h2>
            <p className="lead">Eight services in retail order: onboarding fit and terms, Georgian catalogue and stock, then pricing, campaigns and channel mix.</p>
          </div>
          <div className="exg-services-grid">
            {services.map((sv) => (
              <article className="exg-service-card" key={sv.num}>
                <p className="exg-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="exg-closing">Comparing routes into Georgia? See <Link href="/trendyol-seller-management/">Trendyol</Link>, <Link href="/temu-seller-management/">Temu</Link>, <Link href="/aliexpress-seller-management/">AliExpress</Link> and <Link href="/olx-seller-management/">OLX</Link>, or browse <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft exg-page">
        <div className="container">
          <div className="exg-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace operations, Tbilisi first</h2>
            <p className="lead">Daily retail operations: stock accurate, orders dispatched inside promise, Georgian service, and returns processed without drama.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="exg-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to how Georgia actually buys.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section exg-page">
        <div className="container">
          <div className="exg-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Georgian catalogue & attribute optimization</h2>
            <p className="lead">Georgian titles, complete attributes and honest specifications are both search ranking and returns prevention.</p>
          </div>
          <div className="exg-ops-grid">
            {catalogCards.map((c) => (
              <article className="exg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="exg-closing">On many accounts we review, the real standards live in one person's head. Writing them down is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft exg-page">
        <div className="container">
          <div className="exg-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Extra.ge search & category discovery</h2>
            <p className="lead">Discovery is Georgian keywords, category filters, price and availability. In stock and correctly categorised beats clever.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="exg-closing">Platform search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  exg-page">
        <div className="container">
          <div className="exg-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Extra.ge pricing, promotion & placement</h2>
            <p className="lead">Placement and promotions only help lines whose lari margin survives fees, tax and returns. Arithmetic before visibility.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="exg-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, honest local economics are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft exg-page">
        <div className="container">
          <div className="exg-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Retail photography & creative</h2>
            <p className="lead">Photographs must answer why buy here, today, in lari. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="exg-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="exg-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="exg-bullets-card">
            <div className="exg-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="exg-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section exg-page exg-navy">
        <div className="container">
          <div className="exg-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from Georgian search to repeat order</h2>
            <p className="lead">Conversion is availability, a believable delivery promise, clear warranty and returns that feel like retail.</p>
          </div>
          <div className="exg-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="exg-journey-item">
                <h4 className="exg-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right exg-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="exg-conv-grid">
            {conversionCards.map((c) => (
              <article className="exg-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list exg-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="exg-closing exg-closing-navy">In a small market, being believed is worth more than being boosted. Trust quietly out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  exg-page">
        <div className="container">
          <div className="exg-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Stock, returns & seller performance</h2>
            <p className="lead">The monitoring layer. Cancellations, late dispatch and return disputes decide your standing far more than banners.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section exg-page">
        <div className="container">
          <div className="exg-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Seasons & Georgian retail peaks</h2>
            <p className="lead">New Year, school, summer and platform sales — planned with inventory and staffing, not discovered in the newsletter.</p>
          </div>
          <div className="exg-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="exg-timeline-item">
                <h4 className="exg-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right exg-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="exg-ops-grid">
            {campaignCards.map((c) => (
              <article className="exg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="exg-closing">Season peaks are won on stock ready weeks earlier, not on promotion bought during the rush.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft exg-page">
        <div className="container">
          <div className="exg-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Extra.ge growth process</h2>
            <p className="lead">Six steps, with rules, honesty and local maths deliberately first. Promoting listings that lose money is effort spent in the wrong order.</p>
          </div>
          <div className="exg-steps-grid">
            {steps.map((st) => (
              <article className="exg-step-card" key={st.num}>
                <p className="exg-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="exg-closing">More listings only help if each one pays. Standards and net per sale come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section exg-page">
        <div className="container">
          <div className="exg-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Extra.ge services by business goal</h2>
            <p className="lead">Start from the outcome: fewer disputes, safer payment, or a channel sized honestly to Georgia.</p>
          </div>
          <div className="exg-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`exg-compare-row${i % 2 === 1 ? " exg-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft exg-page">
        <div className="container">
          <div className="exg-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Extra.ge</h2>
            <p className="lead">Eight reasons you can check. Ask us which stock we would refuse to list here at all, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="exg-why-grid">
            {whyUs.map((w) => (
              <article className="exg-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section exg-page">
        <div className="container">
          <div className="exg-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Extra.ge results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for Georgia sellers — directional outcomes only, never guaranteed sales, prices or ratings. Full write-ups on the case studies page.</p>
          </div>
          <div className="exg-case-grid">
            {cases.map((c) => (
              <article className="exg-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="exg-case-sub">{c.sub}</p>
                <Image className="exg-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="exg-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="exg-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="exg-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="exg-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="exg-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="exg-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="exg-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row exg-case-btns">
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
      <section className="section exg-page">
        <div className="container">
          <div className="exg-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Extra.ge FAQs</h2>
            <p className="lead">Eight questions that come up in most Extra.ge conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section exg-page final-cta-blue exg-cta">
        <div className="container">
          <h2>Enter Georgian retail with the terms checked first</h2>
          <p className="lead">Book an Extra.ge audit. We will verify the current seller route and category fit, review Georgian catalogue, lari margin after fees and tax, stock, delivery and returns, and tell you what belongs here, what belongs in your store, and which two fixes come first — whether or not you hire us.</p>
          <div className="btn-row exg-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Extra.ge audit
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
